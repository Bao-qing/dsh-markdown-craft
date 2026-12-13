import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { after, before, describe, it } from 'node:test';
import { apply, rebaseMarkdownRelativePaths } from '../index.js';

const ownerPeer = { principal: { kind: 'owner' } };

function createMockContext(workspaceDir, sessionEvents = [], options = {}) {
  let registeredRoute = null;
  let registeredTool = null;
  const versions = new Map();
  let versionSeq = 1;

  const bumpVersion = (filePath) => {
    const v = `v${versionSeq++}`;
    versions.set(path.resolve(filePath).toLowerCase(), v);
    return v;
  };
  const getVersion = (filePath) => {
    const key = path.resolve(filePath).toLowerCase();
    if (!versions.has(key)) versions.set(key, `v${versionSeq++}`);
    return versions.get(key);
  };

  const fsService = {
    async resolve(inputPath, opts = {}) {
      const base = opts.cwd || workspaceDir;
      const abs = path.resolve(base, inputPath);
      return {
        targetKey: abs.toLowerCase(),
        displayPath: abs,
        procPath: abs,
      };
    },
    processPath(target) {
      return target.procPath;
    },
    contains(rootTarget, target) {
      const r = rootTarget.targetKey;
      const t = target.targetKey;
      return t === r || t.startsWith(r.endsWith(path.sep) ? r : `${r}${path.sep}`);
    },
    async stat(target) {
      try {
        const s = await stat(target.procPath);
        return {
          type: s.isDirectory() ? 'directory' : 'file',
          size: s.size,
          version: getVersion(target.procPath),
        };
      } catch {
        return null;
      }
    },
    async readText(target) {
      return readFile(target.procPath, 'utf8');
    },
    async writeText(target, content, expected) {
      const curExists = await this.stat(target);
      if (expected?.kind === 'replaceIfVersion' && curExists && curExists.version !== expected.version) {
        const err = new Error('Stale file version');
        err.code = 'FS_STALE_VERSION';
        throw err;
      }
      await writeFile(target.procPath, content, 'utf8');
      const nextVer = bumpVersion(target.procPath);
      return {
        operation: curExists ? 'update' : 'create',
        version: nextVer,
      };
    },
  };

  const services = {
    workingDirectory: {
      defaultDirectory: workspaceDir,
      get: () => workspaceDir,
    },
    sessions: {
      get: (id) => (id === 'sess-demo' ? { id, cwd: workspaceDir, events: sessionEvents } : undefined),
    },
    tools: {
      register(def) {
        registeredTool = def;
        return () => { registeredTool = null; };
      },
    },
    ...(options.configEditor ? { configEditor: options.configEditor } : {}),
    ...(options.connection ? { connection: options.connection } : {}),
  };

  const ctx = {
    fs: fsService,
    ...(options.fiberEntry ? { fiber: { entry: options.fiberEntry } } : {}),
    webServer: {
      register(route) {
        registeredRoute = route;
        return () => { registeredRoute = null; };
      },
    },
    get(key) {
      return services[key];
    },
    inject(deps, fn) {
      fn({ tools: services.tools });
    },
    effect(fn) {
      fn();
    },
  };

  apply(ctx, options.config);

  async function callApi(method, subPath, body, peer = ownerPeer, headers = {}) {
    const rawBody = body === undefined ? '' : JSON.stringify(body);
    const req = Readable.from(rawBody ? [Buffer.from(rawBody, 'utf8')] : []);
    req.method = method;
    req.url = `/api/dsh-md-craft${subPath}`;
    req.headers = headers;

    let statusCode = 200;
    let responseText = '';
    const res = {
      writableEnded: false,
      setHeader() {},
      end(chunk) {
        responseText += chunk ? String(chunk) : '';
        this.writableEnded = true;
      },
      get statusCode() { return statusCode; },
      set statusCode(v) { statusCode = v; },
    };

    if (options.legacyWebServer) await registeredRoute.handler(req, res);
    else await registeredRoute.handler(req, res, peer);
    return { status: statusCode, json: responseText ? JSON.parse(responseText) : {} };
  }

  return { callApi, routeAuth: registeredRoute.auth, getTool: () => registeredTool };
}

