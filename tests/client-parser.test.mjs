import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientSource = readFileSync(path.resolve(__dirname, '../client.js'), 'utf8');

function loadPureClientHelpers() {
  const start = clientSource.indexOf('function parseSessionFileAddress(');
  const end = clientSource.indexOf('function createSimpleStore(');
  assert.ok(start > 0 && end > start, 'Expected pure helper section in client.js');
  const snippet = `
    const MODE_PREF_KEY = 'test-mode';
    const INTERACTIVE_PREF_KEY = 'test-interactive';
    const SYNC_SCROLL_PREF_KEY = 'test-sync';
    const readPref = (_k, fb) => fb;
    ${clientSource.slice(start, end)}
    return {
      parseSessionFileAddress,
      buildSessionFileAddress,
      resolveRelativePath,
      parseFenceAttrs,
      collectReferenceDefinitions,
      consumeHtmlCommentBlock,
      stripInlineHtmlComments,
      parseMarkdownBlocks,
      replaceBlockLines,
      toggleTaskCheckboxInBlock,
      insertBlockAt,
      deleteBlockAt,
      duplicateBlockAt,
      moveBlockOrder,
      resolveBlockSurfaceClick,
      convertBlockKind,
      parseGfmTable,
      serializeGfmTable,
      parseFrontmatterProps,
      serializeFrontmatterProps,
      formatMentionToken,
      findTargetBlockForLine,
      getLineCharRange,
      makeTabKey,
      resolveDocumentPath,
      countLinesFast,
      hasInlineRichMarkdown,
      extractSafeTextAlign,
      estimateBlockHeight,
      DEFAULT_STUDIO_SETTINGS,
      STUDIO_SETTING_PRESETS,
      normalizeStudioSettings,
      coalesceReadBlocks,
      assignStableBlockKeys,
      isCustomContentToolViewEntry,
      createSyntheticToolArgs,
      createTabStore,
    };
  `;
  return new Function(snippet)();
}

const helpers = loadPureClientHelpers();

describe('client.js URI & path helpers', () => {
  it('round-trips session file addresses with spaces and CJK characters', () => {
    const addr = helpers.buildSessionFileAddress('sess-1', 'notes/六自由度 笔记.md');
    const parsed = helpers.parseSessionFileAddress(addr);
    assert.deepEqual(parsed, {
      scope: 'session',
      sessionId: 'sess-1',
      path: 'notes/六自由度 笔记.md',
    });
  });

  it('resolves relative paths against Windows and POSIX document paths', () => {
    assert.equal(
      helpers.resolveRelativePath('D:/docs/notes/a.md', './assets/demo.json'),
      'D:/docs/notes/assets/demo.json',
    );
    assert.equal(
      helpers.resolveRelativePath('/home/user/notes/a.md', '../media/icon.png'),
      '/home/user/media/icon.png',
    );
    assert.equal(helpers.formatMentionToken('notes/with space.md'), '@"notes/with space.md"');
    assert.equal(helpers.formatMentionToken('notes/plain.md'), '@notes/plain.md');
  });
});

