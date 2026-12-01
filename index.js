import { mkdir } from 'node:fs/promises';
import path from 'node:path';

export const name = 'dsh-markdown-studio';
export const inject = ['webServer', 'connection', 'fs'];

const ROUTE_PREFIX = '/api/dsh-md-studio';
const MAX_BODY_BYTES = 4 * 1024 * 1024;
const MAX_ASSET_BYTES = 2 * 1024 * 1024;
const DEFAULT_EXTERNAL_THRESHOLD = 1500;

export const DEFAULT_STUDIO_SETTINGS = Object.freeze({
  virtualizeEnabled: true,
  virtualizeThreshold: 48,
  initialLiveBlocks: 32,
  initialReadGroups: 14,
  overscanBlocks: 12,
  overscanPx: 900,
  keepMounted: false,
  coalesceReadProse: true,
  readGroupMaxBlocks: 12,
  splitDebounceMs: 450,
});

function clampInt(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function normalizeStudioSettings(input, base = DEFAULT_STUDIO_SETTINGS) {
  const src = isObj(input) ? input : {};
  const fb = isObj(base) ? base : DEFAULT_STUDIO_SETTINGS;
  return {
    virtualizeEnabled: typeof src.virtualizeEnabled === 'boolean' ? src.virtualizeEnabled : Boolean(fb.virtualizeEnabled),
    virtualizeThreshold: clampInt(src.virtualizeThreshold, 16, 500, fb.virtualizeThreshold),
    initialLiveBlocks: clampInt(src.initialLiveBlocks, 8, 200, fb.initialLiveBlocks),
    initialReadGroups: clampInt(src.initialReadGroups, 4, 100, fb.initialReadGroups),
    overscanBlocks: clampInt(src.overscanBlocks, 2, 80, fb.overscanBlocks),
    overscanPx: clampInt(src.overscanPx, 200, 4000, fb.overscanPx),
    keepMounted: typeof src.keepMounted === 'boolean' ? src.keepMounted : Boolean(fb.keepMounted),
    coalesceReadProse: typeof src.coalesceReadProse === 'boolean' ? src.coalesceReadProse : Boolean(fb.coalesceReadProse),
    readGroupMaxBlocks: clampInt(src.readGroupMaxBlocks, 2, 40, fb.readGroupMaxBlocks),
    splitDebounceMs: clampInt(src.splitDebounceMs, 100, 1500, fb.splitDebounceMs),
  };
}

let Schema = null;
try {
  const mod = await import('@deepseek-ai/schemastery');
  const z = mod?.default ?? mod;
  if (z && typeof z.object === 'function' && typeof z.boolean().volatile === 'function') {
    Schema = z;
  }
} catch {
  Schema = null;
}

export const Config = Schema === null ? undefined : Schema.object({
  virtualizeEnabled: Schema.boolean().default(DEFAULT_STUDIO_SETTINGS.virtualizeEnabled).volatile(),
  virtualizeThreshold: Schema.natural().min(16).max(500).default(DEFAULT_STUDIO_SETTINGS.virtualizeThreshold).volatile(),
  initialLiveBlocks: Schema.natural().min(8).max(200).default(DEFAULT_STUDIO_SETTINGS.initialLiveBlocks).volatile(),
  initialReadGroups: Schema.natural().min(4).max(100).default(DEFAULT_STUDIO_SETTINGS.initialReadGroups).volatile(),
  overscanBlocks: Schema.natural().min(2).max(80).default(DEFAULT_STUDIO_SETTINGS.overscanBlocks).volatile(),
  overscanPx: Schema.natural().min(200).max(4000).default(DEFAULT_STUDIO_SETTINGS.overscanPx).volatile(),
  keepMounted: Schema.boolean().default(DEFAULT_STUDIO_SETTINGS.keepMounted).volatile(),
  coalesceReadProse: Schema.boolean().default(DEFAULT_STUDIO_SETTINGS.coalesceReadProse).volatile(),
  readGroupMaxBlocks: Schema.natural().min(2).max(40).default(DEFAULT_STUDIO_SETTINGS.readGroupMaxBlocks).volatile(),
  splitDebounceMs: Schema.natural().min(100).max(1500).default(DEFAULT_STUDIO_SETTINGS.splitDebounceMs).volatile(),
});

// Built-in workspace/control tools that are not visual content cards when exporting without an explicit tool allowlist
const NON_CONTENT_BUILTIN_TOOLS = new Set([
  'read', 'write', 'edit', 'apply_patch', 'glob', 'grep', 'read_image',
  'bash', 'gitbash_native', 'gitbash_to_native_path', 'working_directory',
  'web_search', 'web_fetch', 'skill', 'todo_write', 'present',
  'subagent', 'subagent_fork', 'send_message', 'wait_agent', 'list_agents', 'list_subagent_models',
  'job_list', 'job_output', 'job_kill', 'workflow',
  'memory_list', 'memory_read', 'memory_search', 'memory_write', 'memory_delete', 'memory_prune', 'memory_delete_all',
  'schedule_list', 'schedule_view', 'schedule_create', 'schedule_edit',
  'create_goal', 'get_goal', 'update_goal', 'ask_user_question',
  'plugin_manager', 'cordis_inspect_list', 'cordis_inspect_query', 'session_title_tools',
  'list_mcp_resources', 'list_mcp_resource_templates', 'read_mcp_resource',
  'load_workspace_dependencies', 'import_chat', 'codex_subscription_preferences',
  'md_studio_export_note',
]);

function isObj(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function sendJson(res, status, payload) {
  if (res.writableEnded) return;
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
    total += buf.length;
    if (total > MAX_BODY_BYTES) {
      const err = new Error('Request body exceeds 4 MiB limit');
      err.status = 413;
      throw err;
    }
    chunks.push(buf);
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const err = new Error('Invalid JSON payload');
    err.status = 400;
    throw err;
  }
}

function sanitizeFilename(input, fallback = 'note') {
  const cleaned = String(input || '')
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '')
    .slice(0, 64);
  return cleaned || fallback;
}

