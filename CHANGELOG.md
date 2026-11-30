# Changelog

All notable changes to `dsh-markdown-studio` are documented in this file.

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
