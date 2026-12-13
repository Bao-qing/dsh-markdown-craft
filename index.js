import { mkdir } from 'node:fs/promises';
import path from 'node:path';

export const name = 'dsh-markdown-craft';
export const inject = ['webServer', 'fs'];

const ROUTE_PREFIX = '/api/dsh-md-craft';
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

// Built-in workspace/control tools that are not visual content cards when exporting notes
const NON_CONTENT_BUILTIN_TOOLS = new Set([
  'read', 'write', 'edit', 'apply_patch', 'str_replace_editor', 'glob', 'grep', 'read_image',
  'bash', 'pwsh', 'gitbash_native', 'gitbash_to_native_path', 'working_directory',
  'web_search', 'web_fetch', 'skill', 'todo_write', 'present',
  'office_render', 'office_convert', 'office_recalculate',
  'subagent', 'subagent_fork', 'send_message', 'wait_agent', 'list_agents', 'list_subagent_models',
  'interrupt_agent', 'spawn_teammate',
  'team_task_create', 'team_task_get', 'team_task_update', 'team_task_list',
  'job_list', 'job_output', 'job_kill', 'workflow', 'ralph',
  'terminal_open', 'terminal_read', 'terminal_list', 'terminal_signal', 'terminal_close',
  'session_event_read', 'session_event_search', 'session_event_trace', 'session_search', 'session_trace',
  'lsp', 'cordis_define', 'cordis_inspect_list', 'cordis_inspect_query', 'cordis_inspect_self',
  'memory_list', 'memory_read', 'memory_search', 'memory_write', 'memory_delete', 'memory_prune', 'memory_delete_all',
  'schedule_list', 'schedule_view', 'schedule_create', 'schedule_edit', 'schedule_delete', 'schedule_update',
  'create_goal', 'get_goal', 'update_goal', 'ask_user_question',
  'plugin_manager', 'plugin_market', 'propose_action_card', 'session_title_tools',
  'list_mcp_resources', 'list_mcp_resource_templates', 'read_mcp_resource',
  'load_workspace_dependencies', 'import_chat', 'codex_subscription_preferences', 'rich_ui_validate',
  'md_craft_export_note', 'md_studio_export_note',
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

function isSameDirectory(dirA, dirB) {
  const a = path.resolve(dirA);
  const b = path.resolve(dirB);
  return process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
}

function rebaseSingleDestination(rawDest, sourceDir, targetDir, options = {}) {
  const dest = String(rawDest || '');
  if (!dest) return null;
  // Leave anchors, query-only refs, protocol-relative URLs, URI schemes, and absolute paths untouched
  if (dest.startsWith('#') || dest.startsWith('?') || dest.startsWith('//')) return null;
  const isWinDrive = /^[A-Za-z]:[/\\]/.test(dest);
  if (isWinDrive || dest.startsWith('/') || dest.startsWith('\\')) return null;
  if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(dest)) return null;

  const suffixIdx = dest.search(/[?#]/);
  const rawPath = suffixIdx === -1 ? dest : dest.slice(0, suffixIdx);
  const suffix = suffixIdx === -1 ? '' : dest.slice(suffixIdx);
  if (!rawPath) return null;

  let decodedPath = rawPath;
  let wasPercentEncoded = false;
  if (rawPath.includes('%')) {
    try {
      const dec = decodeURIComponent(rawPath);
      if (dec !== rawPath) {
        decodedPath = dec;
        wasPercentEncoded = true;
      }
    } catch {
      decodedPath = rawPath;
    }
  }

  const absTarget = path.resolve(sourceDir, decodedPath);
  let rel = path.relative(targetDir, absTarget).replace(/\\/g, '/');
  if (!rel) rel = '.';

  if (options.forHtmlAttr) {
    const outPath = wasPercentEncoded ? rel.replace(/ /g, '%20') : rel;
    const combined = `${outPath}${suffix}`;
    return combined === dest ? null : combined;
  }

  const needsAngles = Boolean(options.hadAngleBrackets) || /[\s()<>]/.test(rel);
  if (needsAngles && !/[\r\n>]/.test(rel)) {
    const wrapped = `<${rel}${suffix}>`;
    const orig = options.hadAngleBrackets ? `<${dest}>` : dest;
    return wrapped === orig ? null : wrapped;
  }
  const safePath = wasPercentEncoded || /\s/.test(rel) ? rel.replace(/ /g, '%20') : rel;
  const combined = `${safePath}${suffix}`;
  return combined === dest ? null : combined;
}

function rebaseHtmlMediaTag(tagText, sourceDir, targetDir) {
  return tagText.replace(
    /(\s(?:src|href|poster)\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi,
    (full, prefix, dq, sq) => {
      const quote = dq !== undefined ? '"' : "'";
      const val = dq !== undefined ? dq : sq;
      const rebased = rebaseSingleDestination(val.trim(), sourceDir, targetDir, { forHtmlAttr: true });
      if (rebased === null) return full;
      return `${prefix}${quote}${rebased}${quote}`;
    },
  );
}

function parseOptionalLinkTitle(line, startIdx) {
  let p = startIdx;
  const len = line.length;
  while (p < len && (line[p] === ' ' || line[p] === '\t')) p += 1;
  if (p < len && line[p] === ')') return p;
  if (p >= len) return -1;
  const q = line[p];
  const closeChar = q === '"' ? '"' : q === "'" ? "'" : q === '(' ? ')' : null;
  if (!closeChar) return -1;
  p += 1;
  while (p < len) {
    if (line[p] === '\\' && p + 1 < len) {
      p += 2;
      continue;
    }
    if (line[p] === closeChar) {
      p += 1;
      while (p < len && (line[p] === ' ' || line[p] === '\t')) p += 1;
      return p < len && line[p] === ')' ? p : -1;
    }
    p += 1;
  }
  return -1;
}

function rebaseLineRelativePaths(line, sourceDir, targetDir) {
  if (!line || (!line.includes('](') && !line.includes('<') && !/^\s*\[/.test(line))) {
    return line;
  }

  // Reference-style link/image definition: [id]: <dest> "title" or [id]: dest
  const refDefMatch = line.match(/^( {0,3}\[[^\]\n]+\]:[ \t]*)(<([^>\n]*)>|([^\s]+))(.*)$/);
  if (refDefMatch) {
    const [, lead, fullDest, angled, bare, rest] = refDefMatch;
    const hadAngleBrackets = angled !== undefined;
    const rawDest = hadAngleBrackets ? angled : bare;
    const rebased = rebaseSingleDestination(rawDest, sourceDir, targetDir, { hadAngleBrackets });
    if (rebased !== null) {
      return `${lead}${rebased}${rest}`;
    }
    return line;
  }

  let out = '';
  let i = 0;
  const len = line.length;

  while (i < len) {
    const ch = line[i];

    // Escaped character
    if (ch === '\\' && i + 1 < len) {
      out += line.slice(i, i + 2);
      i += 2;
      continue;
    }

    // Inline code span (`...`, ``...``, etc.)
    if (ch === '`') {
      let tickEnd = i;
      while (tickEnd < len && line[tickEnd] === '`') tickEnd += 1;
      const tickLen = tickEnd - i;
      const delim = line.slice(i, tickEnd);
      let search = tickEnd;
      let matchIdx = -1;
      while (search < len) {
        const cand = line.indexOf(delim, search);
        if (cand === -1) break;
        const prevIsTick = cand > 0 && line[cand - 1] === '`';
        const nextIsTick = cand + tickLen < len && line[cand + tickLen] === '`';
        if (!prevIsTick && !nextIsTick) {
          matchIdx = cand;
          break;
        }
        search = cand + 1;
      }
      if (matchIdx !== -1) {
        out += line.slice(i, matchIdx + tickLen);
        i = matchIdx + tickLen;
      } else {
        out += delim;
        i = tickEnd;
      }
      continue;
    }

    // Single-line display math $$...$$ or Pandoc-style inline math $...$
    if (ch === '$') {
      if (line[i + 1] === '$') {
        const closeIdx = line.indexOf('$$', i + 2);
        if (closeIdx !== -1) {
          out += line.slice(i, closeIdx + 2);
          i = closeIdx + 2;
          continue;
        }
      } else if (i + 1 < len && !/\s/.test(line[i + 1])) {
        let j = i + 1;
        let closed = -1;
        while (j < len) {
          if (line[j] === '\\' && j + 1 < len) {
            j += 2;
            continue;
          }
          if (line[j] === '$' && line[j - 1] !== ' ' && line[j - 1] !== '\t' && !/\d/.test(line[j + 1] || '')) {
            closed = j;
            break;
          }
          j += 1;
        }
        if (closed !== -1) {
          out += line.slice(i, closed + 1);
          i = closed + 1;
          continue;
        }
      }
      out += ch;
      i += 1;
      continue;
    }

    // Inline Markdown link/image destination: ](...)
    if (ch === ']' && line[i + 1] === '(') {
      let p = i + 2;
      const wsStart = p;
      while (p < len && (line[p] === ' ' || line[p] === '\t')) p += 1;
      const wsLead = line.slice(wsStart, p);

      let hadAngleBrackets = false;
      let rawDest = '';
      let destValid = false;

      if (p < len && line[p] === '<') {
        hadAngleBrackets = true;
        let q = p + 1;
        while (q < len) {
          if (line[q] === '\\' && q + 1 < len) {
            q += 2;
            continue;
          }
          if (line[q] === '>') {
            rawDest = line.slice(p + 1, q);
            p = q + 1;
            destValid = true;
            break;
          }
          q += 1;
        }
      } else {
        const destStart = p;
        let parenDepth = 0;
        while (p < len) {
          const c = line[p];
          if (c === '\\' && p + 1 < len) {
            p += 2;
            continue;
          }
          if (c === ' ' || c === '\t') break;
          if (c === '(') {
            parenDepth += 1;
            p += 1;
            continue;
          }
          if (c === ')') {
            if (parenDepth === 0) break;
            parenDepth -= 1;
            p += 1;
            continue;
          }
          p += 1;
        }
        if (p > destStart) {
          rawDest = line.slice(destStart, p);
          destValid = true;
        }
      }

      if (destValid) {
        const closeParen = parseOptionalLinkTitle(line, p);
        if (closeParen !== -1) {
          const afterDest = line.slice(p, closeParen + 1);
          const rebased = rebaseSingleDestination(rawDest, sourceDir, targetDir, { hadAngleBrackets });
          if (rebased !== null) {
            out += `](${wsLead}${rebased}${afterDest}`;
            i = closeParen + 1;
            continue;
          }
          out += line.slice(i, closeParen + 1);
          i = closeParen + 1;
          continue;
        }
      }

      out += '](';
      i += 2;
      continue;
    }

    // Inline HTML media/link tag: <img ...>, <a ...>, <source ...>, <video ...>, <audio ...>
    if (ch === '<') {
      const rest = line.slice(i);
      const htmlTag = rest.match(/^<(?:img|a|source|video|audio)(?=[\s/])[^>]*>/i);
      if (htmlTag) {
        out += rebaseHtmlMediaTag(htmlTag[0], sourceDir, targetDir);
        i += htmlTag[0].length;
        continue;
      }
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Rebase relative local file/image destinations in exported Markdown from the
 * source session working directory (`sourceDir`) to the destination note's
 * directory (`targetDir`), leaving code fences, inline code, LaTeX math,
 * external URLs, anchors, and absolute paths untouched.
 */
export function rebaseMarkdownRelativePaths(markdown, sourceDir, targetDir) {
  if (!markdown || !sourceDir || !targetDir) return markdown;
  if (isSameDirectory(sourceDir, targetDir)) return markdown;

  const lines = String(markdown).split('\n');
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  let inDisplayMath = false;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      if (!inFence && !inDisplayMath) {
        inFence = true;
        fenceChar = fenceMatch[1][0];
        fenceLen = fenceMatch[1].length;
      } else if (inFence && fenceMatch[1][0] === fenceChar && fenceMatch[1].length >= fenceLen && fenceMatch[2].trim() === '') {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;

    const trimmed = line.trim();
    if (!inDisplayMath && /^ {0,3}\$\$[ \t]*$/.test(line)) {
      inDisplayMath = true;
      continue;
    }
    if (!inDisplayMath && /^ {0,3}\$\$/.test(line)) {
      const firstOpen = line.indexOf('$$');
      if (line.indexOf('$$', firstOpen + 2) === -1) {
        inDisplayMath = true;
        continue;
      }
    }
    if (inDisplayMath) {
      if (trimmed.endsWith('$$')) inDisplayMath = false;
      continue;
    }

    lines[idx] = rebaseLineRelativePaths(line, sourceDir, targetDir);
  }

  return lines.join('\n');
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
      if (NON_CONTENT_BUILTIN_TOOLS.has(toolName) || toolName.startsWith('mcp__')) {
        return false;
      }
      if (allowedToolsSet && allowedToolsSet.size > 0) {
        return allowedToolsSet.has(toolName);
      }
      return true;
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
    const sourceCwd = loaded.cwd || resolveSessionCwd(sessionId);
    const baseCwd = outputSessionId ? resolveSessionCwd(outputSessionId) : sourceCwd;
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

    const noteDir = path.dirname(resolvedTargetPath);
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
          const rebasedUser = rebaseMarkdownRelativePaths(item.text, sourceCwd, noteDir);
          const headingLine = item.text.split('\n')[0].slice(0, 80);
          if (hasMultiTurns) {
            segments.push(`## ${headingLine}\n\n> ${promptPrefix}${rebasedUser.replace(/\n/g, '\n> ')}`);
          } else {
            segments.push(`> ${promptPrefix}${rebasedUser.replace(/\n/g, '\n> ')}`);
          }
        } else if (item.kind === 'assistant-text') {
          segments.push(rebaseMarkdownRelativePaths(item.text, sourceCwd, noteDir));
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
      auth: 'required',
      async handler(req, res, peer) {
        try {
          let rejection;
          if (peer == null) {
            const connection = ctx.get('connection');
            // Legacy WebServer calls handlers without a Peer. Only legacy
            // Connection exposes requestRejection; admit also gives us the principal.
            if (typeof connection?.requestRejection === 'function' && typeof connection.admit === 'function') {
              ({ peer, rejection } = connection.admit({ headers: req.headers }));
            }
          }
          if (rejection === undefined && peer?.principal?.kind !== 'owner') {
            rejection = peer == null ? 401 : 403;
          }
          if (rejection !== undefined) {
            sendJson(res, rejection, { error: rejection === 403 ? 'Forbidden' : 'Unauthorized' });
            return;
          }

          const url = new URL(req.url || '/', 'http://127.0.0.1');
          const subPath = url.pathname.slice(ROUTE_PREFIX.length) || '/';
          const method = (req.method || 'GET').toUpperCase();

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
  }, 'dsh-markdown-craft: http routes');

  // 2. Expose the shared turn-export operation to agents as well (one operation, two callers).
  ctx.inject(['tools'], (scope) => {
    ctx.effect(() => {
      return scope.tools.register({
        name: 'md_craft_export_note',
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
    }, 'dsh-markdown-craft: export tool');
  });
}