describe('index.js Host plugin routes & agent tool', () => {
  let tmpDir;
  let outsideFile;

  before(async () => {
    tmpDir = await mkdtemp(path.join(os.tmpdir(), 'dsh-md-craft-test-'));
    outsideFile = path.join(os.tmpdir(), `outside-${Date.now()}.md`);
    await writeFile(outsideFile, '# Secret\n', 'utf8');
  });

  after(async () => {
    await rm(tmpDir, { recursive: true, force: true });
    await rm(outsideFile, { force: true });
  });

  it('requires WebServer authentication and an admitted owner peer for reads and writes', async () => {
    const { callApi, routeAuth } = createMockContext(tmpDir, [], {
      connection: {
        admit() { assert.fail('modern routes must use the peer admitted by WebServer'); },
      },
    });
    assert.equal(routeAuth, 'required');

    const withoutPeer = await callApi('GET', '/file?path=README.md', undefined, null);
    assert.equal(withoutPeer.status, 401);

    const nonOwner = await callApi('POST', '/file', { path: 'README.md', content: '# No' }, {
      principal: { kind: 'guest' },
    });
    assert.equal(nonOwner.status, 403);
  });

  it('authenticates reads and writes when the legacy WebServer supplies no peer', async () => {
    const connection = {
      requestRejection() { assert.fail('legacy admission must also check the admitted principal'); },
      admit({ headers }) {
        assert.equal(this, connection);
        if (headers.origin === 'http://untrusted.example') return { rejection: 403 };
        if (headers.cookie === 'legacy=owner') return { peer: ownerPeer };
        if (headers.cookie === 'legacy=guest') return { peer: { principal: { kind: 'guest' } } };
        return { rejection: 401 };
      },
    };
    const { callApi } = createMockContext(tmpDir, [], { connection, legacyWebServer: true });
    const pathname = path.join(tmpDir, 'legacy.md');
    await writeFile(pathname, '# Legacy\n', 'utf8');
    const endpoint = '/file?path=legacy.md';
    const update = { path: 'legacy.md', content: '# Saved\n' };
    const ownerHeaders = { cookie: 'legacy=owner' };

    assert.equal((await callApi('GET', endpoint)).status, 401);
    assert.equal((await callApi('GET', endpoint, undefined, null, {
      ...ownerHeaders, origin: 'http://untrusted.example',
    })).status, 403);
    assert.equal((await callApi('POST', '/file', update, null, { cookie: 'legacy=guest' })).status, 403);
    assert.equal(await readFile(pathname, 'utf8'), '# Legacy\n');

    const read = await callApi('GET', endpoint, undefined, null, ownerHeaders);
    assert.equal(read.status, 200);
    assert.equal(read.json.content, '# Legacy\n');
    assert.equal((await callApi('POST', '/file', {
      ...update, expectedVersion: read.json.version,
    }, null, ownerHeaders)).status, 200);
    assert.equal(await readFile(pathname, 'utf8'), '# Saved\n');
  });

  it('rejects out-of-workspace file paths even for the admitted owner', async () => {
    const { callApi } = createMockContext(tmpDir);
    const escapeRead = await callApi('GET', `/file?path=${encodeURIComponent(outsideFile)}`);
    assert.equal(escapeRead.status, 403);
    assert.equal(escapeRead.json.code, 'PATH_OUT_OF_BOUNDS');
  });

  it('reads, writes with FsVersion optimistic lock, and returns 409 on stale version', async () => {
    const { callApi } = createMockContext(tmpDir);
    const notePath = path.join(tmpDir, '含空格的 note #1.md');
    await writeFile(notePath, '# Hello\n', 'utf8');

    const loaded = await callApi('GET', `/file?path=${encodeURIComponent(notePath)}`);
    assert.equal(loaded.status, 200);
    assert.equal(loaded.json.content, '# Hello\n');

    const saved = await callApi('POST', '/file', {
      path: notePath,
      content: '# Updated\n',
      expectedVersion: loaded.json.version,
    });
    assert.equal(saved.status, 200);
    assert.notEqual(saved.json.version, loaded.json.version);

    const conflict = await callApi('POST', '/file', {
      path: notePath,
      content: '# Stale write\n',
      expectedVersion: loaded.json.version,
    });
    assert.equal(conflict.status, 409);
    assert.equal(conflict.json.code, 'FS_STALE_VERSION');
    assert.equal(conflict.json.latestContent, '# Updated\n');
  });

  it('filters system reminders in /turns, dynamically accepts plugin tools, and externalizes large payloads on export', async () => {
    const bigPayload = { title: 'Large Card', data: 'x'.repeat(2200) };
    const events = [
      { seq: 1, type: 'session/title', data: { title: 'Physics Notes' } },
      { seq: 2, type: 'turn/start', data: { turn: 1 } },
      { seq: 3, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: '<system-reminder>hidden</system-reminder>' }] } },
      { seq: 4, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Explain 6-DOF' }] } },
      { seq: 5, type: 'tool/call', data: { turn: 1, callId: 'c1', name: 'my_custom_viz', arguments: JSON.stringify(bigPayload) } },
      { seq: 6, type: 'tool/result', data: { turn: 1, callId: 'c1', message: { source: { callId: 'c1' }, isError: false }, meta: { ok: true } } },
      {
        seq: 7,
        type: 'assistant/message',
        data: {
          turn: 1,
          message: {
            id: 'msg-1',
            content: [
              { type: 'text', text: 'Here is the explanation.' },
              { type: 'tool-call', id: 'c1' },
            ],
          },
        },
      },
    ];

    const { callApi, getTool } = createMockContext(tmpDir, events);

    const turnsRes = await callApi('GET', '/turns?sessionId=sess-demo&messageId=msg-1&tools=my_custom_viz');
    assert.equal(turnsRes.status, 200);
    assert.equal(turnsRes.json.turns.length, 1);
    const items = turnsRes.json.turns[0].items;
    assert.deepEqual(items.map((x) => x.kind), ['user', 'assistant-text', 'tool-card']);
    assert.equal(items[0].preview, 'Explain 6-DOF');
    assert.equal(items[2].toolName, 'my_custom_viz');

    const exportRes = await callApi('POST', '/export-turn', {
      sessionId: 'sess-demo',
      selectedItemIds: items.map((x) => x.id),
      allowedTools: ['my_custom_viz'],
      targetPath: 'notes/exported.md',
      externalThresholdChars: 1500,
    });
    assert.equal(exportRes.status, 200);
    assert.equal(exportRes.json.exportedTools, 1);
    assert.equal(exportRes.json.externalFiles.length, 1);
    assert.equal(exportRes.json.relPath, 'notes/exported.md');

    const mdContent = await readFile(path.join(tmpDir, 'notes/exported.md'), 'utf8');
    assert.match(mdContent, /```dsh-tool:my_custom_viz src="\.\/assets\/dsh-tools\/.+\.json" title="Large Card"/);
    assert.ok(!mdContent.includes('<system-reminder>'));

    // Also verify the shared agent tool path
    const tool = getTool();
    assert.ok(tool && tool.name === 'md_craft_export_note');
    const toolOut = await tool.execute(
      { sessionId: 'sess-demo', exportAll: true, targetPath: 'notes/from-tool.md' },
      { agent: { id: 'sess-demo' } },
    );
    assert.equal(toolOut.ok, true);
    assert.equal(toolOut.exportedTools, 1);
  });

  it('reads, clamps, and persists plugin performance settings via /settings', async () => {
    let savedEntryConfig = { existingFlag: true };
    const volatileStore = {
      overscanBlocks: 12,
      initialLiveBlocks: 32,
      keepMounted: false,
    };
    const mockConfig = {
      overscanBlocks: { get: () => volatileStore.overscanBlocks },
      initialLiveBlocks: { get: () => volatileStore.initialLiveBlocks },
      keepMounted: { get: () => volatileStore.keepMounted },
    };

    const { callApi } = createMockContext(tmpDir, [], {
      config: mockConfig,
      fiberEntry: { id: 'dsh-markdown-craft' },
      configEditor: {
        async edit(_entry, updater) {
          savedEntryConfig = updater(savedEntryConfig);
          volatileStore.overscanBlocks = savedEntryConfig.overscanBlocks;
          volatileStore.initialLiveBlocks = savedEntryConfig.initialLiveBlocks;
          volatileStore.keepMounted = savedEntryConfig.keepMounted;
        },
      },
    });

    const getRes = await callApi('GET', '/settings');
    assert.equal(getRes.status, 200);
    assert.equal(getRes.json.canPersist, true);
    assert.equal(getRes.json.settings.overscanBlocks, 12);

    const postRes = await callApi('POST', '/settings', {
      settings: { overscanBlocks: 40, initialLiveBlocks: 999, keepMounted: true },
    });
    assert.equal(postRes.status, 200);
    assert.equal(postRes.json.persisted, true);
    assert.equal(postRes.json.settings.overscanBlocks, 40);
    assert.equal(postRes.json.settings.initialLiveBlocks, 200); // clamped to max
    assert.equal(postRes.json.settings.keepMounted, true);
    assert.equal(savedEntryConfig.existingFlag, true);
    assert.equal(savedEntryConfig.overscanBlocks, 40);
  });

  it('always excludes built-in operational tools (glob, read_image, mcp__) even when passed in allowedTools', async () => {
    const events = [
      { seq: 1, type: 'session/title', data: { title: 'RL Study' } },
      { seq: 2, type: 'turn/start', data: { turn: 1 } },
      { seq: 3, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Run simulation' }] } },
      { seq: 4, type: 'tool/call', data: { turn: 1, callId: 'c-glob', name: 'glob', arguments: JSON.stringify({ pattern: '*' }) } },
      { seq: 5, type: 'tool/result', data: { turn: 1, callId: 'c-glob', message: { source: { callId: 'c-glob' }, isError: false }, meta: { ok: true } } },
      { seq: 6, type: 'tool/call', data: { turn: 1, callId: 'c-img', name: 'read_image', arguments: JSON.stringify({ file_path: 'plot.png' }) } },
      { seq: 7, type: 'tool/result', data: { turn: 1, callId: 'c-img', message: { source: { callId: 'c-img' }, isError: false }, meta: { ok: true } } },
      { seq: 8, type: 'tool/call', data: { turn: 1, callId: 'c-mcp', name: 'mcp__matlab__run', arguments: JSON.stringify({ code: '1+1' }) } },
      { seq: 9, type: 'tool/result', data: { turn: 1, callId: 'c-mcp', message: { source: { callId: 'c-mcp' }, isError: false }, meta: { ok: true } } },
      { seq: 10, type: 'tool/call', data: { turn: 1, callId: 'c-viz', name: 'ui_render', arguments: JSON.stringify({ title: 'Chart', root: 'c' }) } },
      { seq: 11, type: 'tool/result', data: { turn: 1, callId: 'c-viz', message: { source: { callId: 'c-viz' }, isError: false }, meta: { ok: true } } },
      {
        seq: 12,
        type: 'assistant/message',
        data: {
          turn: 1,
          message: {
            id: 'msg-rl',
            content: [
              { type: 'tool-call', id: 'c-glob' },
              { type: 'tool-call', id: 'c-img' },
              { type: 'tool-call', id: 'c-mcp' },
              { type: 'tool-call', id: 'c-viz' },
              { type: 'text', text: 'Done!\n\n![DQN 动图](<dqn_cartpole_animation.gif>)\n\nSee [code](<dqn_cartpole_demo.m#L64-L70>).' },
            ],
          },
        },
      },
    ];

    const { callApi } = createMockContext(tmpDir, events);

    // Even if a client sends glob / read_image / mcp__matlab__run in tools=, only ui_render survives
    const turnsRes = await callApi('GET', '/turns?sessionId=sess-demo&tools=glob,read_image,mcp__matlab__run,ui_render');
    assert.equal(turnsRes.status, 200);
    const items = turnsRes.json.turns[0].items;
    assert.deepEqual(items.map((x) => x.toolName || x.kind), ['user', 'ui_render', 'assistant-text']);

    const exportRes = await callApi('POST', '/export-turn', {
      sessionId: 'sess-demo',
      exportAll: true,
      allowedTools: ['glob', 'read_image', 'mcp__matlab__run', 'ui_render'],
      targetPath: 'notes/rl-study.md',
    });
    assert.equal(exportRes.status, 200);
    assert.equal(exportRes.json.exportedTools, 1);

    const exported = await readFile(path.join(tmpDir, 'notes/rl-study.md'), 'utf8');
    assert.ok(!exported.includes('dsh-tool:glob'));
    assert.ok(!exported.includes('dsh-tool:read_image'));
    assert.ok(!exported.includes('dsh-tool:mcp__matlab__run'));
    assert.match(exported, /```dsh-tool:ui_render/);
    // Relative image & code link paths are rebased from workspace root to notes/
    assert.ok(exported.includes('![DQN 动图](<../dqn_cartpole_animation.gif>)'));
    assert.ok(exported.includes('[code](<../dqn_cartpole_demo.m#L64-L70>)'));
  });

  it('rebases relative Markdown images, links, ref definitions, and HTML tags while preserving code, math, and URLs', () => {
    const srcDir = path.join(tmpDir, 'course');
    const noteDir = path.join(srcDir, 'notes');

    const md = [
      '![Results](<dqn_cartpole_results.png>)',
      '![GIF](dqn_cartpole_animation.gif "Live")',
      '[Slide](<6 智能控制-强化学习与控制.pdf_by_PaddleOCR-VL-1.6.md#L317>)',
      '[![Badge](assets/icon.png)](docs/guide.md)',
      '<img src="dqn_cartpole_snapshots.png" width="600" alt="Snapshots">',
      '<a href="dqn_cartpole_demo.m#L10">Script</a>',
      '[Web](https://example.com/a.png) and [Anchor](#sec) and ![Abs](/abs/pic.png)',
      'Inline code `![not-rebased](a.png)` and math $f[x](t)$ and $5 to $10 with ![ok](fig.png)',
      '$$x = 1$$ and trailing ![after-math](after.png)',
      '```markdown',
      '![inside-fence](stay.png)',
      '```',
      '$$',
      'v[s](a) = 0',
      '$$',
      '[fig-ref]: <dqn_cartpole_snapshots.png> "Ref"',
    ].join('\n');

    const rebased = rebaseMarkdownRelativePaths(md, srcDir, noteDir);
    assert.ok(rebased.includes('![Results](<../dqn_cartpole_results.png>)'));
    assert.ok(rebased.includes('![GIF](../dqn_cartpole_animation.gif "Live")'));
    assert.ok(rebased.includes('[Slide](<../6 智能控制-强化学习与控制.pdf_by_PaddleOCR-VL-1.6.md#L317>)'));
    assert.ok(rebased.includes('[![Badge](../assets/icon.png)](../docs/guide.md)'));
    assert.ok(rebased.includes('<img src="../dqn_cartpole_snapshots.png" width="600" alt="Snapshots">'));
    assert.ok(rebased.includes('<a href="../dqn_cartpole_demo.m#L10">Script</a>'));
    assert.ok(rebased.includes('[Web](https://example.com/a.png)'));
    assert.ok(rebased.includes('[Anchor](#sec)'));
    assert.ok(rebased.includes('![Abs](/abs/pic.png)'));
    assert.ok(rebased.includes('`![not-rebased](a.png)`'));
    assert.ok(rebased.includes('$f[x](t)$'));
    assert.ok(rebased.includes('![ok](../fig.png)'));
    assert.ok(rebased.includes('$$x = 1$$ and trailing ![after-math](../after.png)'));
    assert.ok(rebased.includes('![inside-fence](stay.png)'));
    assert.ok(rebased.includes('v[s](a) = 0'));
    assert.ok(rebased.includes('[fig-ref]: <../dqn_cartpole_snapshots.png> "Ref"'));

    // Same directory is a no-op
    assert.equal(rebaseMarkdownRelativePaths(md, srcDir, srcDir), md);
  });
});