describe('client.js Markdown block parser', () => {
  it('parses frontmatter, headings, tables, math, GitHub HTML, chat fences, and generic dsh-tool blocks', () => {
    const doc = [
      '---',
      'title: "Demo Note"',
      'tags: [alpha, beta]',
      '---',
      '',
      '<p align="center">',
      '  <img src="build/icon.png" width="96" alt="Logo">',
      '</p>',
      '',
      '# Title',
      '',
      '| Col A | Col B |',
      '| :--- | ---: |',
      '| 1 | 2 |',
      '',
      '$$',
      'E = mc^2',
      '$$',
      '',
      '```diff',
      '- old',
      '+ new',
      '```',
      '',
      '```dsh-tool:custom_viz src="./assets/dsh-tools/viz.json" title="Viz"',
      '```',
      '',
      '<details>',
      '<summary>More</summary>',
      '',
      'Inside details',
      '',
      '</details>',
    ].join('\n');

    const blocks = helpers.parseMarkdownBlocks(doc, new Set(['diff', 'math']), true);
    assert.deepEqual(
      blocks.map((b) => (b.kind === 'prose' ? `prose:${b.subkind}` : b.kind)),
      [
        'prose:frontmatter',
        'prose:html',
        'prose:heading',
        'prose:table',
        'prose:math',
        'chat-fence',
        'dsh-tool',
        'prose:html',
      ],
    );
    assert.equal(blocks[6].toolName, 'custom_viz');
    assert.equal(blocks[6].src, './assets/dsh-tools/viz.json');
    assert.equal(blocks[6].title, 'Viz');
  });

  it('supports insert, delete, duplicate, move, convert, and task checkbox toggle', () => {
    const doc = '# Heading\n\n- [ ] Task one\n- [x] Task two\n\nParagraph';
    const blocks = helpers.parseMarkdownBlocks(doc, new Set(), true);
    assert.equal(blocks.length, 3);

    const toggled = helpers.toggleTaskCheckboxInBlock(blocks[1].raw, 0);
    assert.match(toggled, /- \[x\] Task one/);

    const inserted = helpers.insertBlockAt(doc, blocks, 1, '## Sub');
    assert.equal(helpers.parseMarkdownBlocks(inserted, new Set(), true)[1].raw, '## Sub');

    const moved = helpers.moveBlockOrder(blocks, 2, 0);
    assert.equal(helpers.parseMarkdownBlocks(moved, new Set(), true)[0].raw, 'Paragraph');

    const deleted = helpers.deleteBlockAt(doc, blocks, 1);
    assert.ok(!deleted.includes('Task one'));

    assert.equal(helpers.convertBlockKind('# Heading', 'h2'), '## Heading');
    assert.equal(helpers.convertBlockKind('- [ ] Task', 'quote'), '> Task');
    assert.equal(helpers.convertBlockKind('> Quoted', 'paragraph'), 'Quoted');
  });

  it('parses single-line, consecutive, and multi-line HTML comments without rendering them as paragraphs', () => {
    const doc = [
      '---',
      '',
      '<!-- Replace the placeholder paths below once screenshots / GIFs are added under docs/assets/ -->',
      '<!-- ![Overview](./docs/assets/overview.png) -->',
      '',
      '## Why `dsh-markdown-craft`?',
      '',
      '<!--',
      'multi-line comment',
      '',
      'with blank line inside',
      '-->',
      '',
      '<!-- lead note --> Visible **text**',
      '',
      '```html',
      '<!-- literal inside fence -->',
      '```',
    ].join('\n');

    const blocks = helpers.parseMarkdownBlocks(doc, new Set(), true);
    assert.deepEqual(
      blocks.map((b) => (b.kind === 'prose' ? `prose:${b.subkind}` : b.kind)),
      [
        'prose:hr',
        'prose:comment',
        'prose:heading',
        'prose:comment',
        'prose:paragraph',
        'prose:fence',
      ],
    );
    assert.equal(blocks[1].startLine, 2);
    assert.equal(blocks[1].endLine, 4);
    assert.equal(blocks[3].startLine, 7);
    assert.equal(blocks[3].endLine, 12);
    assert.equal(blocks[4].raw, '<!-- lead note --> Visible **text**');
    assert.equal(helpers.stripInlineHtmlComments(blocks[4].raw).trim(), 'Visible **text**');
    assert.match(blocks[5].raw, /<!-- literal inside fence -->/);
  });

  it('strips inline HTML comments while preserving inline code spans and escaped openings', () => {
    assert.equal(
      helpers.stripInlineHtmlComments('Hello <!-- hidden --> world'),
      'Hello  world',
    );
    assert.equal(
      helpers.stripInlineHtmlComments('Keep `<!-- in code -->` and `` `<!-- double -->` ``, drop <!-- gone -->!'),
      'Keep `<!-- in code -->` and `` `<!-- double -->` ``, drop !',
    );
    assert.equal(
      helpers.stripInlineHtmlComments(String.raw`Escaped \<!-- keep --> here`),
      String.raw`Escaped \<!-- keep --> here`,
    );
    assert.equal(
      helpers.consumeHtmlCommentBlock(['<!-- a --> <!-- b', 'still b -->', 'next'], 0),
      2,
    );
  });
});

