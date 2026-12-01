import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { after, before, describe, it } from 'node:test';
import { apply } from '../index.js';

function createMockContext(workspaceDir, sessionEvents = [], options = {}) {
  let routeHandler = null;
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
  };

  const ctx = {
    fs: fsService,
    ...(options.fiberEntry ? { fiber: { entry: options.fiberEntry } } : {}),
    connection: {
      requestRejection({ headers }) {
        return headers['x-reject'] ? 401 : undefined;
      },
    },
    webServer: {
      register(route) {
        routeHandler = route.handler;
        return () => { routeHandler = null; };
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

  async function callApi(method, subPath, body, headers = {}) {
    const rawBody = body === undefined ? '' : JSON.stringify(body);
    const req = Readable.from(rawBody ? [Buffer.from(rawBody, 'utf8')] : []);
    req.method = method;
    req.url = `/api/dsh-md-studio${subPath}`;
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

    await routeHandler(req, res);
    return { status: statusCode, json: responseText ? JSON.parse(responseText) : {} };
  }

  return { callApi, getTool: () => registeredTool };
}

describe('index.js Host plugin routes & agent tool', () => {
  let tmpDir;
  let outsideFile;

  before(async () => {
    tmpDir = await mkdtemp(path.join(os.tmpdir(), 'dsh-md-studio-test-'));
    outsideFile = path.join(os.tmpdir(), `outside-${Date.now()}.md`);
    await writeFile(outsideFile, '# Secret\n', 'utf8');
  });

  after(async () => {
    await rm(tmpDir, { recursive: true, force: true });
    await rm(outsideFile, { force: true });
  });

  it('rejects unauthorized HTTP requests and out-of-workspace file paths', async () => {
    const { callApi } = createMockContext(tmpDir);

    const unauth = await callApi('GET', '/file?path=README.md', undefined, { 'x-reject': '1' });
    assert.equal(unauth.status, 401);

    const escapeRead = await callApi('GET', `/file?path=${encodeURIComponent(outsideFile)}`);
    assert.equal(escapeRead.status, 403);
    assert.equal(escapeRead.json.code, 'PATH_OUT_OF_BOUNDS');
  });

  it('reads, writes with FsVersion optimistic lock, and returns 409 on stale version', async () => {
    const { callApi } = createMockContext(tmpDir);
    const notePath = path.join(tmpDir, 'demo.md');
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
    assert.ok(tool && tool.name === 'md_studio_export_note');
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
      fiberEntry: { id: 'dsh-markdown-studio' },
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
});