function escapeAttr(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function safeJsonParse(raw) {
  if (isObj(raw)) return raw;
  if (typeof raw !== 'string') return undefined;
  try {
    const parsed = JSON.parse(raw);
    return isObj(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function normalizeTextFromContent(content) {
  if (!Array.isArray(content)) return '';
  return content
    .filter((b) => isObj(b) && b.type === 'text' && typeof b.text === 'string')
    .map((b) => b.text)
    .join('\n\n')
    .trim();
}

function isInternalInjectedUserText(text) {
  if (!text) return true;
  if (text.startsWith('<system-reminder>')) return true;
  if (text.startsWith('Time sampled while preparing turn')) return true;
  if (/^<system-instruction[\s>]/.test(text)) return true;
  return false;
}

function formatDateTag(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}

function toWorkspaceRelPath(baseCwd, absPath) {
  if (!baseCwd || !absPath) return absPath;
  const isWin = process.platform === 'win32';
  const normBase = path.resolve(baseCwd);
  const normTarget = path.resolve(absPath);
  const cmpBase = isWin ? normBase.toLowerCase() : normBase;
  const cmpTarget = isWin ? normTarget.toLowerCase() : normTarget;
  const sep = path.sep;
  if (cmpTarget === cmpBase) return '';
  if (cmpTarget.startsWith(cmpBase.endsWith(sep) ? cmpBase : `${cmpBase}${sep}`)) {
    return path.relative(normBase, normTarget).replace(/\\/g, '/');
  }
  return absPath;
}

export function apply(ctx, config) {
  function readConfigField(key) {
    if (!config || !(key in config)) return undefined;
    const raw = config[key];
    return raw && typeof raw.get === 'function' ? raw.get() : raw;
  }

  let runtimeSettings = normalizeStudioSettings({
    virtualizeEnabled: readConfigField('virtualizeEnabled'),
    virtualizeThreshold: readConfigField('virtualizeThreshold'),
    initialLiveBlocks: readConfigField('initialLiveBlocks'),
    initialReadGroups: readConfigField('initialReadGroups'),
    overscanBlocks: readConfigField('overscanBlocks'),
    overscanPx: readConfigField('overscanPx'),
    keepMounted: readConfigField('keepMounted'),
    coalesceReadProse: readConfigField('coalesceReadProse'),
    readGroupMaxBlocks: readConfigField('readGroupMaxBlocks'),
    splitDebounceMs: readConfigField('splitDebounceMs'),
  });

  function readCurrentSettings() {
    const liveVolatile = {};
    for (const key of Object.keys(DEFAULT_STUDIO_SETTINGS)) {
      const raw = config && key in config ? config[key] : undefined;
      if (raw && typeof raw.get === 'function') {
        liveVolatile[key] = raw.get();
      }
    }
    return normalizeStudioSettings(liveVolatile, runtimeSettings);
  }

  async function saveSettings(patch) {
    const next = normalizeStudioSettings(patch, readCurrentSettings());
    runtimeSettings = next;
    const entry = ctx.fiber?.entry;
    const editor = ctx.get('configEditor');
    if (entry !== undefined && editor && typeof editor.edit === 'function') {
      await editor.edit(entry, (current) => ({
        ...(isObj(current) ? current : {}),
        ...next,
      }));
      return { ok: true, settings: readCurrentSettings(), persisted: true };
    }
    return { ok: true, settings: next, persisted: false };
  }

  function resolveSessionCwd(sessionId) {
    const sessions = ctx.get('sessions');
    const wd = ctx.get('workingDirectory');
    const session = sessionId && sessions?.get ? sessions.get(sessionId) : undefined;
    if (session) {
      if (wd?.get) {
        try {
          const dir = wd.get(session);
          if (dir) return dir;
        } catch {
          // fall through
        }
      }
      if (session.cwd) return session.cwd;
      if (session.header?.cwd) return session.header.cwd;
    }
    if (wd?.defaultDirectory) return wd.defaultDirectory;
    return process.cwd();
  }

  async function collectAllowedRoots(sessionId, extraDir) {
    const roots = [];
    const seen = new Set();
    const addRoot = async (dir) => {
      if (!dir || typeof dir !== 'string') return;
      try {
        const resolved = await ctx.fs.resolve(dir);
        const key = String(resolved.targetKey);
        if (!seen.has(key)) {
          seen.add(key);
          roots.push({ target: resolved, procPath: ctx.fs.processPath(resolved) });
        }
      } catch {
        // ignore unresolvable roots
      }
    };

    await addRoot(resolveSessionCwd(sessionId));
    if (extraDir) await addRoot(extraDir);

    const wsRegistry = ctx.get('workspaceRegistry');
    if (wsRegistry && typeof wsRegistry.list === 'function') {
      try {
        const list = wsRegistry.list();
        for (const ws of list || []) {
          if (ws?.path) await addRoot(ws.path);
        }
      } catch {
        // ignore
      }
    }
    return roots;
  }

  async function assertPathAllowed(target, sessionId, extraDir) {
    const roots = await collectAllowedRoots(sessionId, extraDir);
    if (roots.length === 0) return resolveSessionCwd(sessionId);
    const match = roots.find((r) => ctx.fs.contains(r.target, target));
    if (!match) {
      const err = new Error(`Path escapes authorized workspace boundaries: ${target.displayPath}`);
      err.status = 403;
      err.code = 'PATH_OUT_OF_BOUNDS';
      throw err;
    }
    return match.procPath;
  }

  function resolveSandboxPolicy(sessionId, workspaceRoot, callerSession) {
    const sp = ctx.get('sandboxPolicy');
    if (sp && typeof sp.resolve === 'function' && callerSession) {
      try {
        const resolved = sp.resolve({ session: callerSession });
        if (resolved) return resolved;
      } catch {
        // fall through
      }
    }
    return {
      mode: 'workspace-write',
      workspaceRoot: workspaceRoot || resolveSessionCwd(sessionId),
      ...(sessionId ? { sessionId } : {}),
    };
  }

  async function readFullFile(filePath, sessionId) {
    const cwd = resolveSessionCwd(sessionId);
    const target = await ctx.fs.resolve(filePath, { cwd });
    await assertPathAllowed(target, sessionId);
    const info = await ctx.fs.stat(target);
    if (!info) {
      const err = new Error(`File not found: ${filePath}`);
      err.status = 404;
      err.code = 'FS_NOT_FOUND';
      throw err;
    }
    if (info.type !== 'file') {
      const err = new Error(`Path is not a regular file: ${filePath}`);
      err.status = 400;
      err.code = 'FS_NOT_REGULAR_FILE';
      throw err;
    }
    const content = await ctx.fs.readText(target);
    return {
      path: ctx.fs.processPath(target),
      displayPath: target.displayPath,
      version: String(info.version),
      size: info.size ?? Buffer.byteLength(content, 'utf8'),
      content,
    };
  }

  async function writeFullFile(filePath, content, options = {}) {
    const { sessionId, expectedVersion, createIfAbsent, force, callerSession } = options;
    const cwd = resolveSessionCwd(sessionId);
    const target = await ctx.fs.resolve(filePath, { cwd });
    const matchedRoot = await assertPathAllowed(target, sessionId);
    const procPath = ctx.fs.processPath(target);
    const policy = resolveSandboxPolicy(sessionId, matchedRoot, callerSession);

    if (policy.mode === 'read-only') {
      const err = new Error('Write denied under read-only sandbox mode');
      err.status = 403;
      err.code = 'SANDBOX_READ_ONLY';
      throw err;
    }

    await mkdir(path.dirname(procPath), { recursive: true });

    let expected;
    if (createIfAbsent) {
      expected = { kind: 'createIfAbsent' };
    } else if (expectedVersion && !force) {
      expected = { kind: 'replaceIfVersion', version: expectedVersion };
    }

    try {
      const outcome = await ctx.fs.writeText(target, String(content ?? ''), expected, undefined, policy);
      return {
        ok: true,
        path: procPath,
        operation: outcome.operation,
        version: String(outcome.version),
      };
    } catch (err) {
      const code = err?.code || '';
      if (code === 'FS_STALE_VERSION' || /stale/i.test(String(err?.message || ''))) {
        let latestContent;
        let latestVersion;
        try {
          const latest = await readFullFile(procPath, sessionId);
          latestContent = latest.content;
          latestVersion = latest.version;
        } catch {
          // ignore secondary read error
        }
        const conflictErr = new Error('File was modified externally since it was loaded');
        conflictErr.status = 409;
        conflictErr.code = 'FS_STALE_VERSION';
        conflictErr.details = { latestContent, latestVersion };
        throw conflictErr;
      }
      throw err;
    }
  }

  async function readAssetFile({ sessionId, baseFile, src }) {
    if (!src || typeof src !== 'string') {
      const err = new Error('Missing src parameter');
      err.status = 400;
      throw err;
    }
    const cwd = resolveSessionCwd(sessionId);
    const baseDir = baseFile
      ? path.dirname(ctx.fs.processPath(await ctx.fs.resolve(baseFile, { cwd })))
      : cwd;
    const candidate = path.isAbsolute(src) ? src : path.resolve(baseDir, src);
    const target = await ctx.fs.resolve(candidate, { cwd: baseDir });
    await assertPathAllowed(target, sessionId, baseDir);

    const info = await ctx.fs.stat(target);
    if (!info || info.type !== 'file') {
      const err = new Error(`External asset not found: ${src}`);
      err.status = 404;
      err.code = 'FS_NOT_FOUND';
      throw err;
    }
    if (typeof info.size === 'number' && info.size > MAX_ASSET_BYTES) {
      const err = new Error(`External asset exceeds 2 MiB limit (${info.size} bytes)`);
      err.status = 413;
      err.code = 'ASSET_TOO_LARGE';
      throw err;
    }

    const content = await ctx.fs.readText(target);
    return {
      path: ctx.fs.processPath(target),
      version: String(info.version),
      content,
    };
  }

  async function writeExternalToolAsset({ sessionId, baseFile, toolName, titleHint, content, baseSlug, callerSession }) {
    const cwd = resolveSessionCwd(sessionId);
    const docTarget = baseFile
      ? await ctx.fs.resolve(baseFile, { cwd })
      : await ctx.fs.resolve(path.join(cwd, 'notes', 'untitled.md'), { cwd });
    await assertPathAllowed(docTarget, sessionId);
    const docProcPath = ctx.fs.processPath(docTarget);
    const docDir = path.dirname(docProcPath);
    const assetDir = path.join(docDir, 'assets', 'dsh-tools');

    const slugBase = sanitizeFilename(
      baseSlug || titleHint || `${path.basename(docProcPath, path.extname(docProcPath))}-${toolName}`,
      sanitizeFilename(toolName, 'tool'),
    );

    let fileName = `${slugBase}.json`;
    let attempt = 1;
    let targetPath = path.join(assetDir, fileName);
    while (attempt < 500) {
      const resolved = await ctx.fs.resolve(targetPath, { cwd: docDir });
      const st = await ctx.fs.stat(resolved);
      if (!st) break;
      attempt += 1;
      fileName = `${slugBase}-${attempt}.json`;
      targetPath = path.join(assetDir, fileName);
    }

    const written = await writeFullFile(targetPath, content, {
      sessionId,
      createIfAbsent: true,
      callerSession,
    });
    return {
      relSrc: `./assets/dsh-tools/${fileName}`,
      path: written.path,
      version: written.version,
    };
  }

  async function loadSessionEvents(sessionId) {
    const sessions = ctx.get('sessions');
    const live = sessionId && sessions?.get ? sessions.get(sessionId) : undefined;
    if (live && Array.isArray(live.events) && live.events.length > 0) {
      return {
        events: live.events,
        cwd: resolveSessionCwd(sessionId),
        header: live.header,
      };
    }

    const persistence = ctx.get('sessionPersistence');
    if (!persistence || typeof persistence.open !== 'function') {
      const err = new Error(`Session "${sessionId}" is not active and sessionPersistence is unavailable`);
      err.status = 404;
      throw err;
    }

    let handle;
    try {
      handle = await persistence.open(sessionId, 'read');
      const allEvents = [];
      let offset = 0;
      const chunkSize = 2000;
      while (true) {
        const res = await handle.read(offset, chunkSize);
        const batch = Array.isArray(res?.events) ? res.events : [];
        if (batch.length === 0) break;
        for (const ev of batch) allEvents.push(ev);
        if (batch.length < chunkSize) break;
        offset += batch.length;
      }
      return {
        events: allEvents,
        cwd: handle.header?.cwd || resolveSessionCwd(sessionId),
        header: handle.header,
      };
    } finally {
      if (handle && typeof handle.close === 'function') {
        await handle.close().catch(() => {});
      }
    }
  }

  function extractSessionTitle(events, fallback) {
    for (let i = events.length - 1; i >= 0; i -= 1) {
      const ev = events[i];
      if (ev?.type === 'session/title' && typeof ev.data?.title === 'string' && ev.data.title.trim()) {
        return ev.data.title.trim();
      }
    }
    return fallback;
  }

  /**
   * Plugin-agnostic session outline builder: collects user prompts, assistant
   * Markdown blocks, and any successful tool calls admitted by `allowedToolsSet`
   * (dynamically discovered by the client from active `tool.call.toolview` plugins,
   * or non-housekeeping plugin tools by default).
   */
  function buildSessionOutline(events, allowedToolsSet) {
    const sorted = events
      .filter((e) => isObj(e) && typeof e.seq === 'number')
      .slice()
      .sort((a, b) => a.seq - b.seq);

    const callsById = new Map();
    const okResultById = new Map();

    let currentTurn = 0;
    const eventTurns = new Map();

    for (const ev of sorted) {
      const data = isObj(ev.data) ? ev.data : {};
      if (ev.type === 'turn/start' && typeof data.turn === 'number') {
        currentTurn = data.turn;
      }
      const evTurn = typeof data.turn === 'number' ? data.turn : currentTurn;
      eventTurns.set(ev.seq, evTurn);

      if (ev.type === 'tool/call' && typeof data.callId === 'string') {
        const parsedArgs = safeJsonParse(data.arguments);
        callsById.set(data.callId, {
          callId: data.callId,
          name: data.name,
          args: parsedArgs,
          turn: evTurn,
          seq: ev.seq,
        });
      }

      if (ev.type === 'tool/result') {
        const msg = isObj(data.message) ? data.message : {};
        const callId = isObj(msg.source) && typeof msg.source.callId === 'string' ? msg.source.callId : data.callId;
        const call = callId ? callsById.get(callId) : undefined;
        if (!call) continue;
        const meta = isObj(data.meta) ? data.meta : {};
        const failed = msg.isError === true || data.isError === true || isObj(data.error) || meta.ok === false;
        if (failed) continue;
        okResultById.set(callId, { meta, seq: ev.seq });
      }
    }

    const isExportableTool = (toolName) => {
      if (!toolName || typeof toolName !== 'string') return false;
      if (allowedToolsSet && allowedToolsSet.size > 0) {
        return allowedToolsSet.has(toolName);
      }
      return !NON_CONTENT_BUILTIN_TOOLS.has(toolName) && !toolName.startsWith('mcp__');
    };

    const turnsMap = new Map();
    const turnOrder = [];
    const ensureTurn = (turnNum) => {
      let t = turnsMap.get(turnNum);
      if (!t) {
        t = {
          turn: turnNum,
          messageIds: [],
          items: [],
          emittedToolKeys: new Set(),
        };
        turnsMap.set(turnNum, t);
        turnOrder.push(turnNum);
      }
      return t;
    };

    for (const ev of sorted) {
      const evTurn = eventTurns.get(ev.seq);
      if (ev.type === 'user/message') {
        const srcKind = ev.data?.source?.kind;
        if (srcKind && srcKind !== 'user') continue;
        const userText = normalizeTextFromContent(ev.data?.content);
        if (isInternalInjectedUserText(userText)) continue;
        const t = ensureTurn(evTurn);
        t.items.push({
          id: `u:${ev.seq}`,
          kind: 'user',
          turn: evTurn,
          seq: ev.seq,
          text: userText,
          preview: userText.replace(/\s+/g, ' ').slice(0, 140),
          charCount: userText.length,
        });
        continue;
      }

      if (ev.type === 'assistant/message') {
        const msg = ev.data?.message;
        const msgId = typeof msg?.id === 'string' ? msg.id : undefined;
        const blocks = Array.isArray(msg?.content) ? msg.content : [];
        const t = ensureTurn(evTurn);
        if (msgId && !t.messageIds.includes(msgId)) t.messageIds.push(msgId);

        let blockIdx = 0;
        for (const block of blocks) {
          blockIdx += 1;
          if (!isObj(block)) continue;

          if (block.type === 'text' && typeof block.text === 'string' && block.text.trim()) {
            const cleaned = block.text.trim();
            t.items.push({
              id: `a:${ev.seq}:${blockIdx}`,
              kind: 'assistant-text',
              turn: evTurn,
              seq: ev.seq,
              messageId: msgId,
              text: cleaned,
              preview: cleaned.replace(/\s+/g, ' ').slice(0, 140),
              charCount: cleaned.length,
            });
          } else if (block.type === 'tool-call' && typeof block.id === 'string') {
            const call = callsById.get(block.id);
            const result = call ? okResultById.get(call.callId) : undefined;
            if (!call || !result || !isExportableTool(call.name)) continue;
            if (t.emittedToolKeys.has(call.callId)) continue;

            const payloadObj = isObj(result.meta?.normalized) ? result.meta.normalized : call.args;
            if (!isObj(payloadObj)) continue;
            t.emittedToolKeys.add(call.callId);

            const title = typeof payloadObj.title === 'string' ? payloadObj.title.trim() : '';
            const prettyLen = JSON.stringify(payloadObj, null, 2).length;
            t.items.push({
              id: `t:${call.callId}`,
              kind: 'tool-card',
              turn: evTurn,
              seq: ev.seq,
              messageId: msgId,
              callId: call.callId,
              toolName: call.name,
              title: title || call.name,
              payloadObj,
              charCount: prettyLen,
            });
          }
        }
      }
    }

    const turns = turnOrder
      .map((num) => turnsMap.get(num))
      .filter((t) => t && t.items.length > 0);

    return { sorted, turns };
  }

  async function listSessionTurns(sessionId, messageId, allowedTools) {
    if (!sessionId || typeof sessionId !== 'string') {
      const err = new Error('Missing sessionId');
      err.status = 400;
      throw err;
    }
    const allowedSet = Array.isArray(allowedTools) && allowedTools.length > 0 ? new Set(allowedTools) : null;
    const loaded = await loadSessionEvents(sessionId);
    const { sorted, turns } = buildSessionOutline(loaded.events, allowedSet);
    const title = extractSessionTitle(sorted, `note-${formatDateTag()}`);
    let focusedTurn = null;
    if (messageId) {
      const found = turns.find((t) => t.messageIds.includes(messageId));
      if (found) focusedTurn = found.turn;
    }
    if (focusedTurn === null && turns.length > 0) {
      focusedTurn = turns[turns.length - 1].turn;
    }
    return {
      sessionId,
      title,
      cwd: loaded.cwd,
      focusedTurn,
      defaultTargetPath: `notes/${sanitizeFilename(title, `note-${formatDateTag()}`)}.md`,
      turns: turns.map((t) => ({
        turn: t.turn,
        messageIds: t.messageIds,
        items: t.items.map((item) => ({
          id: item.id,
          kind: item.kind,
          turn: item.turn,
          toolName: item.toolName,
          title: item.title,
          preview: item.preview,
          charCount: item.charCount,
        })),
      })),
    };
  }

  async function exportTurnToNote({
    sessionId,
    messageId,
    turn,
    exportAll = false,
    selectedItemIds,
    allowedTools,
    targetPath,
    mode = 'create',
    externalThresholdChars = DEFAULT_EXTERNAL_THRESHOLD,
    title: explicitTitle,
    outputSessionId,
    callerSession,
    locale = 'zh',
  }) {
    if (!sessionId || typeof sessionId !== 'string') {
      const err = new Error('Missing sessionId');
      err.status = 400;
      throw err;
    }

    const allowedSet = Array.isArray(allowedTools) && allowedTools.length > 0 ? new Set(allowedTools) : null;
    const loaded = await loadSessionEvents(sessionId);
    const { sorted, turns } = buildSessionOutline(loaded.events, allowedSet);

    if (turns.length === 0) {
      const err = new Error('Session contains no exportable turns');
      err.status = 404;
      throw err;
    }

    const hasExplicitSelection = Array.isArray(selectedItemIds) && selectedItemIds.length > 0;
    const selectedSet = hasExplicitSelection ? new Set(selectedItemIds.map(String)) : null;

    let matchedTurn = typeof turn === 'number' && Number.isFinite(turn) ? turn : undefined;
    if (!hasExplicitSelection && !exportAll && matchedTurn === undefined) {
      if (messageId) {
        const hit = turns.find((t) => t.messageIds.includes(messageId));
        if (hit) matchedTurn = hit.turn;
      }
      if (matchedTurn === undefined) {
        matchedTurn = turns[turns.length - 1].turn;
      }
    }

    const writeSessionId = outputSessionId || sessionId;
    const baseCwd = outputSessionId ? resolveSessionCwd(outputSessionId) : (loaded.cwd || resolveSessionCwd(sessionId));
    const sessionTitle = explicitTitle || extractSessionTitle(sorted, `note-${formatDateTag()}`);
    let resolvedTargetPath;
    if (targetPath && typeof targetPath === 'string' && targetPath.trim()) {
      resolvedTargetPath = path.isAbsolute(targetPath.trim())
        ? targetPath.trim()
        : path.resolve(baseCwd, targetPath.trim());
    } else {
      const slug = sanitizeFilename(sessionTitle, `note-${formatDateTag()}`);
      const notesDir = path.join(baseCwd, 'notes');
      let candidate = path.join(notesDir, `${slug}.md`);
      if (mode !== 'append') {
        let idx = 1;
        while (idx < 200) {
          const st = await ctx.fs.stat(await ctx.fs.resolve(candidate, { cwd: baseCwd }));
          if (!st) break;
          idx += 1;
          candidate = path.join(notesDir, `${slug}-${idx}.md`);
        }
      }
      resolvedTargetPath = candidate;
    }

    const noteSlug = sanitizeFilename(path.basename(resolvedTargetPath, path.extname(resolvedTargetPath)), 'note');
    const promptPrefix = String(locale).toLowerCase().startsWith('en') ? '**Prompt**: ' : '**提问**：';
    const threshold = typeof externalThresholdChars === 'number' && externalThresholdChars >= 0
      ? externalThresholdChars
      : DEFAULT_EXTERNAL_THRESHOLD;

    const segments = [];
    const externalFiles = [];
    let exportedTools = 0;

    for (const t of turns) {
      if (!hasExplicitSelection && !exportAll && t.turn !== matchedTurn) continue;

      const chosen = t.items.filter((item) => {
        if (selectedSet) return selectedSet.has(item.id);
        if (exportAll) return true;
        return item.kind !== 'user';
      });
      if (chosen.length === 0) continue;

      const hasMultiTurns = hasExplicitSelection
        ? turns.filter((x) => x.items.some((i) => selectedSet.has(i.id))).length > 1
        : exportAll;

      for (const item of chosen) {
        if (item.kind === 'user') {
          const headingLine = item.text.split('\n')[0].slice(0, 80);
          if (hasMultiTurns) {
            segments.push(`## ${headingLine}\n\n> ${promptPrefix}${item.text.replace(/\n/g, '\n> ')}`);
          } else {
            segments.push(`> ${promptPrefix}${item.text.replace(/\n/g, '\n> ')}`);
          }
        } else if (item.kind === 'assistant-text') {
          segments.push(item.text);
        } else if (item.kind === 'tool-card') {
          exportedTools += 1;
          const prettyJson = JSON.stringify(item.payloadObj, null, 2);
          const blockTitle = typeof item.payloadObj.title === 'string' ? item.payloadObj.title.trim() : '';
          const titleAttr = blockTitle ? ` title="${escapeAttr(blockTitle)}"` : '';
          if (prettyJson.length > threshold) {
            const asset = await writeExternalToolAsset({
              sessionId: writeSessionId,
              baseFile: resolvedTargetPath,
              toolName: item.toolName,
              titleHint: blockTitle,
              baseSlug: `${noteSlug}-${exportedTools}-${sanitizeFilename(blockTitle || item.toolName, item.toolName)}`,
              content: `${prettyJson}\n`,
              callerSession,
            });
            externalFiles.push(asset.relSrc);
            segments.push(`\`\`\`dsh-tool:${item.toolName} src="${asset.relSrc}"${titleAttr}\n\`\`\``);
          } else {
            segments.push(`\`\`\`dsh-tool:${item.toolName}${titleAttr}\n${prettyJson}\n\`\`\``);
          }
        }
      }
    }

    if (segments.length === 0) {
      const err = new Error('No exportable content selected');
      err.status = 400;
      throw err;
    }

    const body = `${segments.join('\n\n')}\n`;
    let written;
    if (mode === 'append') {
      let existingContent = '';
      let expectedVersion;
      try {
        const existing = await readFullFile(resolvedTargetPath, writeSessionId);
        existingContent = existing.content;
        expectedVersion = existing.version;
      } catch {
        // file does not exist yet
      }
      const sep = !existingContent
        ? ''
        : existingContent.endsWith('\n\n')
          ? ''
          : existingContent.endsWith('\n')
            ? '\n'
            : '\n\n';
      const nextContent = existingContent
        ? `${existingContent}${sep}---\n\n${body}`
        : `---\ntitle: "${escapeAttr(sessionTitle)}"\nsource_session: "${sessionId}"\nexported_at: "${new Date().toISOString()}"\n---\n\n# ${sessionTitle}\n\n${body}`;
      written = await writeFullFile(resolvedTargetPath, nextContent, {
        sessionId: writeSessionId,
        expectedVersion,
        callerSession,
      });
    } else {
      const frontmatter = [
        '---',
        `title: "${escapeAttr(sessionTitle)}"`,
        `source_session: "${sessionId}"`,
        `exported_at: "${new Date().toISOString()}"`,
        '---',
        '',
        `# ${sessionTitle}`,
        '',
        '',
      ].join('\n');
      written = await writeFullFile(resolvedTargetPath, `${frontmatter}${body}`, {
        sessionId: writeSessionId,
        force: true,
        callerSession,
      });
    }

    const relPath = toWorkspaceRelPath(baseCwd, written.path);

    return {
      ok: true,
      path: written.path,
      relPath,
      version: written.version,
      title: sessionTitle,
      exportedTools,
      externalFiles,
    };
  }

  // 1. Register HTTP API on ctx.webServer
  ctx.effect(() => {
    const disposeRoute = ctx.webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      async handler(req, res) {
        const rejection = ctx.connection.requestRejection({ headers: req.headers });
        if (rejection !== undefined) {
          sendJson(res, rejection, { error: 'Unauthorized' });
          return;
        }

        const url = new URL(req.url || '/', 'http://127.0.0.1');
        const subPath = url.pathname.slice(ROUTE_PREFIX.length) || '/';
        const method = (req.method || 'GET').toUpperCase();

        try {
          if (subPath === '/file' && method === 'GET') {
            const filePath = url.searchParams.get('path');
            const sessionId = url.searchParams.get('sessionId') || undefined;
            if (!filePath) {
              sendJson(res, 400, { error: 'Missing path query parameter' });
              return;
            }
            const result = await readFullFile(filePath, sessionId);
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/file' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.path || typeof body.path !== 'string') {
              sendJson(res, 400, { error: 'Missing path' });
              return;
            }
            const result = await writeFullFile(body.path, body.content ?? '', {
              sessionId: body.sessionId,
              expectedVersion: body.expectedVersion,
              createIfAbsent: Boolean(body.createIfAbsent),
              force: Boolean(body.force),
            });
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/asset' && method === 'GET') {
            const src = url.searchParams.get('src');
            const baseFile = url.searchParams.get('baseFile') || undefined;
            const sessionId = url.searchParams.get('sessionId') || undefined;
            const result = await readAssetFile({ sessionId, baseFile, src });
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/asset' && method === 'POST') {
            const body = await readJsonBody(req);
            if (!body.content || typeof body.content !== 'string') {
              sendJson(res, 400, { error: 'Missing content' });
              return;
            }
            const result = await writeExternalToolAsset({
              sessionId: body.sessionId,
              baseFile: body.baseFile,
              toolName: body.toolName || 'tool',
              titleHint: body.titleHint,
              baseSlug: body.baseSlug,
              content: body.content,
            });
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/turns' && method === 'GET') {
            const sessionId = url.searchParams.get('sessionId');
            const messageId = url.searchParams.get('messageId') || undefined;
            const toolsParam = url.searchParams.get('tools') || '';
            const allowedTools = toolsParam
              ? toolsParam.split(',').map((s) => s.trim()).filter(Boolean)
              : undefined;
            const result = await listSessionTurns(sessionId, messageId, allowedTools);
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/export-turn' && method === 'POST') {
            const body = await readJsonBody(req);
            const result = await exportTurnToNote(body);
            sendJson(res, 200, result);
            return;
          }

          if (subPath === '/settings' && method === 'GET') {
            const canPersist = Boolean(ctx.fiber?.entry !== undefined && ctx.get('configEditor'));
            sendJson(res, 200, {
              ok: true,
              settings: readCurrentSettings(),
              defaults: DEFAULT_STUDIO_SETTINGS,
              canPersist,
            });
            return;
          }

          if (subPath === '/settings' && method === 'POST') {
            const body = await readJsonBody(req);
            const patch = isObj(body.settings) ? body.settings : body;
            const result = await saveSettings(patch);
            sendJson(res, 200, result);
            return;
          }

          sendJson(res, 404, { error: `Unknown endpoint: ${method} ${subPath}` });
        } catch (err) {
          const status = typeof err?.status === 'number' ? err.status : 500;
          sendJson(res, status, {
            error: err?.message || 'Internal error',
            code: err?.code,
            ...(isObj(err?.details) ? err.details : {}),
          });
        }
      },
    });
    return () => {
      disposeRoute();
    };
  }, 'dsh-markdown-studio: http routes');

  // 2. Expose the shared turn-export operation to agents as well (one operation, two callers).
  ctx.inject(['tools'], (scope) => {
    ctx.effect(() => {
      return scope.tools.register({
        name: 'md_studio_export_note',
        description:
          'Export an AI conversation turn (or full session) into a Markdown note that preserves interleaved prose, LaTeX, and plugin tool views via generic ```dsh-tool:<name> blocks. Large JSON payloads are automatically externalized to ./assets/dsh-tools/*.json and referenced with src="...".',
        parameters: {
          type: 'object',
          properties: {
            sessionId: {
              type: 'string',
              description: 'Source session ID to export from. Defaults to the current session.',
            },
            turn: {
              type: 'number',
              description: 'Specific 1-based turn number to export; omit to export the latest turn or set exportAll: true.',
            },
            exportAll: {
              type: 'boolean',
              description: 'When true, export all turns in the session in chronological order.',
            },
            targetPath: {
              type: 'string',
              description: 'Destination .md file path (relative to current workspace or absolute). Defaults to notes/<title>.md.',
            },
            title: {
              type: 'string',
              description: 'Optional note title for frontmatter and H1 heading.',
            },
            mode: {
              type: 'string',
              enum: ['create', 'append'],
              description: 'Create/overwrite a note (default) or append to an existing note.',
            },
            externalThresholdChars: {
              type: 'number',
              description: 'JSON payloads longer than this character count are saved as external ./assets/dsh-tools/*.json files (default 1500).',
            },
          },
          additionalProperties: false,
        },
        output: {
          schema: {
            type: 'object',
            properties: {
              ok: { type: 'boolean' },
              path: { type: 'string' },
              relPath: { type: 'string' },
              title: { type: 'string' },
              exportedTools: { type: 'number' },
              externalFiles: { type: 'array', items: { type: 'string' } },
            },
          },
          render(_args, value) {
            const toolsNote = value?.exportedTools
              ? ` (${value.exportedTools} plugin tool block(s), ${value.externalFiles?.length || 0} externalized JSON asset(s))`
              : '';
            return [{ type: 'text', text: `Exported Markdown note to ${value?.path || value?.relPath}${toolsNote}.` }];
          },
        },
        isConcurrencySafe: () => false,
        async execute(args, exec) {
          const callerSessionId = exec?.agent?.id;
          const sessions = ctx.get('sessions');
          const callerSession = callerSessionId && sessions?.get ? sessions.get(callerSessionId) : undefined;
          const srcSessionId = args?.sessionId || callerSessionId;
          return exportTurnToNote({
            sessionId: srcSessionId,
            outputSessionId: callerSessionId,
            callerSession,
            turn: args?.turn,
            exportAll: Boolean(args?.exportAll),
            targetPath: args?.targetPath,
            title: args?.title,
            mode: args?.mode || 'create',
            externalThresholdChars: args?.externalThresholdChars,
          });
        },
      });
    }, 'dsh-markdown-studio: export tool');
  });
}