describe('client.js GFM table & YAML frontmatter round-trips', () => {
  it('preserves escaped pipes, inline code pipes, and column alignments', () => {
    const raw = [
      '| Name | Code | Notes |',
      '| :--- | :---: | ---: |',
      String.raw`| Alpha | ` + '`a|b`' + String.raw` | left \| right |`,
      '| Beta | $x+y$ | ok |',
    ].join('\n');

    const parsed = helpers.parseGfmTable(raw);
    assert.ok(parsed);
    assert.deepEqual(parsed.alignments, ['left', 'center', 'right']);
    assert.equal(parsed.rows[0][1], '`a|b`');
    assert.equal(parsed.rows[0][2], 'left | right');

    const serialized = helpers.serializeGfmTable(parsed);
    assert.deepEqual(helpers.parseGfmTable(serialized), parsed);
  });

  it('parses and serializes scalar & list YAML frontmatter properties and flags nested YAML as complex', () => {
    const simple = '---\ntitle: "Hello: World"\ntags: [notes, markdown]\n---';
    const parsed = helpers.parseFrontmatterProps(simple);
    assert.equal(parsed.complex, false);
    assert.equal(parsed.props.length, 2);
    assert.deepEqual(parsed.props[1], { key: 'tags', kind: 'list', value: ['notes', 'markdown'] });
    assert.deepEqual(
      helpers.parseFrontmatterProps(helpers.serializeFrontmatterProps(parsed.props)),
      parsed,
    );

    const complex = '---\nmeta:\n  nested: true\n---';
    assert.equal(helpers.parseFrontmatterProps(complex).complex, true);
  });

  it('resolves exact and nearest block targets and character offsets for line navigation', () => {
    const ranges = [
      { startLine: 0, endLine: 3 },
      { startLine: 10, endLine: 18 },
      { startLine: 25, endLine: 28 },
    ];
    assert.deepEqual(helpers.findTargetBlockForLine(ranges, 14), {
      index: 1,
      exact: true,
      innerFrac: 0.5,
    });
    // Blank line or hidden HTML comment line between blocks -> falls back to nearest following block
    assert.deepEqual(helpers.findTargetBlockForLine(ranges, 20), {
      index: 2,
      exact: false,
      innerFrac: 0,
    });
    // Past EOF -> falls back to last block
    assert.deepEqual(helpers.findTargetBlockForLine(ranges, 99), {
      index: 2,
      exact: false,
      innerFrac: 0,
    });

    const sample = 'line0\r\nline1 hello\r\nline2';
    assert.deepEqual(helpers.getLineCharRange(sample, 0), { start: 0, end: 5 });
    assert.deepEqual(helpers.getLineCharRange(sample, 1), { start: 7, end: 18 });
    assert.deepEqual(helpers.getLineCharRange(sample, 2), { start: 20, end: 25 });
    assert.deepEqual(helpers.getLineCharRange(sample, 10), { start: 20, end: 25 });
  });
});

