# Changelog

All notable changes to `dsh-markdown-craft` (formerly `dsh-markdown-studio`) are documented in this file.

## [Unreleased]

### Fixed
- Markdown file requests use WebServer authentication on newer DSH releases and Connection admission on older supported releases. Both require an authenticated owner.

## [0.6.2] - 2026-12-02

### Fixed
- **Opening a block menu then clicking a block crashed the whole renderer**: the Live-mode `⋮⋮` gutter toggled `content-visibility: auto` (`data-cv`) off on menu open and back on during the `mousedown` that closed the menu, creating a fresh Blink `DisplayLockContext` mid-`EventHandler::handleMousePressEvent`. `SelectionController::handleMousePressEventSingleClick` then tripped a Chromium `CHECK` (`0x80000003`) and the Electron renderer process died. `content-visibility: auto` is now applied only to read-only blocks (`!editable`); Live mode keeps its `IntersectionObserver` viewport lazy mounting, so the dynamic `DisplayLockContext` recreation no longer happens.
- **Gutter disappeared in Live mode after exiting edit**: clicking `⋮⋮` in edit mode unblurred/re-mounted the row (editor → read key swap) and reset `gutterVisible`, so `+` / `⋮⋮` stayed hidden until the pointer left and re-entered. The row now re-syncs hover state on mount (`el.matches(':hover')`) and falls back to one-shot `onMouseMove`, and `.dms-block-gutter` has a blur fallback that exits editing.
- **`⋮⋮` click was swallowed while editing a block**: the editor unmounted during `mousedown` before `click` fired. Block editors (`InlineBlockEditor`, `LiveMathBlockEditor`, `VisualTableBlock`, `VisualFrontmatterBlock`) now ignore `blur`/outside-`mousedown` when the pointer is on the gutter, so one click exits editing **and** opens the menu.
- **Clicking another block while editing jumped straight into its editor**: now the first click anywhere else in the preview exits the current block's edit mode; a second click enters the target block. Implemented with a capture-phase `pointerdown` state + capture-phase `click` guard (no timers) plus `actionsRef`-read callbacks to avoid stale `React.memo` closures.

### Added
- **Wheel-scrollable block dragging**: replaced native HTML5 drag (which swallows `wheel`) with a custom pointer drag — hold `⋮⋮` to pick up a block, then scroll the wheel to move through long documents; live drop indicator, edge auto-scroll, drag ghost, `Esc`/right-click to cancel. Editing-state drag commits first.
- **Move block (click-to-place)**: new **Move block** item right below **Edit Markdown** in the block menu. Pick it, then scroll freely and click the target position to move without holding the mouse; a sticky banner shows the block summary with a **Cancel** button, and `Esc`/right-click cancels.

## [0.6.1] - 2026-12-02

### Fixed
- **Exported notes lost their images and GIFs**: relative image/link destinations authored in the source session (e.g. `![...](<dqn_cartpole_animation.gif>)`, `[dqn_cartpole_demo.m:64-70](<dqn_cartpole_demo.m#L64-L70>)`) stayed relative to the session working directory while the note is written to `notes/`, so they 404'd and degraded to italic alt text. Export now rebases relative destinations from the source session directory to the destination note's directory (`new rebaseMarkdownRelativePaths`), covering inline Markdown images/links, reference-style definitions, and `<img>`/`<a>`/`<video>`/`<audio>`/`<source>` HTML tags, while leaving code fences, inline code, LaTeX math, external URLs, anchors, and absolute paths untouched.
- **Operational tools leaked into notes as `dsh-tool:*` cards**: `glob` and `read_image` were exported as ```` ```dsh-tool:glob ```` / ```` ```dsh-tool:read_image ```` blocks. The client's built-in view filter relied on the stale `registrant === 'WC'` check, but DSH registers built-in toolviews as separate sub-plugins (`search-toolview`, `read-image-toolview`, ...) under the `conversation` locale, so they were collected into the `allowedTools` allowlist; the Host then returned early on that allowlist and skipped its own built-in denylist. Both sides now filter consistently: the client uses `isCustomContentToolViewEntry` (built-in tool names, `mcp__*`, `conversation` locale, and built-in registrants such as `@deepseek-ai/*` and `*-toolview` are excluded), and the Host applies `NON_CONTENT_BUILTIN_TOOLS` / `mcp__*` before honoring any allowlist. The denylist also gained the rest of the current built-in tool surface (office, terminal, team task, session query, lsp, pwsh, ralph, schedule delete/update, ...).
- **`dsh-tool:*` bridge blocks crashed with `Cannot read properties of undefined (reading 'text' / 'complete')`**: the synthetic `block` passed to `tool.call.toolview` renderers lacked the `ToolArgs`/`PartialArguments` view (`text`, `complete`, `has`, `stringLength`, ...) and the `name` / `seq` / `time` / `callTime` / `subCalls` fields that the newer `ToolResultNode` contract requires. Added `createSyntheticToolArgs` as a sealed adapter, completed the synthetic node shape, and moved the safe fallbacks for `useContextMenu` / `openFile` / `loadImage` / `resolveFilePath` / `renderSlot` behind the injected implementations so injected props are no longer overwritten. Existing notes that still contain legacy `dsh-tool:glob` / `dsh-tool:read_image` blocks now render instead of throwing.