describe('client.js cross-session tab store isolation', () => {
  it('generates distinct tab keys across sessions for colliding tab.id values and matches toolbar/body keys', () => {
    const addrA = helpers.buildSessionFileAddress('sess-A', 'notes/old-1.md');
    const addrB = helpers.buildSessionFileAddress('sess-B', 'notes/new-note.md');
    const tabA = { id: 'tab-1', contentId: addrA };
    const tabB = { id: 'tab-1', contentId: addrB };

    const keyToolbarA = helpers.makeTabKey('sess-A', tabA);
    const keyBodyA = helpers.makeTabKey('sess-A', tabA, addrA);
    const keyToolbarB = helpers.makeTabKey('sess-B', tabB);
    const keyBodyB = helpers.makeTabKey('sess-B', tabB, addrB);

    assert.equal(keyToolbarA, keyBodyA);
    assert.equal(keyToolbarB, keyBodyB);
    assert.notEqual(keyBodyA, keyBodyB);
    // Falls back cleanly when sessionId prop is omitted
    assert.equal(helpers.makeTabKey(undefined, tabA), keyBodyA);
  });

  it('never leaks stale absolutePath when resourceAddress differs from loadedPath', () => {
    const addrOld = helpers.buildSessionFileAddress('sess-A', 'notes/old.md');
    const addrNew = helpers.buildSessionFileAddress('sess-B', 'notes/new.md');
    const staleState = { loadedPath: addrOld, absolutePath: '/ws-a/notes/old.md' };

    assert.equal(helpers.resolveDocumentPath(staleState, addrNew, 'notes/new.md'), 'notes/new.md');
    assert.equal(helpers.resolveDocumentPath(staleState, addrOld, 'notes/old.md'), '/ws-a/notes/old.md');
  });

  it('isolates tab state, lifetime abort cleanup, and lastActiveNotePath per session', () => {
    const store = helpers.createTabStore();
    const acA1 = new AbortController();
    const acB1 = new AbortController();

    const addrA1 = helpers.buildSessionFileAddress('sess-A', 'notes/old-1.md');
    const addrB1 = helpers.buildSessionFileAddress('sess-B', 'notes/new-1.md');
    const keyA1 = helpers.makeTabKey('sess-A', { id: 'tab-1', contentId: addrA1 }, addrA1);
    const keyB1 = helpers.makeTabKey('sess-B', { id: 'tab-1', contentId: addrB1 }, addrB1);

    store.bindLifetime(keyA1, acA1.signal);
    store.update(keyA1, {
      loading: false,
      loadedPath: addrA1,
      absolutePath: '/ws-a/notes/old-1.md',
      text: 'old note 1',
      draft: 'old note 1 edited',
    });

    // Switching to Session B and opening a new note that also gets tab.id === "tab-1"
    store.bindLifetime(keyB1, acB1.signal);
    const freshB1 = store.get(keyB1);
    assert.equal(freshB1.loading, true);
    assert.equal(freshB1.loadedPath, null);
    assert.equal(freshB1.absolutePath, null);
    assert.equal(freshB1.draft, '');

    // Session B has no lastActiveNotePath yet and must not inherit Session A's note
    assert.equal(store.getLastActiveNotePath('sess-A'), '/ws-a/notes/old-1.md');
    assert.equal(store.getLastActiveNotePath('sess-B'), null);

    store.update(keyB1, {
      loading: false,
      loadedPath: addrB1,
      absolutePath: '/ws-b/notes/new-1.md',
      text: 'new note 1',
      draft: 'new note 1',
    });
    assert.equal(store.getLastActiveNotePath('sess-B'), '/ws-b/notes/new-1.md');

    // Closing Session B's tab-1 must clean up only Session B's entry and preserve Session A's draft
    acB1.abort();
    assert.equal(store.get(keyA1).draft, 'old note 1 edited');
    assert.equal(store.get(keyB1).loadedPath, null);

    store.dispose();
  });
});

describe('client.js large-document performance helpers', () => {
  it('coalesces contiguous Read prose blocks while keeping frontmatter, HTML, fences, and tool blocks isolated', () => {
    const doc = [
      '---',
      'title: Test',
      '---',
      '',
      '# H1',
      '',
      'Para 1',
      '',
      '$$',
      'a = b',
      '$$',
      '',
      '<!-- hidden comment -->',
      '',
      'Para 2',
      '',
      '<div align="center"><img src="a.png" width="40%" /></div>',
      '',
      '```rich-ui',
      '{"version":1,"nodes":[]}',
      '```',
      '',
      'Para 3',
      '',
      'Para 4',
    ].join('\n');

    const blocks = helpers.parseMarkdownBlocks(doc, new Set(), true);
    const readInteractive = helpers.coalesceReadBlocks(blocks, true);

    assert.deepEqual(
      readInteractive.map((b) => (b.kind === 'prose' ? `prose:${b.subkind}` : b.kind)),
      [
        'prose:frontmatter',
        'prose:prose-group',
        'prose:html',
        'prose:fence',
        'prose:prose-group',
      ],
    );
    // Exact line spans are preserved across merged prose groups (skipping hidden HTML comment)
    assert.equal(readInteractive[1].startLine, 4);
    assert.equal(readInteractive[1].endLine, 15);
    assert.ok(readInteractive[1].raw.includes('# H1'));
    assert.ok(readInteractive[1].raw.includes('Para 2'));
    assert.ok(!readInteractive[1].raw.includes('hidden comment'));
    assert.ok(helpers.estimateBlockHeight(readInteractive[1]) > 100);

    // When interactive is false, ordinary code fences may coalesce with surrounding prose
    const readStatic = helpers.coalesceReadBlocks(blocks, false);
    assert.equal(readStatic.length, 4);
  });

  it('caps coalesced Read prose groups on huge documents so lazy viewport mounting stays granular', () => {
    const parts = [];
    for (let i = 0; i < 60; i += 1) {
      parts.push(`Paragraph ${i} with formula $x_${i} = ${i}$.`);
    }
    const blocks = helpers.parseMarkdownBlocks(parts.join('\n\n'), new Set(), true);
    assert.equal(blocks.length, 60);
    const coalesced = helpers.coalesceReadBlocks(blocks, true);
    assert.ok(coalesced.length >= 5 && coalesced.length <= 10, `expected 5..10 groups, got ${coalesced.length}`);
  });

  it('assigns unique content-stable keys that survive top insertions without shifting trailing blocks', () => {
    const before = helpers.parseMarkdownBlocks('## mm\n\nAlpha\n\n## mm\n\nBeta', new Set(), true);
    const after = helpers.parseMarkdownBlocks('Inserted top\n\n## mm\n\nAlpha\n\n## mm\n\nBeta', new Set(), true);

    const keysBefore = helpers.assignStableBlockKeys(before, true);
    const keysAfter = helpers.assignStableBlockKeys(after, true);

    assert.equal(new Set(keysBefore).size, keysBefore.length);
    assert.equal(new Set(keysAfter).size, keysAfter.length);
    // Every original block keeps its exact key after an insertion at index 0
    assert.deepEqual(keysAfter.slice(1), keysBefore);
  });

  it('counts lines accurately without splitting and guards data-chat-flow-kind to fence blocks', () => {
    assert.equal(helpers.countLinesFast(''), 0);
    assert.equal(helpers.countLinesFast('single'), 1);
    assert.equal(helpers.countLinesFast('a\nb\nc'), 3);
    assert.match(clientSource, /const attachChatFlowMarker = Boolean\(interactive && subkind === 'fence'\);/);
  });

  it('normalizes and clamps plugin performance settings and honors readGroupMaxBlocks', () => {
    const normalized = helpers.normalizeStudioSettings({
      overscanBlocks: 999,
      initialLiveBlocks: 1,
      initialReadGroups: 'not-a-number',
      overscanPx: 50000,
      keepMounted: true,
      virtualizeEnabled: false,
      readGroupMaxBlocks: 4,
      splitDebounceMs: 50,
    });
    assert.equal(normalized.overscanBlocks, 80);
    assert.equal(normalized.initialLiveBlocks, 8);
    assert.equal(normalized.initialReadGroups, helpers.DEFAULT_STUDIO_SETTINGS.initialReadGroups);
    assert.equal(normalized.overscanPx, 4000);
    assert.equal(normalized.keepMounted, true);
    assert.equal(normalized.virtualizeEnabled, false);
    assert.equal(normalized.readGroupMaxBlocks, 4);
    assert.equal(normalized.splitDebounceMs, 100);

    // Preset sanity & Read coalescing maxBlocks option
    assert.equal(helpers.STUDIO_SETTING_PRESETS.smooth.keepMounted, true);
    assert.ok(helpers.STUDIO_SETTING_PRESETS.smooth.overscanBlocks > helpers.STUDIO_SETTING_PRESETS.balanced.overscanBlocks);

    const blocks = helpers.parseMarkdownBlocks(
      Array.from({ length: 12 }, (_, i) => `P${i}`).join('\n\n'),
      new Set(),
      true,
    );
    const groupedBy4 = helpers.coalesceReadBlocks(blocks, true, { maxBlocks: 4 });
    assert.equal(groupedBy4.length, 3);
    assert.match(clientSource, /plugins\.bundle\.config/);
  });

  it('detects inline math/Markdown and safe text-align inside SafeHtmlBlock cells', () => {
    assert.equal(helpers.hasInlineRichMarkdown('$ r(1,1) $'), true);
    assert.equal(helpers.hasInlineRichMarkdown('8 $ \\downarrow $'), true);
    assert.equal(helpers.hasInlineRichMarkdown('**重点** 与 `code`'), true);
    assert.equal(helpers.hasInlineRichMarkdown('[link](https://example.com)'), true);
    assert.equal(helpers.hasInlineRichMarkdown('[link](https://example.com)', { inLink: true }), false);
    assert.equal(helpers.hasInlineRichMarkdown('状态\\动作'), false);
    assert.equal(helpers.hasInlineRichMarkdown('-1.9'), false);
    assert.equal(helpers.hasInlineRichMarkdown('price $5'), false);

    assert.equal(helpers.extractSafeTextAlign('center', ''), 'center');
    assert.equal(helpers.extractSafeTextAlign('', 'text-align: center; word-wrap: break-word;'), 'center');
    assert.equal(helpers.extractSafeTextAlign('', 'color: red; text-align: RIGHT'), 'right');
    assert.equal(helpers.extractSafeTextAlign('', 'text-align: expression(alert(1))'), undefined);
  });

  it('filters built-in conversation/housekeeping toolviews and builds sealed ToolArgs adapters', () => {
    const comp = () => null;
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, locale: 'conversation', registrant: 'search-toolview', options: { key: 'glob' } }), false);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, locale: 'conversation', registrant: 'read-image-toolview', options: { key: 'read_image' } }), false);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, registrant: '@deepseek-ai/dsh-client-ui-skill', options: { key: 'skill' } }), false);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, registrant: 'custom-plugin', options: { key: 'glob' } }), false);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, registrant: 'custom-plugin', options: { key: 'mcp__matlab__run' } }), false);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, registrant: 'dsh-intelligent-ui', options: { key: 'ui_render' } }), true);
    assert.equal(helpers.isCustomContentToolViewEntry({ component: comp, registrant: 'dsh-intelligent-ui', options: { key: 'ui_render_widget' } }), true);

    const args = helpers.createSyntheticToolArgs({ pattern: 'dqn_*', count: 3, nested: { ok: true } });
    assert.equal(args.closed(), true);
    assert.deepEqual(args.keys(), ['pattern', 'count', 'nested']);
    assert.equal(args.has('pattern'), true);
    assert.equal(args.complete('pattern'), true);
    assert.equal(args.has('missing'), false);
    assert.equal(args.complete('missing'), false);
    assert.equal(args.text('pattern'), 'dqn_*');
    assert.equal(args.text('count'), undefined);
    assert.equal(args.textPrefix('pattern', 3), 'dqn');
    assert.equal(args.stringLength('pattern'), 5);
    assert.equal(args.stringExceeds('pattern', 4), true);
    assert.equal(args.stringExceeds('pattern', 5), false);
    assert.equal(args.value('count'), 3);
    assert.deepEqual(args.value('nested'), { ok: true });
    assert.equal(args.value('pattern'), undefined);
  });

  it('guards content-visibility: auto to read-only blocks and preserves BlockActionMenu trigger toggle', () => {
    assert.match(clientSource, /const cvAttr = !editable && blk\.kind === 'prose' \? 'auto' : undefined;/);
    assert.doesNotMatch(clientSource, /const cvAttr = !isMenuOpen/);
    assert.match(clientSource, /\.dms-block-gutter\[data-open="true"\] \.dms-gutter-btn\[data-drag="true"\]/);
    assert.match(clientSource, /el\.matches\?\.\(':hover'\)/);
  });

  it('supports wheel-scrollable pointer drag and menu click-to-place moveBlock right below editAsSource', () => {
    assert.match(clientSource, /t\('editAsSource'\)\),\s*\n\s*onMoveBlock && h\('button',[\s\S]+?t\('moveBlock'\)\)/);
    assert.doesNotMatch(clientSource, /'data-drag': 'true',\s*\n\s*draggable: true/);
    assert.match(clientSource, /window\.addEventListener\('wheel', onWheel, \{ passive: false, capture: true \}\)/);
    assert.match(clientSource, /mode: 'pick'/);
    assert.match(clientSource, /mode: 'drag'/);
  });
});