## [0.6.0] - 2026-12-01

### Changed
- **Renamed package & plugin** from `dsh-markdown-studio` to `dsh-markdown-craft` (viewer ID `dsh-markdown-craft/markdown`, HTTP API `/api/dsh-md-craft`, agent tool `md_craft_export_note`) to avoid npm/ecosystem naming collisions.

### Added
- **Large-Document Performance & Viewport Virtualization**: Shared `IntersectionObserver` viewport lazy mounting with measured-height placeholders, CSS `content-visibility: auto` isolation, Read-mode contiguous prose coalescing, memoized `StudioBlockRow` with on-demand gutter SVG mounting, content-stable React keys, cached anchor-pair Split scroll sync with `rAF` throttling, async image decoding, and fence-scoped `data-chat-flow-kind` markers.
- **Configurable Plugin Settings Panel (`plugins.bundle.config`)**: Native settings card in **Settings → Plugins → Markdown craft** with presets (**Low memory / Balanced / Heavy prerender**) and live sliders/switches for prerender overscan blocks, initial prerender counts, prefetch viewport margin, keep-mounted mode, virtualization threshold, Read prose coalescing cap, and Split preview debounce — backed by `.volatile()` Host `Config` and `GET / POST /api/dsh-md-craft/settings`.
- **Inline KaTeX & Markdown Inside HTML Blocks / Tables**: `SafeHtmlBlock` now renders inline KaTeX formulas (`$...$`, `$$...$$`, `\(...\)`, `\[...\]`), inline Markdown, and safe allowlisted `text-align` inside HTML tables (`<td>`/`<th>`) and containers.
- **Storefront Assets**: Added 256×256 raster icon (`docs/assets/icon-256.png`) and root `screenshots.json`.

## [0.5.0] - 2026-11-30

First public open-source release.

### Added
- **Four Native Modes (`Read` / `Live` / `Source` / `Split`)** integrated into DSH's right-sidebar `.md` / `.markdown` document viewer.
- **Notion / Obsidian-style Live Block Editing**: `+` / `⋮⋮` hover gutter handles with drag-and-drop reordering and block menu, `/` slash command menu, visual heading/quote editing, floating selection format toolbar, direct task checkbox toggling, natural `Enter` split / `Backspace` merge flow, auto-save on block commit, and document-level Undo / Redo.
- **Visual Block Editors**: Interactive GFM table grid editor (cell navigation, add/remove/reorder rows & columns, alignment), live split KaTeX equation editor (`$$...$$`), and visual YAML frontmatter properties card.
- **GitHub-style Safe HTML Renderer**: Strict allowlist `DOMParser` → pure-React renderer for common README HTML (`<p align="center">`, `<h1>`–`<h6>`, local/remote `<img>`, relative file & `#anchor` `<a>`, `<details>/<summary>`, `<table>`, `<kbd>`), plus CommonMark HTML comment hiding in Read/Split modes with a subtle editable pill in Live mode.
- **VSCode-style Content-Aligned Bidirectional Scroll Sync**: Soft-wrap offscreen mirror measuring real line heights for accurate bidirectional scroll sync in Split mode.
- **Plugin-Agnostic Slot Support (`Plugin support`)**: Dynamically mirrors active `conversation.chat.markdown.fence` plugins and generic ```` ```dsh-tool:<name> ```` tool views (`tool.call.toolview`, supporting inline JSON and external `src="./assets/dsh-tools/*.json"` files), with an in-place placeholder card when disabled.
- **Chat Integration & Line Navigation**: Native **Quote to chat** (rendered selection with TeX restoration, block menu, table header, tool card header, and bottom bar), source-line jump & highlight across all four modes when clicking chat citations (`file.md:38` / `#L38`), plus a **Save to note** turn-picker modal and shared `md_studio_export_note` agent tool.
- **Header, Session Isolation & File Safety Polish**: Clean native-matched toolbar chrome with full file path shown on tab hover, per-session tab store isolation, `FsVersion` optimistic locking, workspace containment enforcement, zero-dependency `node:test` test suite, and GitHub Actions CI.