describe('Live block surface click routing', () => {
  function element(parentElement, selectors = [], attributes = {}) {
    return {
      nodeType: 1,
      parentElement,
      getAttribute: (name) => attributes[name] ?? null,
      closest(query) {
        return query.split(', ').some((selector) => selectors.includes(selector))
          ? this
          : parentElement?.closest(query) ?? null;
      },
    };
  }

  function block(preview, index, editable = true) {
    return element(preview, ['.dms-block-item[data-dms-block-idx]'], {
      'data-dms-block-idx': String(index),
      'data-editable': String(editable),
    });
  }

  it('finishes before opening another block, whether clicking above or below the editor', () => {
    const preview = element(null, ['[data-dms-preview]']);
    const previous = block(preview, 0);
    const active = block(preview, 1);
    const next = block(preview, 2);
    const resolve = helpers.resolveBlockSurfaceClick;

    assert.equal(resolve(preview, element(active), 1), null);
    for (const row of [previous, next]) {
      const content = element(row);
      const text = { nodeType: 3, parentElement: content };
      assert.deepEqual(resolve(preview, text, 1), { type: 'finish' });
      assert.deepEqual(resolve(preview, text, null), { type: 'block', row, element: content });
    }
  });

  it('does not let preview blur end an edit before click routing', () => {
    const previewProps = clientSource.match(/className: 'dms-pane-preview',[\s\S]*?'data-dms-preview': ''/)?.[0];
    assert.ok(previewProps, 'Expected the preview root props');
    assert.doesNotMatch(previewProps, /\bonBlur(?:Capture)?\b/);
  });

  it('shows edit and append hover affordances only in an idle Live preview', () => {
    assert.match(clientSource, /'data-block-edit-ready': editable && !hasActiveEdit && !dragInfo \? '' : undefined/);
    assert.match(clientSource, /^\.dms-pane-preview\[data-block-edit-ready\] > \.dms-block-item\[data-editable="true"\]:hover \{/m);
    assert.match(clientSource, /^\.dms-pane-preview\[data-block-edit-ready\] > \.dms-block-item > \.dms-html-comment-pill:hover \{/m);
    assert.match(clientSource, /^\.dms-pane-preview\[data-block-edit-ready\] > \.dms-append-zone:hover \{/m);
  });

  it('leaves the gutter and its menu to explicit commands and closes before appending', () => {
    const preview = element(null, ['[data-dms-preview]']);
    const gutter = element(block(preview, 1), ['.dms-block-gutter']);
    const grip = element(gutter);
    const menu = element(gutter, ['.dms-popover-menu']);
    const append = element(preview, ['.dms-append-zone']);
    const resolve = helpers.resolveBlockSurfaceClick;

    assert.equal(resolve(preview, grip, 0), null);
    assert.equal(resolve(preview, element(menu), 0), null);
    assert.deepEqual(resolve(preview, preview, 0), { type: 'finish' });
    assert.deepEqual(resolve(preview, append, 0), { type: 'finish' });
    assert.deepEqual(resolve(preview, append, null), { type: 'append' });
  });

  it('does not open an editor for a placeholder or handle a nested preview’s events', () => {
    const preview = element(null, ['[data-dms-preview]']);
    const placeholder = block(preview, 4, false);
    const nested = element(placeholder, ['[data-dms-preview]']);
    const resolve = helpers.resolveBlockSurfaceClick;

    assert.equal(resolve(preview, placeholder, null), null);
    assert.deepEqual(resolve(preview, placeholder, 0), { type: 'finish' });
    assert.equal(resolve(preview, block(nested, 0), 0), null);
  });
});
