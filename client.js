window.__ModuleLoader__.load({
  id: 'dsh-markdown-craft',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const PLUGIN_ID = 'dsh-markdown-craft';
    const STUDIO_VIEWER_ID = 'dsh-markdown-craft/markdown';
    const DOC_PREVIEW_TAB_ID = '@deepseek-ai/dsh-client-ui-sidebar-documentpreview';
    const BUILTIN_MARKDOWN_ID = '@deepseek-ai/dsh-client-ui-sidebar-documentpreview/markdown';
    const LOCALE_NS = 'markdownCraft';
    const API_BASE = '/api/dsh-md-craft';
    const MODE_PREF_KEY = 'dsh.markdown-craft.mode.v2';
    const INTERACTIVE_PREF_KEY = 'dsh.markdown-craft.interactive.v1';
    const SYNC_SCROLL_PREF_KEY = 'dsh.markdown-craft.syncScroll.v1';
    const SPLIT_RATIO_PREF_KEY = 'dsh.markdown-craft.splitRatio.v1';
    const SETTINGS_PREF_KEY = 'dsh.markdown-craft.perfSettings.v1';
    const STYLE_ATTR = 'data-dsh-md-craft-style';
    const EXTERNAL_THRESHOLD_CHARS = 1500;

    const LOCALES = {
      zh: {
        viewerLabel: 'Markdown 工坊',
        modeRead: '阅读',
        modeLive: '实时',
        modeSource: '源码',
        modeSplit: '分屏',
        interactiveOn: '插件支持：开',
        interactiveOff: '插件支持：关',
        interactiveTitle: '开启后按 DSH 原生插件槽位渲染自定义围栏与工具视图块；关闭后在原位显示占位提示',
        pluginDisabledTitle: '插件支持已关闭',
        enablePluginsNow: '开启插件支持',
        syncScrollOn: '同步滚动：开',
        syncScrollOff: '同步滚动：关',
        save: '保存',
        saving: '保存中…',
        saved: '已保存',
        unsaved: '未保存',
        loading: '正在加载 Markdown 文档…',
        loadFailed: '加载失败',
        retry: '重试',
        conflictMsg: '文件已被外部（或 AI）更新，本地仍有未保存改动。',
        loadLatest: '载入最新',
        forceSave: '覆盖保存',
        externalChanged: '检测到外部更新，已同步最新版本',
        saveToNote: '存为笔记',
        extractLarge: '外置长块',
        extracting: '外置中…',
        extractedCount: '已外置 {count} 个长工具块',
        nothingToExtract: '没有需要外置的长内联块',
        editBlock: '编辑',
        doneBlock: '完成',
        addBlockHint: '点击此处继续写作…',
        collapseCard: '收起',
        expandCard: '展开',
        openAsset: '打开源 JSON',
        reloadAsset: '重载',
        assetLoading: '正在加载外部资源…',
        assetFailed: '外部资源加载失败',
        toolNotFound: '未找到工具「{tool}」的渲染插件，已回退为源码视图。',
        invalidToolJson: '工具「{tool}」的 JSON 参数解析失败，已回退为源码视图。',
        lazyPlaceholder: '插件块将在滚动到视口附近时加载',
        loadNow: '立即加载',
        showSource: '源码',
        hideSource: '隐藏',
        inlineSourceTag: '内联',
        linesWords: '{lines} 行 · {chars} 字',
        shortcutSave: '保存 (Ctrl/Cmd+S)',
        renderedFallback: '渲染异常，已回退至源码显示。',
        modalTitle: '选择要存入笔记的对话内容',
        modalSubtitle: '可按轮次勾选，也可单独勾选任意 AI 回复、插件工具卡片或你发出的消息',
        modalLoading: '正在读取对话轮次…',
        modalEmpty: '当前会话暂无可导出的对话内容。',
        presetCurrentAi: '仅当前轮 AI',
        presetCurrentAll: '当前轮（含提问）',
        presetAllAi: '全部 AI 回复',
        presetAllBoth: '全部对话（含提问）',
        presetClear: '清空',
        turnLabel: '第 {turn} 轮',
        currentTurnBadge: '当前轮',
        badgeUser: '我的消息',
        badgeAssistant: 'AI 回复',
        badgeTool: '工具视图',
        willExternalize: '将外置为 JSON',
        inlineCardHint: '将内联写入',
        destModeCreate: '新建笔记',
        destModeAppend: '追加到现有笔记',
        destPathLabel: '保存路径',
        destTitleLabel: '笔记标题',
        externalizeLabel: '自动外置超过 1500 字的工具块数据到 ./assets/dsh-tools/',
        exportConfirm: '存为笔记（已选 {count} 项）',
        exporting: '正在写入笔记…',
        cancel: '取消',
        close: '关闭',
        charsShort: '{count} 字',
        undo: '撤销',
        redo: '重做',
        addBlockBelow: '在下方插入块',
        dragOrMenu: '拖拽重排 / 点击打开块菜单',
        turnInto: '转换为',
        blockPara: '正文',
        blockH1: '标题 1',
        blockH2: '标题 2',
        blockH3: '标题 3',
        blockUl: '无序列表',
        blockOl: '有序列表',
        blockTodo: '待办清单',
        blockQuote: '引用',
        blockTable: '可视化表格',
        blockMath: '公式块 $$',
        blockCode: '代码块',
        blockDivider: '分隔线',
        htmlCommentBadge: 'HTML 注释',
        insertAbove: '在上方插入',
        insertBelow: '在下方插入',
        duplicateBlock: '复制块',
        editAsSource: '源码编辑',
        moveBlock: '移动块',
        movePickBanner: '移动块：滚动并将鼠标放到目标位置点击放置（Esc / 右键取消）',
        moveDragHint: '拖拽移动中（支持滚轮滚动 · Esc 取消）',
        deleteBlock: '删除块',
        slashPlaceholder: '输入 / 插入块，或直接写作…',
        slashNoMatch: '没有匹配的块类型',
        tableTitle: '表格',
        addRow: '加一行',
        addCol: '加一列',
        alignLeft: '左对齐',
        alignCenter: '居中对齐',
        alignRight: '右对齐',
        insertColLeft: '左侧插列',
        insertColRight: '右侧插列',
        moveColLeft: '左移一列',
        moveColRight: '右移一列',
        deleteCol: '删除此列',
        insertRowAbove: '上方插行',
        insertRowBelow: '下方插行',
        moveRowUp: '上移一行',
        moveRowDown: '下移一行',
        deleteRow: '删除此行',
        colHeaderDefault: '列',
        tableSourceMode: '源码',
        tableVisualMode: '网格',
        mathPreviewLabel: '实时公式预览（KaTeX）',
        mathEmptyHint: '在下方输入 LaTeX 公式…',
        fmTitle: '文档属性',
        fmAddProp: '添加属性',
        fmAddTag: '添加标签…',
        fmKeyPlaceholder: '属性名',
        fmValPlaceholder: '属性值',
        fmComplexNotice: '包含复杂嵌套 YAML，已切换为源码编辑',
        fmtBold: '粗体',
        fmtItalic: '斜体',
        fmtStrike: '删除线',
        fmtCode: '行内代码',
        fmtMath: '行内公式',
        fmtLink: '链接',
        quoteToChat: '引用到对话',
        quoteShort: '引用',
        quoteBlockToChat: '引用此块到对话',
        quoteTableToChat: '引用表格',
        quotedToChat: '已引用到 AI 对话框',
        quoteSourceLabel: '笔记片段',
        quoteToolLabel: '交互卡片',
        quoteAssetLabel: '外部资源',
        returnToChat: '查看对话',
        resizeSplitHint: '拖动调整分屏比例，双击恢复 50/50',
        cfgTitle: '渲染与预渲染性能',
        cfgDesc: '调节长文档（大量公式、图片、表格）的视口预渲染数量与懒挂载策略，所有修改实时生效。',
        cfgReset: '恢复默认',
        cfgStatusSaved: '已同步到配置',
        cfgStatusSaving: '正在保存…',
        cfgStatusLocal: '已实时生效（本地）',
        cfgStatusError: '配置同步失败，当前仅本地生效',
        cfgPresetLabel: '快速预设',
        cfgPresetEco: '省内存极速',
        cfgPresetBalanced: '均衡（默认）',
        cfgPresetSmooth: '多预渲染丝滑',
        cfgGroupPrerender: '预渲染与滚动缓冲',
        cfgGroupVirtualize: '虚拟化与渲染调优',
        cfgOverscanBlocks: '滚动前后预渲染块数',
        cfgOverscanBlocksDesc: '视口上下额外提前预渲染并保留的块数，增大可减少快速拖动滚动条时的白块。',
        cfgInitialLiveBlocks: '实时 / 分屏首屏预渲染块数',
        cfgInitialLiveBlocksDesc: '打开长文档进入实时或分屏模式时，首屏立即预渲染的块数。',
        cfgInitialReadGroups: '阅读模式首屏预渲染组数',
        cfgInitialReadGroupsDesc: '打开长文档进入阅读模式时，首屏立即预渲染的合并正文组数。',
        cfgOverscanPx: '视口外提前预加载距离',
        cfgOverscanPxDesc: '距离可视区多少像素时提前触发块挂载（IntersectionObserver rootMargin）。',
        cfgKeepMounted: '滚过内容保持已渲染（不回收）',
        cfgKeepMountedDesc: '开启后已滚动渲染过的块不再卸载，往回滚零闪烁；会占用更多内存。',
        cfgVirtualizeEnabled: '启用长文档视口懒挂载',
        cfgVirtualizeEnabledDesc: '仅挂载视口及预渲染缓冲区内的块，大幅降低超长文档与密集 KaTeX 公式的卡顿。',
        cfgVirtualizeThreshold: '启用懒挂载的块数阈值',
        cfgVirtualizeThresholdDesc: '文档块数超过该阈值时才启用视口懒挂载，短文档直接全量渲染。',
        cfgCoalesceReadProse: '阅读模式合并连续正文',
        cfgCoalesceReadProseDesc: '将相邻段落、标题和公式合并为一组渲染，显著减少 Markdown 渲染器实例数。',
        cfgReadGroupMaxBlocks: '阅读合并单组上限',
        cfgReadGroupMaxBlocksDesc: '阅读模式下每个合并正文组最多包含的原始块数。',
        cfgSplitDebounceMs: '分屏预览防抖延迟',
        cfgSplitDebounceMsDesc: '分屏左侧编辑源码后，等待多少毫秒再刷新右侧预览。',
        cfgUnitBlocks: '块',
        cfgUnitGroups: '组',
        cfgUnitPx: 'px',
        cfgUnitMs: 'ms',
      },
      en: {
        viewerLabel: 'Markdown craft',
        modeRead: 'Read',
        modeLive: 'Live',
        modeSource: 'Source',
        modeSplit: 'Split',
        interactiveOn: 'Plugin support: On',
        interactiveOff: 'Plugin support: Off',
        interactiveTitle: 'Render embedded custom fence and tool-view plugin blocks through DSH slots; shows an in-place notice when off',
        pluginDisabledTitle: 'Plugin support is off',
        enablePluginsNow: 'Enable plugins',
        syncScrollOn: 'Sync scroll: On',
        syncScrollOff: 'Sync scroll: Off',
        save: 'Save',
        saving: 'Saving…',
        saved: 'Saved',
        unsaved: 'Unsaved',
        loading: 'Loading Markdown document…',
        loadFailed: 'Failed to load',
        retry: 'Retry',
        conflictMsg: 'File changed on disk while you have unsaved edits.',
        loadLatest: 'Load latest',
        forceSave: 'Overwrite',
        externalChanged: 'Synced latest external update',
        saveToNote: 'Save to note',
        extractLarge: 'Externalize large',
        extracting: 'Extracting…',
        extractedCount: 'Externalized {count} large tool block(s)',
        nothingToExtract: 'No large inline tool blocks to externalize',
        editBlock: 'Edit',
        doneBlock: 'Done',
        addBlockHint: 'Click here to keep writing…',
        collapseCard: 'Collapse',
        expandCard: 'Expand',
        openAsset: 'Open JSON',
        reloadAsset: 'Reload',
        assetLoading: 'Loading external asset…',
        assetFailed: 'Failed to load external asset',
        toolNotFound: 'No renderer plugin registered for tool "{tool}"; showing source.',
        invalidToolJson: 'Invalid JSON payload for tool "{tool}"; showing source.',
        lazyPlaceholder: 'Plugin block will mount when scrolled near viewport',
        loadNow: 'Load now',
        showSource: 'Source',
        hideSource: 'Hide',
        inlineSourceTag: 'Inline',
        linesWords: '{lines} lines · {chars} chars',
        shortcutSave: 'Save (Ctrl/Cmd+S)',
        renderedFallback: 'Render failed; showing source fallback.',
        modalTitle: 'Save conversation to Markdown note',
        modalSubtitle: 'Pick whole turns, individual AI replies, plugin tool views, or your own prompts',
        modalLoading: 'Loading conversation turns…',
        modalEmpty: 'No exportable turns found in this session.',
        presetCurrentAi: 'Current turn AI',
        presetCurrentAll: 'Current turn + prompt',
        presetAllAi: 'All AI replies',
        presetAllBoth: 'All turns + prompts',
        presetClear: 'Clear',
        turnLabel: 'Turn {turn}',
        currentTurnBadge: 'Current',
        badgeUser: 'You',
        badgeAssistant: 'AI reply',
        badgeTool: 'Tool view',
        willExternalize: 'Externalized JSON',
        inlineCardHint: 'Inline JSON',
        destModeCreate: 'New note',
        destModeAppend: 'Append to note',
        destPathLabel: 'Target path',
        destTitleLabel: 'Note title',
        externalizeLabel: 'Externalize tool payloads > 1500 chars into ./assets/dsh-tools/',
        exportConfirm: 'Save to note ({count} selected)',
        exporting: 'Saving note…',
        cancel: 'Cancel',
        close: 'Close',
        charsShort: '{count} chars',
        undo: 'Undo',
        redo: 'Redo',
        addBlockBelow: 'Insert block below',
        dragOrMenu: 'Drag to reorder / Click for block menu',
        turnInto: 'Turn into',
        blockPara: 'Paragraph',
        blockH1: 'Heading 1',
        blockH2: 'Heading 2',
        blockH3: 'Heading 3',
        blockUl: 'Bulleted list',
        blockOl: 'Numbered list',
        blockTodo: 'To-do list',
        blockQuote: 'Quote',
        blockTable: 'Visual table',
        blockMath: 'Math block $$',
        blockCode: 'Code block',
        blockDivider: 'Divider',
        htmlCommentBadge: 'HTML comment',
        insertAbove: 'Insert above',
        insertBelow: 'Insert below',
        duplicateBlock: 'Duplicate',
        editAsSource: 'Edit Markdown',
        moveBlock: 'Move block',
        movePickBanner: 'Move block: scroll & hover target position, click to place (Esc / right-click to cancel)',
        moveDragHint: 'Dragging block (scroll wheel supported · Esc to cancel)',
        deleteBlock: 'Delete block',
        slashPlaceholder: 'Type / for commands, or start writing…',
        slashNoMatch: 'No matching block types',
        tableTitle: 'Table',
        addRow: 'Add row',
        addCol: 'Add column',
        alignLeft: 'Align left',
        alignCenter: 'Align center',
        alignRight: 'Align right',
        insertColLeft: 'Insert column left',
        insertColRight: 'Insert column right',
        moveColLeft: 'Move column left',
        moveColRight: 'Move column right',
        deleteCol: 'Delete column',
        insertRowAbove: 'Insert row above',
        insertRowBelow: 'Insert row below',
        moveRowUp: 'Move row up',
        moveRowDown: 'Move row down',
        deleteRow: 'Delete row',
        colHeaderDefault: 'Column',
        tableSourceMode: 'Source',
        tableVisualMode: 'Grid',
        mathPreviewLabel: 'Live equation preview (KaTeX)',
        mathEmptyHint: 'Type LaTeX equation below…',
        fmTitle: 'Page properties',
        fmAddProp: 'Add property',
        fmAddTag: 'Add tag…',
        fmKeyPlaceholder: 'Key',
        fmValPlaceholder: 'Value',
        fmComplexNotice: 'Contains nested YAML; showing source editor',
        fmtBold: 'Bold',
        fmtItalic: 'Italic',
        fmtStrike: 'Strikethrough',
        fmtCode: 'Inline code',
        fmtMath: 'Inline math',
        fmtLink: 'Link',
        quoteToChat: 'Quote to chat',
        quoteShort: 'Quote',
        quoteBlockToChat: 'Quote block to chat',
        quoteTableToChat: 'Quote table',
        quotedToChat: 'Quoted to AI composer',
        quoteSourceLabel: 'Note excerpt',
        quoteToolLabel: 'Interactive card',
        quoteAssetLabel: 'External asset',
        returnToChat: 'Show chat',
        resizeSplitHint: 'Drag to resize split, double-click to reset 50/50',
        cfgTitle: 'Rendering & prerender performance',
        cfgDesc: 'Tune viewport prerender counts and lazy-mounting behavior for long documents with heavy math, images, or tables. Changes apply immediately.',
        cfgReset: 'Reset defaults',
        cfgStatusSaved: 'Synced to profile',
        cfgStatusSaving: 'Saving…',
        cfgStatusLocal: 'Applied locally',
        cfgStatusError: 'Profile sync failed; applied locally',
        cfgPresetLabel: 'Quick presets',
        cfgPresetEco: 'Low memory',
        cfgPresetBalanced: 'Balanced (default)',
        cfgPresetSmooth: 'Heavy prerender',
        cfgGroupPrerender: 'Prerendering & scroll buffer',
        cfgGroupVirtualize: 'Virtualization & rendering',
        cfgOverscanBlocks: 'Scroll prerender overscan',
        cfgOverscanBlocksDesc: 'Extra blocks prerendered and kept mounted above and below the viewport. Higher values reduce blank flashes during fast scrolling.',
        cfgInitialLiveBlocks: 'Initial prerender blocks (Live / Split)',
        cfgInitialLiveBlocksDesc: 'Number of blocks rendered immediately when opening a long document in Live or Split mode.',
        cfgInitialReadGroups: 'Initial prerender groups (Read)',
        cfgInitialReadGroupsDesc: 'Number of coalesced prose groups rendered immediately when opening a long document in Read mode.',
        cfgOverscanPx: 'Prefetch viewport margin',
        cfgOverscanPxDesc: 'Distance outside the visible scrollport at which upcoming blocks begin mounting (IntersectionObserver rootMargin).',
        cfgKeepMounted: 'Keep scrolled blocks mounted',
        cfgKeepMountedDesc: 'Once a block has been rendered, keep it mounted instead of recycling it when scrolled away. Eliminates scroll-back flashes at higher memory cost.',
        cfgVirtualizeEnabled: 'Enable viewport lazy mounting',
        cfgVirtualizeEnabledDesc: 'Mount only blocks inside the viewport and prerender buffer to keep large math-heavy documents smooth.',
        cfgVirtualizeThreshold: 'Lazy-mount block threshold',
        cfgVirtualizeThresholdDesc: 'Only enable viewport lazy mounting when a document exceeds this many blocks; shorter notes render in full.',
        cfgCoalesceReadProse: 'Coalesce prose in Read mode',
        cfgCoalesceReadProseDesc: 'Merge adjacent headings, paragraphs, and equations in Read mode to reduce Markdown renderer instances.',
        cfgReadGroupMaxBlocks: 'Max blocks per Read group',
        cfgReadGroupMaxBlocksDesc: 'Maximum original blocks combined into one coalesced Read prose group.',
        cfgSplitDebounceMs: 'Split preview debounce',
        cfgSplitDebounceMsDesc: 'Delay before updating the Split preview pane after typing in the source editor.',
        cfgUnitBlocks: 'blocks',
        cfgUnitGroups: 'groups',
        cfgUnitPx: 'px',
        cfgUnitMs: 'ms',
      },
    };

    const STYLES = `
/* ---------------------------------------------------------------------------
 * Header integration: when Markdown Craft is active, hide the file path
 * (full path appears on tab hover) and move ONLY [data-dms-toolbar] to the
 * far left (order: -1; margin-right: auto). Every native control keeps its
 * exact default order (0) on the far right:
 *   [阅读 | 实时 | 源码 | 分屏] [✨]   <--->   Markdown 工坊  [↻]  [打开]  [📁]
 * ------------------------------------------------------------------------- */
[data-document-preview="dsh-markdown-craft/markdown"] [data-textpreview-path] {
  display: none !important;
}

[data-document-preview="dsh-markdown-craft/markdown"] [data-dms-toolbar] {
  order: -1;
  margin-right: auto;
}

[data-document-preview="dsh-markdown-craft/markdown"] [data-textpreview-body] {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ---------------------------------------------------------------------------
 * Studio root & shared controls (strictly --dsw-alias-* theme tokens)
 * ------------------------------------------------------------------------- */
.dms-root {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  white-space: normal;
  container-type: inline-size;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  font-family: var(--dsw-font-family);
}

.dms-header-controls {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  min-width: 0;
  overflow: hidden;
  font-family: var(--dsw-font-family);
  white-space: nowrap;
}

.dms-header-sep {
  width: 1px;
  height: 14px;
  margin: 0 3px;
  flex: none;
  background: var(--dsw-alias-border-l2);
}

/* Native-matched quiet flat segmented control (no stark white box or heavy border) */
.dms-seg {
  display: inline-flex;
  align-items: center;
  height: 28px;
  box-sizing: border-box;
  padding: 2px;
  gap: 1px;
  flex: none;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  padding: 0 7px;
  border-radius: calc(var(--dsw-radius-sm) - 2px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.14s, color 0.14s;
}

.dms-seg-btn svg {
  width: 13.5px;
  height: 13.5px;
  flex: none;
}

.dms-seg-btn:hover {
  color: var(--dsw-alias-label-primary);
}

.dms-seg-btn[aria-pressed="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}

/* Native 28x28 ghost icon button matching TextPreview .tool (reload / files toggle) */
.dms-icon-tool {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: background-color 0.14s, color 0.14s;
}

.dms-icon-tool svg {
  width: 15px;
  height: 15px;
}

.dms-icon-tool:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-icon-tool[aria-pressed="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-active);
}

.dms-icon-tool[aria-pressed="true"]:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-icon-tool-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
  pointer-events: none;
}

.dms-save-tool {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.14s, color 0.14s;
}

.dms-save-tool:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-save-tool:disabled {
  opacity: 0.48;
  cursor: default;
}

.dms-chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.35;
  padding: 4px 10px;
  border-radius: var(--dsw-radius-sm);
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s;
}

.dms-chip-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
}

.dms-chip-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dms-chip-btn[data-dirty="true"] {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

.dms-chip-btn[data-dirty="true"]:hover:not(:disabled) {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-hover);
  color: var(--dsw-alias-label-primary-foreground);
}

.dms-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
  flex: none;
}

.dms-dot[data-saved="true"] {
  background: var(--dsw-alias-state-success-primary);
  opacity: 0.75;
}

/* ---------------------------------------------------------------------------
 * Banners & Workspace Layout
 * ------------------------------------------------------------------------- */
.dms-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 12px;
  font-size: 12px;
  line-height: 1.45;
  white-space: normal;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-label-primary);
}

.dms-banner[data-tone="error"] {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, var(--dsw-alias-bg-base));
}

.dms-banner[data-tone="info"] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, var(--dsw-alias-bg-base));
}

.dms-banner-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dms-workspace {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}

.dms-workspace[data-mode="split"] {
  flex-direction: row;
}

.dms-workspace[data-mode="split"] .dms-pane-edit {
  flex: 0 0 var(--dms-split-ratio, 48%);
}

.dms-workspace[data-mode="split"] .dms-pane-preview {
  flex: 1 1 0%;
}

.dms-workspace[data-resizing="true"] iframe {
  pointer-events: none;
}

.dms-split-divider {
  position: relative;
  flex: 0 0 7px;
  cursor: col-resize;
  user-select: none;
  touch-action: none;
  background: transparent;
  z-index: 4;
}

.dms-split-divider::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 3px;
  width: 1px;
  background: var(--dsw-alias-border-l2);
  transition: background-color 0.14s, width 0.14s, left 0.14s;
}

.dms-split-divider::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 2px;
  width: 3px;
  height: 28px;
  transform: translateY(-50%);
  border-radius: 999px;
  background: var(--dsw-alias-border-l1);
  opacity: 0;
  transition: opacity 0.14s, background-color 0.14s;
}

.dms-split-divider:hover::before,
.dms-split-divider[data-dragging="true"]::before {
  left: 2.5px;
  width: 2px;
  background: var(--dsw-alias-state-business-primary);
}

.dms-split-divider:hover::after,
.dms-split-divider[data-dragging="true"]::after {
  opacity: 1;
  background: var(--dsw-alias-state-business-primary);
}

@container (max-width: 640px) {
  .dms-workspace[data-mode="split"] {
    flex-direction: column;
  }
  .dms-workspace[data-mode="split"] .dms-pane-edit {
    flex: 0 0 var(--dms-split-ratio, 45%);
  }
  .dms-workspace[data-mode="split"] .dms-pane-preview {
    flex: 1 1 0%;
  }
  .dms-split-divider {
    flex: 0 0 7px;
    cursor: row-resize;
  }
  .dms-split-divider::before {
    top: 3px;
    bottom: auto;
    left: 0;
    right: 0;
    width: auto;
    height: 1px;
  }
  .dms-split-divider::after {
    top: 2px;
    left: 50%;
    width: 28px;
    height: 3px;
    transform: translateX(-50%);
  }
  .dms-split-divider:hover::before,
  .dms-split-divider[data-dragging="true"]::before {
    top: 2.5px;
    left: 0;
    width: auto;
    height: 2px;
  }
}

/* ---------------------------------------------------------------------------
 * Source Edit Pane
 * ------------------------------------------------------------------------- */
.dms-pane-edit {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}

.dms-edit-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  background: transparent;
  flex-wrap: wrap;
}

.dms-edit-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-wrap: wrap;
}

.dms-fmt-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 0 6px;
  border-radius: var(--dsw-radius-sm);
  cursor: pointer;
  line-height: 1;
  transition: background-color 0.14s, color 0.14s;
}

.dms-fmt-btn svg {
  width: 13.5px;
  height: 13.5px;
  flex: none;
}

.dms-fmt-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-fmt-btn:disabled {
  opacity: 0.34;
  cursor: default;
}

.dms-fmt-btn[data-active="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-textarea {
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  resize: none;
  border: 0;
  outline: none;
  padding: 12px 14px;
  box-sizing: border-box;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: var(--dsh-code-font-size, 13px);
  line-height: 1.65;
  tab-size: 2;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  overflow-y: auto;
}

.dms-mirror {
  position: fixed;
  top: -100000px;
  left: -100000px;
  visibility: hidden;
  pointer-events: none;
  z-index: -1;
  box-sizing: border-box;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: break-word;
  border: 0;
  margin: 0;
  overflow: hidden;
}

.dms-mirror-line {
  display: block;
  min-height: 1em;
}

.dms-status-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  box-sizing: border-box;
  padding: 0 12px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: transparent;
  flex: none;
}

.dms-foot-stat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

/* ---------------------------------------------------------------------------
 * Live Preview / Obsidian Block Editing Pane
 * ------------------------------------------------------------------------- */
.dms-pane-preview {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 6px 40px;
  box-sizing: border-box;
  background: transparent;
  contain: style;
}

.dms-block-item {
  position: relative;
  min-width: 0;
  border-radius: var(--dsw-radius-sm);
  transition: background-color 0.12s;
}

.dms-block-item[data-cv="auto"] {
  content-visibility: auto;
  contain-intrinsic-size: auto 48px;
}

.dms-block-item.dms-block-placeholder {
  contain: layout style paint;
  min-height: 36px;
}

.dms-block-item[data-live-gutter="true"] {
  padding-left: 42px;
}

.dms-block-item[data-editable="true"] {
  cursor: text;
}

.dms-block-item[data-editable="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 50%, transparent);
}

.dms-block-item[data-dragging="true"] {
  opacity: 0.48;
  outline: 1px dashed color-mix(in srgb, var(--dsw-alias-state-business-primary) 65%, transparent);
  outline-offset: -1px;
}

@keyframes dms-nav-flash-kf {
  0% {
    background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent);
    box-shadow: inset 3px 0 0 var(--dsw-alias-state-business-primary);
  }
  55% {
    background-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
    box-shadow: inset 3px 0 0 color-mix(in srgb, var(--dsw-alias-state-business-primary) 65%, transparent);
  }
  100% {
    background-color: transparent;
    box-shadow: inset 3px 0 0 transparent;
  }
}

.dms-block-item.dms-nav-flash {
  animation: dms-nav-flash-kf 2s ease-out forwards;
}

.dms-block-item[data-drop-pos="above"]::before,
.dms-block-item[data-drop-pos="below"]::after {
  content: '';
  position: absolute;
  left: 42px;
  right: 12px;
  height: 2.5px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--dsw-alias-state-business-primary) 28%, transparent);
  pointer-events: none;
  z-index: 6;
}

.dms-block-item[data-drop-pos="above"]::before {
  top: -1px;
}

.dms-block-item[data-drop-pos="below"]::after {
  bottom: -1px;
}

.dms-pane-preview[data-move-mode="drag"] {
  user-select: none;
  cursor: grabbing;
}

.dms-pane-preview[data-move-mode="drag"] .dms-block-item[data-editable="true"] {
  cursor: grabbing;
}

.dms-pane-preview[data-move-mode="pick"] {
  user-select: none;
}

.dms-pane-preview[data-move-mode="pick"] .dms-block-item[data-editable="true"] {
  cursor: pointer;
}

.dms-move-banner-anchor {
  position: sticky;
  top: 8px;
  height: 0;
  overflow: visible;
  z-index: 45;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.dms-move-banner {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: calc(100% - 24px);
  height: fit-content;
  padding: 6px 10px 6px 12px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, var(--dsw-alias-border-l1));
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  font-size: 12px;
  line-height: 1.3;
}

.dms-move-banner-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
  flex: none;
}

.dms-move-banner-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dms-move-banner-cancel {
  flex: none;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 11.5px;
  padding: 2px 8px;
  cursor: pointer;
}

.dms-move-banner-cancel:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-drag-ghost {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 9500;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 280px;
  padding: 5px 10px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 48%, var(--dsw-alias-border-l1));
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0.94;
}

.dms-block-gutter {
  position: absolute;
  left: 4px;
  top: 5px;
  display: inline-flex;
  align-items: center;
  gap: 1px;
  opacity: 0;
  transition: opacity 0.12s;
  z-index: 3;
}

.dms-block-item:hover > .dms-block-gutter,
.dms-block-item:focus-within > .dms-block-gutter,
.dms-block-gutter[data-open="true"] {
  opacity: 1;
}

.dms-gutter-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  user-select: none;
}

.dms-gutter-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-gutter-btn[data-drag="true"] {
  cursor: grab;
}

.dms-gutter-btn[data-drag="true"]:active {
  cursor: grabbing;
}

.dms-block-item[data-editing="true"] {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2.5%, transparent);
  padding-top: 3px;
  padding-bottom: 3px;
  padding-right: 12px;
}

.dms-block-editor-shell {
  position: relative;
  min-width: 0;
  padding: 3px 10px;
  border-radius: var(--dsw-radius-sm);
  box-shadow: inset 2px 0 0 var(--dsw-alias-state-business-primary);
}

.dms-block-textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  resize: none;
  border: 0;
  outline: none;
  padding: 2px 0;
  margin: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  font-size: var(--dsh-content-font-size, 15px);
  line-height: 1.65;
  tab-size: 2;
  white-space: pre-wrap;
  overflow: hidden;
}

.dms-block-textarea[data-visual="h1"] {
  font-size: 1.65em;
  font-weight: 700;
  line-height: 1.3;
}

.dms-block-textarea[data-visual="h2"] {
  font-size: 1.35em;
  font-weight: 650;
  line-height: 1.35;
}

.dms-block-textarea[data-visual="h3"] {
  font-size: 1.14em;
  font-weight: 600;
  line-height: 1.4;
}

.dms-block-textarea[data-visual="quote"] {
  color: var(--dsw-alias-label-secondary);
  padding-left: 10px;
  border-left: 3px solid var(--dsw-alias-border-l1);
}

.dms-block-textarea[data-visual="code"] {
  font-family: var(--ds-font-family-code);
  font-size: var(--dsh-code-font-size, 13px);
  line-height: 1.55;
}

/* Floating Notion-style Bubble Format Toolbar */
.dms-bubble-bar {
  position: absolute;
  top: -34px;
  left: 10px;
  z-index: 25;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px 4px;
  border-radius: var(--dsw-radius-sm);
  border: 0;
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-panel);
}

.dms-bubble-btn {
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: var(--dsw-radius-xs);
  cursor: pointer;
  line-height: 1.4;
}

.dms-bubble-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-state-business-primary);
}

.dms-bubble-sep {
  width: 0.5px;
  height: 14px;
  margin: 0 2px;
  background: var(--dsw-alias-border-l2);
}

/* Floating Preview Selection Quote Pill */
.dms-sel-quote-pill {
  position: fixed;
  z-index: 9400;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--dsw-radius-sm);
  border: 0;
  background: var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel);
  font-family: var(--dsw-font-family);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease, color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-sel-quote-pill:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-button-floating-hover, var(--dsw-alias-interactive-bg-hover));
}

/* Slash Command Menu & Block Context Menu */
.dms-popover-menu {
  position: absolute;
  z-index: 40;
  min-width: 210px;
  max-width: 280px;
  max-height: 300px;
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--dsw-radius-md);
  border: 0;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  font-family: var(--dsw-font-family);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dms-menu-section {
  padding: 4px 8px 3px;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
}

.dms-menu-sep {
  height: 0.5px;
  margin: 4px 6px;
  background: var(--dsw-alias-border-l3);
}

.dms-menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12px;
  padding: 5px 8px;
  text-align: left;
  cursor: pointer;
}

.dms-menu-row:hover,
.dms-menu-row[data-active="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-menu-row[data-danger="true"] {
  color: var(--dsw-alias-state-error-primary);
}

.dms-menu-row-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dms-menu-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: var(--dsw-radius-xs);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 10.5px;
  font-weight: 700;
  font-family: var(--ds-font-family-code);
  flex: none;
}

.dms-menu-hint {
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
}

/* Visual Table Editor (Active-only, matches native DSH table aesthetic) */
.dms-table-wrap {
  margin: 4px 12px 8px;
  min-width: 0;
}

.dms-table-headbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.dms-table-grid-shell {
  display: flex;
  align-items: stretch;
  gap: 4px;
  min-width: 0;
}

.dms-table-scroll {
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: transparent;
}

.dms-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
  font: var(--dsw-font-markdown-table, 400 14px/1.6 var(--dsw-font-family));
  color: var(--dsw-alias-label-primary);
}

.dms-table th,
.dms-table td {
  position: relative;
  min-width: 96px;
  padding: 0;
  border: 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  vertical-align: top;
}

.dms-table tbody tr:last-child td {
  border-bottom: 0;
}

.dms-table thead th {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font: var(--dsw-font-markdown-table-head, 500 14px/1.6 var(--dsw-font-family));
}

.dms-table-row-ctrl-col {
  width: 24px !important;
  min-width: 24px !important;
  max-width: 24px !important;
  background: transparent !important;
  text-align: center;
  vertical-align: middle !important;
}

.dms-table-cell-inner {
  display: flex;
  align-items: flex-start;
  min-height: 36px;
  padding: 9px 14px;
  box-sizing: border-box;
  cursor: text;
}

.dms-table-cell-inner[data-focused="true"] {
  box-shadow: inset 0 0 0 1.5px var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 5%, transparent);
}

.dms-table-cell-input {
  width: 100%;
  min-width: 60px;
  border: 0;
  outline: none;
  padding: 0;
  margin: 0;
  resize: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  line-height: 1.55;
  overflow: hidden;
}

.dms-table-col-menu-btn {
  position: absolute;
  top: 8px;
  right: 6px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  width: 20px;
  height: 20px;
  border-radius: var(--dsw-radius-xs);
  font-size: 11px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s, background-color 0.12s;
}

.dms-table thead th:hover .dms-table-col-menu-btn,
.dms-table-col-menu-btn[data-open="true"] {
  opacity: 1;
}

.dms-table-col-menu-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-table-add-col {
  flex: none;
  width: 22px;
  border: 0.5px dashed var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-size: 14px;
  cursor: pointer;
  opacity: 0.45;
  transition: opacity 0.14s, background-color 0.14s, color 0.14s;
}

.dms-table-wrap:hover .dms-table-add-col {
  opacity: 1;
}

.dms-table-add-col:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-table-add-row {
  display: block;
  width: calc(100% - 26px);
  margin-top: 4px;
  height: 24px;
  border: 0.5px dashed var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-family: inherit;
  font-size: 11.5px;
  cursor: pointer;
  opacity: 0.45;
  transition: opacity 0.14s, background-color 0.14s, color 0.14s;
}

.dms-table-wrap:hover .dms-table-add-row {
  opacity: 1;
}

.dms-table-add-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

/* Live Split Equation Editor */
.dms-math-editor {
  margin: 6px 12px 10px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 45%, transparent);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

.dms-math-preview-box {
  padding: 10px 14px;
  background: var(--dsw-alias-bg-module-platform);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  min-height: 44px;
}

.dms-math-src-box {
  padding: 8px 12px;
}

/* Visual Frontmatter Properties Card (Notion Page Properties) */
.dms-fm-card {
  margin: 4px 12px 12px;
  padding: 8px 12px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  font-size: 12.5px;
}

.dms-fm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
}

.dms-fm-rows {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dms-fm-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dms-fm-key {
  width: 110px;
  flex: none;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  padding: 3px 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: var(--ds-font-family-code);
  font-size: 11.5px;
  outline: none;
}

.dms-fm-key:focus,
.dms-fm-val:focus {
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-state-business-primary);
}

.dms-fm-val {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  padding: 3px 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  outline: none;
}

.dms-fm-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  flex: 1 1 auto;
  min-width: 0;
}

.dms-fm-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11.5px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-state-business-primary);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, transparent);
}

.dms-fm-tag button {
  border: 0;
  background: transparent;
  color: inherit;
  padding: 0;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
}

.dms-fm-tag-input {
  width: 84px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 11.5px;
  padding: 2px 4px;
}

/* GitHub-style Safe HTML Block */
.dms-html-block {
  padding: 2px 12px;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
  font-size: var(--dsh-content-font-size, 15px);
  line-height: 1.65;
  overflow-wrap: break-word;
}

.dms-html-block p {
  margin: 6px 0;
}

.dms-html-block h1,
.dms-html-block h2,
.dms-html-block h3,
.dms-html-block h4,
.dms-html-block h5,
.dms-html-block h6 {
  margin: 12px 0 8px;
  font-weight: 650;
  line-height: 1.3;
  color: var(--dsw-alias-label-primary);
}

.dms-html-block h1 { font-size: 1.7em; }
.dms-html-block h2 { font-size: 1.4em; }
.dms-html-block h3 { font-size: 1.18em; }

.dms-html-block a {
  color: var(--dsw-alias-link);
  text-decoration: none;
}

.dms-html-block a:hover {
  text-decoration: underline;
}

.dms-html-block img {
  max-width: 100%;
  height: auto;
  vertical-align: middle;
  border-radius: var(--dsw-radius-sm);
}

.dms-html-block a > img {
  display: inline-block;
  margin: 2px 3px;
  border-radius: var(--dsw-radius-xs);
}

.dms-html-block kbd {
  display: inline-block;
  padding: 1px 5px;
  font-family: var(--ds-font-family-code);
  font-size: 0.85em;
  line-height: 1.3;
  border-radius: var(--dsw-radius-xs);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  box-shadow: inset 0 -1px 0 var(--dsw-alias-border-l2);
}

.dms-html-block code {
  padding: 1px 5px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-markdown-inline-code, color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent));
  font-family: var(--ds-font-family-code);
  font-size: 0.9em;
}

.dms-html-block details {
  margin: 6px 0;
  padding: 8px 12px;
  border-radius: var(--dsw-radius-sm);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2.5%, transparent);
}

.dms-html-block summary {
  cursor: pointer;
  font-weight: 550;
  color: var(--dsw-alias-label-primary);
}

.dms-html-block table {
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0;
  font-size: 13.5px;
}

.dms-html-block th,
.dms-html-block td {
  padding: 6px 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
}

.dms-html-block th {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
  font-weight: 600;
}

.dms-html-md-inline {
  display: inline-block;
  max-width: 100%;
  vertical-align: middle;
}

.dms-html-md-inline .dms-prose-chunk [data-document-markdown] {
  padding: 0;
}

.dms-html-md-inline .dms-prose-chunk [data-document-markdown] > :first-child {
  margin-top: 0;
}

.dms-html-md-inline .dms-prose-chunk [data-document-markdown] > :last-child {
  margin-bottom: 0;
}

.dms-html-md-inline .dms-prose-chunk p {
  margin: 0;
}

.dms-html-comment-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 12px;
  padding: 4px 10px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2.5%, transparent);
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 1.45;
  opacity: 0.72;
  transition: opacity 0.14s ease, border-color 0.14s ease, background-color 0.14s ease;
}

.dms-html-comment-pill:hover {
  opacity: 1;
  border-color: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);
}

.dms-html-comment-badge {
  flex: none;
  font-family: var(--dsw-font-family);
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
}

.dms-html-comment-preview {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dms-prose-chunk {
  min-width: 0;
}

.dms-prose-chunk [data-document-markdown] {
  padding: 2px 12px;
}

.dms-prose-chunk [data-document-markdown] > :first-child {
  margin-top: 4px;
}

.dms-prose-chunk [data-document-markdown] > :last-child {
  margin-bottom: 4px;
}

.dms-block-item[data-editable="true"] .task-list-item input[type="checkbox"] {
  pointer-events: auto;
  cursor: pointer;
  accent-color: var(--dsw-alias-brand-primary);
}

.dms-append-zone {
  margin: 12px 12px 4px;
  padding: 12px 14px;
  min-height: 44px;
  border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-tertiary);
  font-size: 12.5px;
  cursor: text;
  opacity: 0.45;
  transition: opacity 0.15s, background-color 0.15s;
}

.dms-append-zone:hover {
  opacity: 1;
  background: var(--dsw-alias-interactive-bg-hover);
}

/* ---------------------------------------------------------------------------
 * Generic Toolview & Fence Bridge Cards
 * ------------------------------------------------------------------------- */
.dms-tool-wrap {
  margin: 8px 12px 12px;
  min-width: 0;
  border-radius: var(--dsw-radius-md);
}

.dms-tool-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
  padding: 0 2px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.dms-tool-bar-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}

.dms-tool-bar-right {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

.dms-tool-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10.5px;
  font-family: var(--ds-font-family-code);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.dms-tool-src-link {
  border: 0;
  background: transparent;
  padding: 0;
  color: var(--dsw-alias-link);
  font-size: 11px;
  font-family: var(--ds-font-family-code);
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 240px;
}

.dms-tool-src-link:hover {
  text-decoration: underline;
}

.dms-tool-mini-btn {
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 11px;
  line-height: 1.35;
  padding: 1px 7px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
}

.dms-tool-mini-btn:hover {
  border-color: var(--dsw-alias-state-business-primary);
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-plugin-off-card {
  margin: 8px 12px 12px;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px dashed var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.45;
}

.dms-plugin-off-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.dms-plugin-off-info {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex-wrap: wrap;
}

.dms-plugin-off-title {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dms-plugin-off-sub {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.dms-tool-collapsed,
.dms-tool-placeholder {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-module-platform);
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
  white-space: normal;
}

.dms-tool-diag {
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 45%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, var(--dsw-alias-bg-base));
  font-size: 12px;
  line-height: 1.5;
  white-space: normal;
  color: var(--dsw-alias-label-primary);
}

.dms-code-pre {
  margin: 8px 0 0;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-markdown-code-block, var(--dsw-alias-bg-module-platform));
  border: 0.5px solid var(--dsw-alias-border-l2);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 1.5;
  overflow: auto;
  max-height: 360px;
  white-space: pre;
}

.dms-center-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 100%;
  padding: 24px;
  font-size: 13px;
  white-space: normal;
  color: var(--dsw-alias-label-secondary);
  text-align: center;
}

/* ---------------------------------------------------------------------------
 * Chat Assistant Action Button (matches native 28x28 MessageIconActions)
 * ------------------------------------------------------------------------- */
.dms-chat-save-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(28px + var(--dsh-content-font-delta, 0px));
  height: calc(28px + var(--dsh-content-font-delta, 0px));
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: background-color 0.14s, color 0.14s;
}

.dms-chat-save-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

/* ---------------------------------------------------------------------------
 * Floating Tab Hover Path Tooltip (rendered in shell.overlay)
 * ------------------------------------------------------------------------- */
.dms-tab-tooltip {
  position: fixed;
  z-index: 9999;
  pointer-events: none;
  max-width: min(560px, calc(100vw - 24px));
  padding: 5px 10px;
  border-radius: var(--dsw-radius-sm);
  border: 0;
  background: var(--dsw-alias-tooltip-bg);
  color: var(--dsw-alias-tooltip-label);
  box-shadow: var(--dsw-elevation-soft);
  font-family: var(--ds-font-family-code);
  font-size: 11.5px;
  line-height: 1.4;
  word-break: break-all;
}

.dms-tab-tooltip-dir {
  color: var(--dsw-alias-hovercard-label-tertiary, var(--dsw-alias-tooltip-label));
  opacity: 0.8;
}

.dms-tab-tooltip-name {
  color: var(--dsw-alias-tooltip-label);
  font-weight: 600;
}

/* ---------------------------------------------------------------------------
 * Save-to-Note Turn Picker Modal (rendered in shell.overlay, native DSH tokens)
 * ------------------------------------------------------------------------- */
@keyframes dms-modal-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dms-modal-mask {
  position: fixed;
  inset: 0;
  z-index: 9500;
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  box-sizing: border-box;
  font-family: var(--dsw-font-family);
}

.dms-modal-backdrop {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  backdrop-filter: var(--dsw-mask-blur);
}

.dms-modal-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1);
  animation: dms-modal-enter var(--ds-transition-duration, 0.2s) var(--ds-ease-in-out, ease);
}

.dms-modal {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: min(760px, 100%);
  max-height: min(820px, 100%);
  border: 0;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  overflow: hidden;
  outline: none;
  animation: dms-modal-enter var(--ds-transition-duration, 0.2s) var(--ds-ease-in-out, ease);
  /* Elevated modal surface uses the l2 scrollbar pair (ui-theme scrollbar.css) */
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dms-modal .dms-banner {
  flex: none;
  padding: 10px 24px;
}

.dms-modal-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 16px 14px 24px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dms-modal-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dms-modal-sub {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dms-modal-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease, color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-modal-close:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-modal-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dms-modal-presets {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 12px 24px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dms-modal-preset-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: 28px;
  padding: 0 12px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsh-button-outline-color, var(--dsw-alias-border-l3));
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease, color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-modal-preset-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-modal-preset-btn[data-active="true"] {
  background: var(--dsw-alias-button-ghost-active-fill, var(--dsw-alias-interactive-bg-active));
  color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-button-ghost-active-border, var(--dsw-alias-border-selected));
}

.dms-modal-preset-btn[data-active="true"]:hover:not(:disabled) {
  background: var(--dsw-alias-button-ghost-active-hover, var(--dsw-alias-interactive-bg-active));
}

.dms-modal-preset-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dms-modal-list {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 18px 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dms-modal-list .dms-center-state {
  min-height: 200px;
  height: auto;
  flex: 1 0 auto;
}

.dms-turn-card {
  flex: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
  transition: border-color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-turn-card[data-focused="true"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 45%, var(--dsw-alias-border-l3));
}

.dms-turn-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 16px;
  background: var(--dsw-alias-bg-module-platform);
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dms-turn-card[data-collapsed="true"] .dms-turn-head {
  border-bottom: 0;
}

.dms-turn-head label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  cursor: pointer;
}

.dms-turn-head-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dms-turn-count {
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
}

.dms-turn-collapse-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease, color var(--ds-transition-duration-fast, 0.1s) ease, transform var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-turn-collapse-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-turn-collapse-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dms-turn-collapse-btn svg {
  transition: transform var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-turn-card[data-collapsed="true"] .dms-turn-collapse-btn svg {
  transform: rotate(-90deg);
}

.dms-turn-items {
  display: flex;
  flex-direction: column;
}

.dms-turn-item {
  flex: none;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-turn-item:last-child {
  border-bottom: 0;
}

.dms-turn-item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-modal input[type="checkbox"] {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}

.dms-modal input[type="checkbox"]:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dms-turn-item input[type="checkbox"] {
  margin-top: 2px;
}

.dms-turn-item-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  flex: 1 1 auto;
}

.dms-turn-item-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 12px;
  line-height: 18px;
}

.dms-turn-item-hint {
  color: var(--dsw-alias-label-tertiary);
}

.dms-turn-item-chars {
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  margin-left: auto;
}

.dms-role-tag {
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  border: 0;
  border-radius: 999px;
  font-size: 11px;
  line-height: 17px;
  font-weight: 500;
  white-space: nowrap;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}

.dms-role-tag[data-kind="user"] {
  color: var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
}

.dms-role-tag[data-kind="tool-card"] {
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);
}

.dms-turn-item-preview {
  font-size: 13px;
  line-height: 1.55;
  color: var(--dsw-alias-label-primary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.dms-modal-foot {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 24px 20px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dms-modal-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.dms-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

.dms-input {
  box-sizing: border-box;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid var(--dsw-alias-border-l4);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13.5px;
  line-height: 20px;
  outline: none;
  transition: border-color var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-input::placeholder {
  color: var(--dsw-alias-label-caption);
}

.dms-input:focus {
  border-color: var(--dsw-alias-state-business-primary);
}

.dms-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dms-modal-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.dms-modal-seg {
  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 2px;
  padding: 3px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-modal-seg-indicator {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc((100% - 6px - 2px * (var(--dms-seg-count, 2) - 1)) / var(--dms-seg-count, 2));
  height: calc(100% - 6px);
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-elevation-soft);
  transform: translateX(calc(var(--dms-seg-index, 0) * (100% + 2px)));
  transition: transform 160ms ease;
  pointer-events: none;
}

.dms-modal-seg-tab {
  box-sizing: border-box;
  position: relative;
  z-index: 1;
  height: 30px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 120ms ease;
}

.dms-modal-seg-tab[aria-pressed="true"],
.dms-modal-seg-tab:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary);
}

.dms-modal-seg-tab:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

.dms-modal-btn-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  margin-left: auto;
}

.dms-modal-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: var(--dsw-radius-md);
  font-family: inherit;
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease, opacity var(--ds-transition-duration-fast, 0.1s) ease;
}

.dms-modal-btn:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.dms-modal-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dms-modal-btn[data-variant="outline"] {
  border: 0.5px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsh-button-outline-color, var(--dsw-alias-border-l3));
}

.dms-modal-btn[data-variant="outline"]:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dms-modal-btn[data-variant="primary"] {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

.dms-modal-btn[data-variant="primary"]:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover);
}

.dms-check-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

@media (max-width: 600px) {
  .dms-modal-mask {
    padding: max(12px, var(--dsh-frame-overlay-top, 12px)) 12px;
  }
  .dms-modal-head {
    padding: 16px 14px 12px 16px;
  }
  .dms-modal-presets {
    padding: 10px 16px;
  }
  .dms-modal-list {
    padding: 12px 12px 12px 16px;
  }
  .dms-modal-foot {
    padding: 14px 16px 16px;
  }
  .dms-modal-form-grid {
    grid-template-columns: 1fr;
  }
}

/* ---------------------------------------------------------------------------
 * Plugin Settings Panel (plugins.bundle.config)
 * ------------------------------------------------------------------------- */
.dms-cfg-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--dsw-radius-lg, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-module-platform));
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
}

.dms-cfg-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.dms-cfg-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary);
}

.dms-cfg-desc {
  margin: 3px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}

.dms-cfg-head-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dms-cfg-status {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.dms-cfg-status[data-tone="error"] {
  color: var(--dsw-alias-state-error-primary);
}

.dms-cfg-status[data-tone="ok"] {
  color: var(--dsw-alias-state-success-primary);
}

.dms-cfg-presets {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dms-cfg-preset-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
  margin-right: 2px;
}

.dms-cfg-preset-btn {
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.14s, border-color 0.14s, color 0.14s;
}

.dms-cfg-preset-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dms-cfg-preset-btn[data-active="true"] {
  border-color: var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dms-cfg-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dms-cfg-section-title {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-label-tertiary);
}

.dms-cfg-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 10px;
  border-radius: var(--dsw-radius-md, 8px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2.2%, transparent);
  transition: opacity 0.14s;
}

.dms-cfg-row[data-disabled="true"] {
  opacity: 0.48;
}

.dms-cfg-row-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 220px;
}

.dms-cfg-row-label {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary);
}

.dms-cfg-row-desc {
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--dsw-alias-label-tertiary);
}

.dms-cfg-row-ctrl {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dms-cfg-range {
  width: 120px;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}

.dms-cfg-num {
  width: 66px;
  height: 28px;
  padding: 0 7px;
  box-sizing: border-box;
  border-radius: var(--dsw-radius-sm, 6px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dms-cfg-num:focus {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary);
}

.dms-cfg-unit {
  min-width: 28px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.dms-cfg-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.35));
  cursor: pointer;
  transition: background-color 0.16s ease;
  box-sizing: border-box;
}

.dms-cfg-switch[aria-checked="true"] {
  background: var(--dsw-alias-state-business-primary);
}

.dms-cfg-switch-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
  transform: translateX(0);
  transition: transform 0.16s ease;
}

.dms-cfg-switch[aria-checked="true"] .dms-cfg-switch-thumb {
  transform: translateX(16px);
}

@media (max-width: 600px) {
  .dms-cfg-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  .dms-cfg-row-ctrl {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dms-modal-backdrop::after,
  .dms-modal,
  .dms-modal-seg-indicator,
  .dms-modal-seg-tab,
  .dms-turn-collapse-btn svg {
    animation: none;
    transition: none;
  }
}
`;

    // -----------------------------------------------------------------------
    // Pure helpers
    // -----------------------------------------------------------------------
    function readPref(key, fallback) {
      try {
        const val = window.localStorage.getItem(key);
        return val === null ? fallback : val;
      } catch {
        return fallback;
      }
    }

    function writePref(key, value) {
      try {
        window.localStorage.setItem(key, String(value));
      } catch {
        // ignore storage errors
      }
    }

    function parseSessionFileAddress(address) {
      const prefix = 'dsh-resource://file/';
      if (typeof address !== 'string' || !address.startsWith(prefix)) return null;
      const body = address.slice(prefix.length).split(/[?#]/)[0];
      if (body.startsWith('session/')) {
        const rest = body.slice('session/'.length);
        const slash = rest.indexOf('/');
        if (slash === -1) return null;
        try {
          const sessionId = decodeURIComponent(rest.slice(0, slash));
          const rawPath = rest.slice(slash + 1);
          const decodedPath = rawPath.split('/').map((seg) => decodeURIComponent(seg)).join('/');
          return { scope: 'session', sessionId, path: decodedPath };
        } catch {
          return null;
        }
      }
      if (body.startsWith('absolute/')) {
        try {
          const rawPath = body.slice('absolute/'.length);
          const decoded = rawPath.split('/').map((seg) => decodeURIComponent(seg)).join('/');
          const isWin = /^[A-Za-z]:\//.test(decoded);
          const pathVal = isWin || decoded.startsWith('//') ? decoded : `/${decoded}`;
          return { scope: 'absolute', path: pathVal };
        } catch {
          return null;
        }
      }
      return null;
    }

    function hashString(str) {
      let h1 = 2166136261;
      for (let i = 0; i < str.length; i += 1) {
        h1 ^= str.charCodeAt(i);
        h1 = Math.imul(h1, 16777619);
      }
      return (h1 >>> 0).toString(36);
    }

    function buildSessionFileAddress(sessionId, filePath) {
      const encodeSeg = (seg) => encodeURIComponent(seg).replace(/%3A/gi, ':');
      const normalized = String(filePath || '').replace(/\\/g, '/').replace(/^(?:\.\/)+/, '');
      const encodedPath = normalized.split('/').map(encodeSeg).join('/');
      return `dsh-resource://file/session/${encodeSeg(sessionId)}/${encodedPath}`;
    }

    function resolveRelativePath(baseFilePath, relSrc) {
      if (!relSrc) return relSrc;
      const normSrc = String(relSrc).replace(/\\/g, '/');
      if (/^[A-Za-z]:\//.test(normSrc) || normSrc.startsWith('/')) return normSrc;
      const normBase = String(baseFilePath || '').replace(/\\/g, '/');
      const idx = normBase.lastIndexOf('/');
      const dir = idx === -1 ? '' : normBase.slice(0, idx);
      const parts = (dir ? dir.split('/') : []).concat(normSrc.split('/'));
      const out = [];
      for (const p of parts) {
        if (!p || p === '.') continue;
        if (p === '..' && out.length > 0 && out[out.length - 1] !== '..') out.pop();
        else out.push(p);
      }
      if (normBase.startsWith('/') && !out[0]?.endsWith(':')) return `/${out.join('/')}`;
      return out.join('/');
    }

    function resolveLocalMediaUrl(docPath, destination) {
      const raw = String(destination || '').trim();
      if (!raw) return null;
      if (/^https?:\/\//i.test(raw)) return raw;
      if (/^data:image\/(?:png|jpeg|jpg|gif|webp);base64,/i.test(raw)) return raw;
      // Reject javascript:, vbscript:, file:, etc.
      const windowsDrive = /^[A-Za-z]:[/\\]/.test(raw);
      if (!windowsDrive && /^[a-z][a-z\d+.-]*:/i.test(raw)) return null;
      let cleanPath = raw.split(/[?#]/)[0];
      try { cleanPath = decodeURIComponent(cleanPath); } catch { return null; }
      const absPath = resolveRelativePath(docPath, cleanPath);
      if (!absPath) return null;
      const isAbs = absPath.startsWith('/') || /^[A-Za-z]:[/\\]/.test(absPath);
      if (!isAbs) return null;
      try {
        return new URL(`api/file?path=${encodeURIComponent(absPath)}`, document.baseURI).href;
      } catch {
        return null;
      }
    }

    function splitDisplayPath(fullPath) {
      const str = String(fullPath || '');
      const cut = Math.max(str.lastIndexOf('/'), str.lastIndexOf('\\'));
      if (cut === -1) return { dir: '', name: str };
      return { dir: str.slice(0, cut + 1), name: str.slice(cut + 1) };
    }

    async function apiFetch(subPath, options = {}) {
      const res = await fetch(`${API_BASE}${subPath}`, {
        credentials: 'same-origin',
        headers: {
          'content-type': 'application/json',
          ...(options.headers || {}),
        },
        ...options,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.code = data?.code;
        err.data = data;
        throw err;
      }
      return data;
    }

    function parseFenceAttrs(metaString) {
      const attrs = {};
      if (!metaString) return attrs;
      const re = /([a-zA-Z_][\w-]*)(?:=(?:"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'|([^\s]+)))?/g;
      let m;
      while ((m = re.exec(metaString)) !== null) {
        const key = m[1];
        const raw = m[2] ?? m[3] ?? m[4];
        attrs[key] = raw === undefined ? true : raw.replace(/\\(["'\\])/g, '$1');
      }
      return attrs;
    }

    function collectReferenceDefinitions(markdown) {
      const defs = [];
      const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
      let inFence = false;
      let fenceChar = '';
      let fenceLen = 0;
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        const fm = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
        if (fm) {
          if (!inFence) {
            inFence = true;
            fenceChar = fm[1][0];
            fenceLen = fm[1].length;
          } else if (fm[1][0] === fenceChar && fm[1].length >= fenceLen && fm[2].trim() === '') {
            inFence = false;
          }
          continue;
        }
        if (inFence) continue;
        if (/^\s*\[[^\]]+\]:\s+\S/.test(line)) {
          defs.push(line);
        }
      }
      return defs;
    }

    /**
     * CommonMark Type-2 HTML comment block scanner.
     * Consumes one or more consecutive pure `<!-- ... -->` comment blocks
     * (including multi-line comments with internal blank lines).
     * Returns the exclusive `endLine`, or `-1` if `startIdx` has trailing prose
     * after `-->` on the opening line (so inline stripping handles it instead).
     */
    function consumeHtmlCommentBlock(lines, startIdx) {
      if (!lines[startIdx] || !/^ {0,3}<!--/.test(lines[startIdx])) return -1;
      let cur = startIdx;
      let consumedAny = false;
      while (cur < lines.length) {
        const line = lines[cur];
        if (!/^ {0,3}<!--/.test(line)) break;
        let scanLine = cur;
        let pos = line.indexOf('<!--') + 4;
        let closed = false;
        let hasTrailingProse = false;
        while (scanLine < lines.length) {
          const s = lines[scanLine];
          const closeIdx = s.indexOf('-->', pos);
          if (closeIdx === -1) {
            scanLine += 1;
            pos = 0;
            continue;
          }
          // Closed at closeIdx; inspect remainder of this line
          let rem = s.slice(closeIdx + 3).trim();
          let continueNextLine = false;
          while (rem.startsWith('<!--')) {
            const nextClose = rem.indexOf('-->', 4);
            if (nextClose === -1) {
              continueNextLine = true;
              break;
            }
            rem = rem.slice(nextClose + 3).trim();
          }
          if (continueNextLine) {
            scanLine += 1;
            pos = 0;
            continue;
          }
          if (rem.length > 0) {
            hasTrailingProse = true;
          }
          closed = true;
          break;
        }
        if (hasTrailingProse) {
          return consumedAny ? cur : -1;
        }
        if (!closed) {
          // Unclosed HTML comment extends to EOF per CommonMark Type 2
          return lines.length;
        }
        cur = scanLine + 1;
        consumedAny = true;
      }
      return consumedAny ? cur : -1;
    }

    /**
     * Strip inline HTML comments (`<!-- ... -->`) from prose markdown before
     * handing it to DSH's native MarkdownBody (which escapes raw HTML as text),
     * while preserving escaped `\<!--` and inline code spans of any backtick length.
     */
    function stripInlineHtmlComments(text) {
      const src = String(text || '');
      if (!src.includes('<!--')) return src;
      let out = '';
      let i = 0;
      const len = src.length;
      while (i < len) {
        const ch = src[i];
        if (ch === '\\' && i + 1 < len) {
          out += src.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (ch === '`') {
          let tickEnd = i;
          while (tickEnd < len && src[tickEnd] === '`') tickEnd += 1;
          const tickLen = tickEnd - i;
          const delim = src.slice(i, tickEnd);
          let search = tickEnd;
          let matchIdx = -1;
          while (search < len) {
            const cand = src.indexOf(delim, search);
            if (cand === -1) break;
            const prevIsTick = cand > 0 && src[cand - 1] === '`';
            const nextIsTick = cand + tickLen < len && src[cand + tickLen] === '`';
            if (!prevIsTick && !nextIsTick) {
              matchIdx = cand;
              break;
            }
            search = cand + 1;
          }
          if (matchIdx !== -1) {
            out += src.slice(i, matchIdx + tickLen);
            i = matchIdx + tickLen;
          } else {
            out += delim;
            i = tickEnd;
          }
          continue;
        }
        if (ch === '<' && src.startsWith('<!--', i)) {
          const closeIdx = src.indexOf('-->', i + 4);
          if (closeIdx !== -1) {
            i = closeIdx + 3;
            continue;
          }
        }
        out += ch;
        i += 1;
      }
      return out;
    }

    /**
     * Lossless top-level Markdown block parser for BOTH Obsidian-style Live Preview
     * and VSCode-style line-anchored Split scroll sync.
     * Every block stores exact 0-based [startLine, endLine) into `lines`.
     */
    function parseMarkdownBlocks(markdown, chatFenceLangs, interactive) {
      const normalized = String(markdown || '').replace(/\r\n/g, '\n');
      const lines = normalized.split('\n');
      const blocks = [];
      let i = 0;

      // Leading YAML frontmatter
      if (lines[0] && /^\uFEFF?---[ \t]*$/.test(lines[0])) {
        let fmEnd = -1;
        for (let k = 1; k < lines.length; k += 1) {
          if (/^(?:---|\.\.\.)[ \t]*$/.test(lines[k])) {
            fmEnd = k;
            break;
          }
        }
        if (fmEnd !== -1) {
          blocks.push({
            kind: 'prose',
            subkind: 'frontmatter',
            isFirst: true,
            startLine: 0,
            endLine: fmEnd + 1,
            raw: lines.slice(0, fmEnd + 1).join('\n'),
          });
          i = fmEnd + 1;
        }
      }

      const isBlank = (s) => s === undefined || /^[ \t]*$/.test(s);
      const isHeading = (s) => /^ {0,3}#{1,6}(?:[ \t]+|$)/.test(s);
      const isHr = (s) => /^ {0,3}(?:(?:-[ \t]*){3,}|(?:\*[ \t]*){3,}|(?:_[ \t]*){3,})$/.test(s);
      const isFenceOpen = (s) => /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(s);
      const isMathBlockStart = (s) => /^ {0,3}\$\$/.test(s);
      const isQuoteLine = (s) => /^ {0,3}>/.test(s);
      const isListStart = (s) => /^ {0,3}(?:[-*+]|\d{1,9}[.)])[ \t]+/.test(s);
      const HTML_BLOCK_TAG_RE = /^ {0,3}<(p|div|h[1-6]|img|a|table|details|center|figure|picture|blockquote|ul|ol|dl|hr|br)(?=[\s/>]|$)/i;
      const HTML_CONTAINER_TAGS = new Set(['details', 'table', 'div', 'figure', 'picture', 'blockquote', 'ul', 'ol', 'dl', 'center', 'p']);
      const isHtmlBlockStart = (s) => HTML_BLOCK_TAG_RE.exec(s);
      const isHtmlCommentBlockStart = (idx) => consumeHtmlCommentBlock(lines, idx) !== -1;
      const isTableStart = (idx) => {
        if (idx + 1 >= lines.length) return false;
        const a = lines[idx];
        const b = lines[idx + 1];
        return a.includes('|') && /^ {0,3}\|?[ \t]*:?-{2,}:?[ \t]*(?:\|[ \t]*:?-{2,}:?[ \t]*)+\|?[ \t]*$/.test(b);
      };

      while (i < lines.length) {
        if (isBlank(lines[i])) {
          i += 1;
          continue;
        }

        const start = i;
        const line = lines[i];

        // 1. Fenced code block (ordinary, generic dsh-tool:<name>, or chat-fence)
        const fence = isFenceOpen(line);
        if (fence) {
          const fenceChar = fence[1][0];
          const fenceLen = fence[1].length;
          const info = fence[2].trim();
          let closeIdx = lines.length;
          for (let j = i + 1; j < lines.length; j += 1) {
            const cm = lines[j].match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
            if (cm && cm[1][0] === fenceChar && cm[1].length >= fenceLen) {
              closeIdx = j;
              break;
            }
          }
          const endLine = closeIdx < lines.length ? closeIdx + 1 : lines.length;
          const bodyText = lines.slice(i + 1, closeIdx).join('\n');
          const raw = lines.slice(start, endLine).join('\n');
          const spaceIdx = info.search(/\s/);
          const langToken = spaceIdx === -1 ? info : info.slice(0, spaceIdx);
          const metaStr = spaceIdx === -1 ? '' : info.slice(spaceIdx + 1).trim();
          const langLower = langToken.toLowerCase();

          let toolName = null;
          if (langLower.startsWith('dsh-tool:')) {
            toolName = langToken.slice('dsh-tool:'.length).trim();
          }

          if (toolName) {
            const attrs = parseFenceAttrs(metaStr);
            blocks.push({
              kind: 'dsh-tool',
              toolName,
              src: typeof attrs.src === 'string' ? attrs.src : undefined,
              title: typeof attrs.title === 'string' ? attrs.title : undefined,
              collapsedByDefault: attrs.collapsed === true || attrs.collapsed === 'true',
              inlineCode: bodyText,
              attrs,
              startLine: start,
              endLine,
              raw,
            });
          } else if (langLower && chatFenceLangs.has(langLower)) {
            blocks.push({
              kind: 'chat-fence',
              lang: langLower,
              meta: metaStr || undefined,
              code: bodyText,
              startLine: start,
              endLine,
              raw,
            });
          } else {
            blocks.push({
              kind: 'prose',
              subkind: 'fence',
              isFirst: start === 0,
              startLine: start,
              endLine,
              raw,
            });
          }
          i = endLine;
          continue;
        }

        // 2. Display math $$ ... $$
        if (isMathBlockStart(line)) {
          let end = i + 1;
          const trimmed = line.trim();
          const closedOnSameLine = trimmed.length > 2 && trimmed.endsWith('$$');
          if (!closedOnSameLine) {
            while (end < lines.length) {
              if (lines[end].trim().endsWith('$$')) {
                end += 1;
                break;
              }
              end += 1;
            }
          }
          blocks.push({
            kind: 'prose',
            subkind: 'math',
            isFirst: start === 0,
            startLine: start,
            endLine: end,
            raw: lines.slice(start, end).join('\n'),
          });
          i = end;
          continue;
        }

        // 3. ATX Heading
        if (isHeading(line)) {
          blocks.push({
            kind: 'prose',
            subkind: 'heading',
            isFirst: start === 0,
            startLine: start,
            endLine: start + 1,
            raw: line,
          });
          i = start + 1;
          continue;
        }

        // 4. Thematic break
        if (isHr(line)) {
          blocks.push({
            kind: 'prose',
            subkind: 'hr',
            isFirst: start === 0,
            startLine: start,
            endLine: start + 1,
            raw: line,
          });
          i = start + 1;
          continue;
        }

        // 4a. HTML comment block (<!-- ... -->)
        const htmlCommentEnd = consumeHtmlCommentBlock(lines, i);
        if (htmlCommentEnd !== -1) {
          blocks.push({
            kind: 'prose',
            subkind: 'comment',
            isFirst: start === 0,
            startLine: start,
            endLine: htmlCommentEnd,
            raw: lines.slice(start, htmlCommentEnd).join('\n'),
          });
          i = htmlCommentEnd;
          continue;
        }

        // 4b. Safe GitHub HTML block (<p align="center">, <h1 align="center">, <img ...>, <details>, <table>, etc.)
        const htmlStart = isHtmlBlockStart(line);
        if (htmlStart) {
          const tag = htmlStart[1].toLowerCase();
          let end = i + 1;
          if (HTML_CONTAINER_TAGS.has(tag)) {
            const openRe = new RegExp(`<${tag}(?=[\\s/>]|$)`, 'gi');
            const closeRe = new RegExp(`</${tag}\\s*>`, 'gi');
            let depth = (line.match(openRe) || []).length - (line.match(closeRe) || []).length;
            const maxScan = Math.min(lines.length, i + 120);
            while (depth > 0 && end < maxScan) {
              const l = lines[end];
              depth += (l.match(openRe) || []).length - (l.match(closeRe) || []).length;
              end += 1;
            }
          } else {
            // Single-tag or void-tag HTML block (e.g. <h1>...</h1> or multi-line <img ...>)
            while (end < lines.length && !isBlank(lines[end]) && !isHeading(lines[end]) && !isFenceOpen(lines[end])) {
              if (end === i + 1 && (line.includes(`</${tag}>`) || (tag === 'img' || tag === 'hr' || tag === 'br') && line.includes('>'))) {
                break;
              }
              end += 1;
            }
          }
          blocks.push({
            kind: 'prose',
            subkind: 'html',
            isFirst: start === 0,
            startLine: start,
            endLine: end,
            raw: lines.slice(start, end).join('\n'),
          });
          i = end;
          continue;
        }

        // 5. GFM Table
        if (isTableStart(i)) {
          let end = i + 2;
          while (end < lines.length && !isBlank(lines[end]) && lines[end].includes('|')) {
            end += 1;
          }
          blocks.push({
            kind: 'prose',
            subkind: 'table',
            isFirst: start === 0,
            startLine: start,
            endLine: end,
            raw: lines.slice(start, end).join('\n'),
          });
          i = end;
          continue;
        }

        // 6. Blockquote
        if (isQuoteLine(line)) {
          let end = i + 1;
          while (end < lines.length && !isBlank(lines[end]) && (isQuoteLine(lines[end]) || !isHeading(lines[end]))) {
            if (isFenceOpen(lines[end])) break;
            end += 1;
          }
          blocks.push({
            kind: 'prose',
            subkind: 'quote',
            isFirst: start === 0,
            startLine: start,
            endLine: end,
            raw: lines.slice(start, end).join('\n'),
          });
          i = end;
          continue;
        }

        // 7. List block (supports loose lists & indented continuations)
        if (isListStart(line)) {
          let end = i + 1;
          while (end < lines.length) {
            if (isBlank(lines[end])) {
              let peek = end + 1;
              while (peek < lines.length && isBlank(lines[peek])) peek += 1;
              if (peek < lines.length && (isListStart(lines[peek]) || /^ {2,}|\t/.test(lines[peek]))) {
                end = peek;
                continue;
              }
              break;
            }
            if (isHeading(lines[end]) || isHr(lines[end]) || isFenceOpen(lines[end])) break;
            end += 1;
          }
          blocks.push({
            kind: 'prose',
            subkind: 'list',
            isFirst: start === 0,
            startLine: start,
            endLine: end,
            raw: lines.slice(start, end).join('\n'),
          });
          i = end;
          continue;
        }

        // 8. Paragraph
        let end = i + 1;
        while (
          end < lines.length
          && !isBlank(lines[end])
          && !isHeading(lines[end])
          && !isHr(lines[end])
          && !isFenceOpen(lines[end])
          && !isMathBlockStart(lines[end])
          && !isHtmlCommentBlockStart(end)
          && !isHtmlBlockStart(lines[end])
          && !isQuoteLine(lines[end])
          && !isListStart(lines[end])
          && !isTableStart(end)
        ) {
          end += 1;
        }
        blocks.push({
          kind: 'prose',
          subkind: 'paragraph',
          isFirst: start === 0,
          startLine: start,
          endLine: end,
          raw: lines.slice(start, end).join('\n'),
        });
        i = end;
      }

      return blocks;
    }

    function replaceBlockLines(fullText, startLine, endLine, nextBlockRaw) {
      const lines = String(fullText || '').replace(/\r\n/g, '\n').split('\n');
      const nextLines = String(nextBlockRaw ?? '').replace(/\r\n/g, '\n').split('\n');
      lines.splice(startLine, endLine - startLine, ...nextLines);
      return lines.join('\n');
    }

    function toggleTaskCheckboxInBlock(blockRaw, checkboxIndex) {
      const lines = String(blockRaw || '').split('\n');
      let seen = 0;
      for (let i = 0; i < lines.length; i += 1) {
        const m = lines[i].match(/^(\s*(?:[-*+]|\d+[.)])\s+\[)([ xX])(\].*)$/);
        if (m) {
          if (seen === checkboxIndex) {
            lines[i] = `${m[1]}${m[2] === ' ' ? 'x' : ' '}${m[3]}`;
            return lines.join('\n');
          }
          seen += 1;
        }
      }
      return blockRaw;
    }

    // -----------------------------------------------------------------------
    // Block mutation helpers (insert / delete / duplicate / move / convert)
    // -----------------------------------------------------------------------
    function joinBlocksClean(rawList) {
      return rawList
        .map((r) => String(r ?? '').replace(/^\n+|\n+$/g, ''))
        .filter((r) => r.length > 0)
        .join('\n\n')
        + (rawList.some((r) => String(r ?? '').trim().length > 0) ? '\n' : '');
    }

    function insertBlockAt(markdown, blocks, insertIndex, newBlockRaw) {
      if (blocks.length === 0) return `${newBlockRaw}\n`;
      const idx = Math.max(0, Math.min(blocks.length, insertIndex));
      const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
      const newLines = String(newBlockRaw ?? '').replace(/\r\n/g, '\n').split('\n');
      if (idx === 0) {
        const before = blocks[0].startLine;
        lines.splice(before, 0, ...newLines, '');
        return lines.join('\n');
      }
      if (idx >= blocks.length) {
        while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
        return `${lines.join('\n')}\n\n${newLines.join('\n')}\n`;
      }
      const pos = blocks[idx].startLine;
      lines.splice(pos, 0, ...newLines, '');
      return lines.join('\n');
    }

    function deleteBlockAt(markdown, blocks, index) {
      const blk = blocks[index];
      if (!blk) return markdown;
      const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
      let start = blk.startLine;
      let end = blk.endLine;
      // Cleanly eat one adjacent blank separator line so deletion doesn't leave triple blank lines
      if (end < lines.length && lines[end].trim() === '') {
        end += 1;
      } else if (start > 0 && lines[start - 1].trim() === '') {
        start -= 1;
      }
      lines.splice(start, end - start);
      return lines.join('\n');
    }

    function duplicateBlockAt(markdown, blocks, index) {
      const blk = blocks[index];
      if (!blk) return markdown;
      return insertBlockAt(markdown, blocks, index + 1, blk.raw);
    }

    function moveBlockOrder(blocks, fromIndex, toIndex) {
      if (fromIndex === toIndex || fromIndex < 0 || fromIndex >= blocks.length) return null;
      const raws = blocks.map((b) => b.raw);
      const [moved] = raws.splice(fromIndex, 1);
      const target = Math.max(0, Math.min(raws.length, toIndex));
      raws.splice(target, 0, moved);
      return joinBlocksClean(raws);
    }

    function stripBlockPrefix(raw) {
      const lines = String(raw || '').replace(/\r\n/g, '\n').split('\n');
      // If it's a fenced code block, unwrap it
      if (lines.length >= 2 && /^ {0,3}(`{3,}|~{3,})/.test(lines[0]) && /^ {0,3}(`{3,}|~{3,})\s*$/.test(lines[lines.length - 1])) {
        return lines.slice(1, -1).join('\n');
      }
      return lines
        .map((line) =>
          line
            .replace(/^ {0,3}#{1,6}[ \t]+/, '')
            .replace(/^ {0,3}>[ \t]?/, '')
            .replace(/^ {0,3}(?:[-*+]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?/, ''),
        )
        .join('\n');
    }

    function convertBlockKind(raw, targetKind) {
      const plain = stripBlockPrefix(raw);
      const lines = plain.split('\n');
      switch (targetKind) {
        case 'paragraph': return plain;
        case 'h1': return `# ${lines.join(' ').trim()}`;
        case 'h2': return `## ${lines.join(' ').trim()}`;
        case 'h3': return `### ${lines.join(' ').trim()}`;
        case 'ul': return lines.map((l) => `- ${l}`).join('\n');
        case 'ol': return lines.map((l, i) => `${i + 1}. ${l}`).join('\n');
        case 'todo': return lines.map((l) => `- [ ] ${l}`).join('\n');
        case 'quote': return lines.map((l) => `> ${l}`).join('\n');
        case 'code': return `\`\`\`\n${plain}\n\`\`\``;
        case 'math': return `$$\n${plain}\n$$`;
        default: return raw;
      }
    }

    function getVisualEditStyle(raw, subkind) {
      if (subkind === 'fence' || subkind === 'table' || subkind === 'frontmatter' || subkind === 'math' || subkind === 'html' || subkind === 'comment') {
        return 'code';
      }
      if (/^ {0,3}#[ \t]/.test(raw)) return 'h1';
      if (/^ {0,3}##[ \t]/.test(raw)) return 'h2';
      if (/^ {0,3}###[ \t]/.test(raw)) return 'h3';
      if (/^ {0,3}>/.test(raw)) return 'quote';
      return 'body';
    }

    // -----------------------------------------------------------------------
    // GFM Table Parser & Serializer (escape-safe \| and inline-code-safe)
    // -----------------------------------------------------------------------
    function splitGfmTableRow(line) {
      let s = String(line || '').trim();
      if (s.startsWith('|')) s = s.slice(1);
      if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
      const cells = [];
      let cur = '';
      let inCode = false;
      for (let i = 0; i < s.length; i += 1) {
        const ch = s[i];
        if (ch === '\\' && i + 1 < s.length) {
          if (s[i + 1] === '|') {
            cur += '|';
            i += 1;
            continue;
          }
          cur += ch;
          continue;
        }
        if (ch === '`') {
          inCode = !inCode;
          cur += ch;
          continue;
        }
        if (ch === '|' && !inCode) {
          cells.push(cur.trim());
          cur = '';
          continue;
        }
        cur += ch;
      }
      cells.push(cur.trim());
      return cells;
    }

    function escapeGfmTableCell(text) {
      const s = String(text ?? '').replace(/\r?\n/g, '<br>');
      let out = '';
      let inCode = false;
      for (let i = 0; i < s.length; i += 1) {
        const ch = s[i];
        if (ch === '`') inCode = !inCode;
        if (ch === '|' && !inCode && s[i - 1] !== '\\') {
          out += '\\|';
        } else {
          out += ch;
        }
      }
      return out.trim();
    }

    function parseGfmTable(raw) {
      const lines = String(raw || '').replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim().length > 0);
      if (lines.length < 2) return null;
      const headers = splitGfmTableRow(lines[0]);
      const sepCells = splitGfmTableRow(lines[1]);
      if (sepCells.length === 0 || !sepCells.every((c) => /^:?-{2,}:?$/.test(c))) return null;
      const colCount = Math.max(headers.length, sepCells.length);
      const normHeaders = Array.from({ length: colCount }, (_, i) => headers[i] ?? '');
      const alignments = Array.from({ length: colCount }, (_, i) => {
        const c = sepCells[i] || '---';
        const l = c.startsWith(':');
        const r = c.endsWith(':');
        if (l && r) return 'center';
        if (r) return 'right';
        if (l) return 'left';
        return null;
      });
      const rows = lines.slice(2).map((line) => {
        const cells = splitGfmTableRow(line);
        return Array.from({ length: colCount }, (_, i) => cells[i] ?? '');
      });
      return { headers: normHeaders, alignments, rows };
    }

    function serializeGfmTable(table) {
      const colCount = Math.max(1, table.headers.length);
      const headLine = `| ${Array.from({ length: colCount }, (_, i) => escapeGfmTableCell(table.headers[i])).join(' | ')} |`;
      const sepLine = `| ${Array.from({ length: colCount }, (_, i) => {
        const a = table.alignments[i];
        if (a === 'center') return ':---:';
        if (a === 'right') return '---:';
        if (a === 'left') return ':---';
        return '---';
      }).join(' | ')} |`;
      const rowLines = table.rows.map(
        (r) => `| ${Array.from({ length: colCount }, (_, i) => escapeGfmTableCell(r[i])).join(' | ')} |`,
      );
      return [headLine, sepLine, ...rowLines].join('\n');
    }

    // -----------------------------------------------------------------------
    // Simple YAML Frontmatter Parser & Serializer (for Notion Page Properties)
    // -----------------------------------------------------------------------
    function unquoteYamlScalar(v) {
      const s = v.trim();
      if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        return s.slice(1, -1).replace(/\\(["'\\])/g, '$1');
      }
      return s;
    }

    function formatYamlScalar(v) {
      const s = String(v ?? '');
      if (s === '') return '""';
      if (/^[\w.\u4e00-\u9fa5/-]+$/.test(s) && !/^(true|false|null|~|\d+(\.\d+)?)$/i.test(s)) {
        return s;
      }
      return `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, ' ')}"`;
    }

    function parseFrontmatterProps(raw) {
      const lines = String(raw || '').replace(/\r\n/g, '\n').split('\n');
      if (lines.length < 2 || !/^\uFEFF?---[ \t]*$/.test(lines[0])) return { complex: true, props: [] };
      const closeIdx = lines.length - 1;
      if (!/^(?:---|\.\.\.)[ \t]*$/.test(lines[closeIdx])) return { complex: true, props: [] };
      const body = lines.slice(1, closeIdx);
      const props = [];
      let i = 0;
      while (i < body.length) {
        const line = body[i];
        if (line.trim() === '' || line.trim().startsWith('#')) {
          i += 1;
          continue;
        }
        const m = line.match(/^([A-Za-z0-9_\u4e00-\u9fa5.-]+):[ \t]*(.*)$/);
        if (!m) return { complex: true, props: [] };
        const key = m[1];
        const rest = m[2].trim();
        if (rest.startsWith('[') && rest.endsWith(']')) {
          const inner = rest.slice(1, -1).trim();
          const items = inner ? inner.split(',').map((x) => unquoteYamlScalar(x)).filter(Boolean) : [];
          props.push({ key, kind: 'list', value: items });
          i += 1;
          continue;
        }
        if (rest === '') {
          const listItems = [];
          let j = i + 1;
          while (j < body.length && /^[ \t]+-[ \t]+(.*)$/.test(body[j])) {
            const lm = body[j].match(/^[ \t]+-[ \t]+(.*)$/);
            listItems.push(unquoteYamlScalar(lm[1]));
            j += 1;
          }
          if (j > i + 1) {
            props.push({ key, kind: 'list', value: listItems });
            i = j;
            continue;
          }
          // Check for nested mapping indentation
          if (j < body.length && /^[ \t]+\S/.test(body[j])) {
            return { complex: true, props: [] };
          }
          props.push({ key, kind: key.toLowerCase() === 'tags' ? 'list' : 'scalar', value: key.toLowerCase() === 'tags' ? [] : '' });
          i += 1;
          continue;
        }
        if (rest === '|' || rest === '>') return { complex: true, props: [] };
        props.push({ key, kind: 'scalar', value: unquoteYamlScalar(rest) });
        i += 1;
      }
      return { complex: false, props };
    }

    function serializeFrontmatterProps(props) {
      const out = ['---'];
      for (const p of props) {
        const k = String(p.key || '').trim();
        if (!k) continue;
        if (p.kind === 'list') {
          const items = Array.isArray(p.value) ? p.value.filter(Boolean) : [];
          out.push(`${k}: [${items.map(formatYamlScalar).join(', ')}]`);
        } else {
          out.push(`${k}: ${formatYamlScalar(p.value)}`);
        }
      }
      out.push('---');
      return out.join('\n');
    }

    function formatMentionToken(filePath) {
      const clean = String(filePath || '').replace(/\\/g, '/').trim();
      if (!clean) return '';
      return /\s/.test(clean) ? `@"${clean}"` : `@${clean}`;
    }

    /**
     * Extract selected text from a rendered Markdown DOM selection while
     * replacing KaTeX rendered spans with their clean TeX source (`$...$` / `$$...$$`).
     */
    function extractSelectionWithTex(selection) {
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return '';
      try {
        const range = selection.getRangeAt(0);
        const frag = range.cloneContents();
        const katexNodes = frag.querySelectorAll('.katex-display, .katex');
        for (const node of katexNodes) {
          if (!node.isConnected && !frag.contains(node)) continue;
          const isDisplay = node.classList.contains('katex-display');
          const ann = node.querySelector('annotation[encoding="application/x-tex"]');
          if (ann && ann.textContent) {
            const tex = ann.textContent.trim();
            const replacement = document.createTextNode(isDisplay ? `\n$$${tex}$$\n` : `$${tex}$`);
            node.replaceWith(replacement);
          }
        }
        const host = document.createElement('div');
        host.appendChild(frag);
        const text = (host.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
        if (text) return text;
      } catch {
        // fallback to plain selection string
      }
      return selection.toString().trim();
    }

    /**
     * Find the best rendered block range for a 0-based target line.
     * Prefers an exact `[startLine, endLine)` hit (with proportional `innerFrac`),
     * otherwise falls back to the nearest following block (e.g. when the target line
     * is blank or a hidden HTML comment in Read mode), or the last block past EOF.
     */
    function findTargetBlockForLine(ranges, zeroBasedLine) {
      if (!Array.isArray(ranges) || ranges.length === 0) return null;
      const line = Math.max(0, Math.floor(Number(zeroBasedLine) || 0));
      for (let i = 0; i < ranges.length; i += 1) {
        const r = ranges[i];
        const s = Number(r.startLine);
        const e = Math.max(s + 1, Number(r.endLine));
        if (line >= s && line < e) {
          return {
            index: i,
            exact: true,
            innerFrac: (line - s) / Math.max(1, e - s),
          };
        }
      }
      for (let i = 0; i < ranges.length; i += 1) {
        if (Number(ranges[i].startLine) >= line) {
          return { index: i, exact: false, innerFrac: 0 };
        }
      }
      return { index: ranges.length - 1, exact: false, innerFrac: 0 };
    }

    /**
     * Compute the UTF-16 character range `{ start, end }` of a 0-based line in `text`.
     */
    function getLineCharRange(text, zeroBasedLine) {
      const src = String(text || '');
      const target = Math.max(0, Math.floor(Number(zeroBasedLine) || 0));
      let curLine = 0;
      let lineStart = 0;
      for (let i = 0; i < src.length; i += 1) {
        if (curLine === target) {
          let lineEnd = src.indexOf('\n', lineStart);
          if (lineEnd === -1) lineEnd = src.length;
          if (lineEnd > lineStart && src[lineEnd - 1] === '\r') lineEnd -= 1;
          return { start: lineStart, end: lineEnd };
        }
        if (src[i] === '\n') {
          curLine += 1;
          lineStart = i + 1;
        }
      }
      let lineEnd = src.length;
      if (lineEnd > lineStart && src[lineEnd - 1] === '\r') lineEnd -= 1;
      return { start: lineStart, end: lineEnd };
    }

    function insertIntoTextareaPreservingUndo(el, text) {
      if (!el) return false;
      el.focus();
      try {
        if (typeof document.execCommand === 'function' && document.execCommand('insertText', false, text)) {
          return true;
        }
      } catch {
        // fall through to manual fallback
      }
      return false;
    }

    function makeTabKey(sessionId, tab, resourceAddress) {
      const contentId = resourceAddress || tab?.contentId || '';
      const sid = sessionId || parseSessionFileAddress(contentId)?.sessionId || '';
      const tid = tab?.id ?? '';
      return `${sid}\0${tid}\0${contentId}`;
    }

    function resolveDocumentPath(state, resourceAddress, targetPath) {
      if (state && state.loadedPath === resourceAddress && state.absolutePath) {
        return state.absolutePath;
      }
      return targetPath || '';
    }

    function countLinesFast(text) {
      if (!text) return 0;
      let count = 1;
      for (let i = 0; i < text.length; i += 1) {
        if (text.charCodeAt(i) === 10) count += 1;
      }
      return count;
    }

    function hasInlineRichMarkdown(text, opts = {}) {
      const s = String(text || '');
      if (!s) return false;
      if (/\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\]/.test(s)) {
        return true;
      }
      if (/\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|`[^`\n]+`|\*[^*\s\n](?:[^*\n]*[^*\s\n])?\*/.test(s)) {
        return true;
      }
      if (!opts.inLink && /\[[^\]\n]+\]\([^)\n]+\)/.test(s)) {
        return true;
      }
      return false;
    }

    function extractSafeTextAlign(alignAttr, styleAttr) {
      const a = String(alignAttr || '').trim().toLowerCase();
      if (a === 'left' || a === 'center' || a === 'right') return a;
      const m = /(?:^|;)\s*text-align\s*:\s*(left|center|right)\b/i.exec(String(styleAttr || ''));
      return m ? m[1].toLowerCase() : undefined;
    }

    function estimateBlockHeight(blk) {
      if (!blk) return 48;
      if (typeof blk.estimatedHeight === 'number' && Number.isFinite(blk.estimatedHeight) && blk.estimatedHeight > 0) {
        return blk.estimatedHeight;
      }
      const raw = String(blk.raw || '');
      const lines = Math.max(1, (blk.endLine || 0) - (blk.startLine || 0));
      if (blk.kind === 'dsh-tool') return 168;
      if (blk.kind === 'chat-fence') return Math.min(480, Math.max(84, lines * 21 + 40));
      switch (blk.subkind) {
        case 'frontmatter':
          return Math.min(260, Math.max(64, lines * 22 + 24));
        case 'heading':
          return 42;
        case 'hr':
          return 24;
        case 'comment':
          return 34;
        case 'math':
          return Math.min(280, Math.max(58, lines * 24 + 34));
        case 'table':
          return Math.min(520, Math.max(96, lines * 36 + 24));
        case 'fence':
          return Math.min(480, Math.max(84, lines * 21 + 40));
        case 'html': {
          if (/<img\b/i.test(raw)) {
            const imgs = (raw.match(/<img\b/gi) || []).length;
            return Math.min(720, Math.max(160, imgs * 200));
          }
          if (/<table\b/i.test(raw)) {
            const rows = (raw.match(/<tr\b/gi) || []).length;
            return Math.min(520, Math.max(96, rows * 36 + 28));
          }
          return Math.min(320, Math.max(48, lines * 26 + 16));
        }
        default: {
          const estLines = Math.max(lines, Math.ceil(raw.length / 52));
          return Math.min(640, Math.max(36, estLines * 26 + 14));
        }
      }
    }

    const DEFAULT_STUDIO_SETTINGS = Object.freeze({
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

    const STUDIO_SETTING_PRESETS = Object.freeze({
      eco: Object.freeze({
        virtualizeEnabled: true,
        virtualizeThreshold: 32,
        initialLiveBlocks: 20,
        initialReadGroups: 10,
        overscanBlocks: 8,
        overscanPx: 600,
        keepMounted: false,
        coalesceReadProse: true,
        readGroupMaxBlocks: 14,
        splitDebounceMs: 550,
      }),
      balanced: DEFAULT_STUDIO_SETTINGS,
      smooth: Object.freeze({
        virtualizeEnabled: true,
        virtualizeThreshold: 80,
        initialLiveBlocks: 60,
        initialReadGroups: 24,
        overscanBlocks: 36,
        overscanPx: 2000,
        keepMounted: true,
        coalesceReadProse: true,
        readGroupMaxBlocks: 12,
        splitDebounceMs: 350,
      }),
    });

    function clampSettingInt(val, min, max, fallback) {
      const n = Number(val);
      if (!Number.isFinite(n)) return fallback;
      return Math.max(min, Math.min(max, Math.round(n)));
    }

    function normalizeStudioSettings(input, base = DEFAULT_STUDIO_SETTINGS) {
      const src = input && typeof input === 'object' ? input : {};
      const fb = base && typeof base === 'object' ? base : DEFAULT_STUDIO_SETTINGS;
      return {
        virtualizeEnabled: typeof src.virtualizeEnabled === 'boolean' ? src.virtualizeEnabled : Boolean(fb.virtualizeEnabled),
        virtualizeThreshold: clampSettingInt(src.virtualizeThreshold, 16, 500, fb.virtualizeThreshold),
        initialLiveBlocks: clampSettingInt(src.initialLiveBlocks, 8, 200, fb.initialLiveBlocks),
        initialReadGroups: clampSettingInt(src.initialReadGroups, 4, 100, fb.initialReadGroups),
        overscanBlocks: clampSettingInt(src.overscanBlocks, 2, 80, fb.overscanBlocks),
        overscanPx: clampSettingInt(src.overscanPx, 200, 4000, fb.overscanPx),
        keepMounted: typeof src.keepMounted === 'boolean' ? src.keepMounted : Boolean(fb.keepMounted),
        coalesceReadProse: typeof src.coalesceReadProse === 'boolean' ? src.coalesceReadProse : Boolean(fb.coalesceReadProse),
        readGroupMaxBlocks: clampSettingInt(src.readGroupMaxBlocks, 2, 40, fb.readGroupMaxBlocks),
        splitDebounceMs: clampSettingInt(src.splitDebounceMs, 100, 1500, fb.splitDebounceMs),
      };
    }

    /**
     * Coalesce consecutive plain prose blocks in Read mode so long documents with
     * hundreds of short paragraphs/equations do not mount hundreds of separate
     * MarkdownBody instances, while capping group size so viewport lazy mounting
     * and content-visibility stay fine-grained.
     */
    function coalesceReadBlocks(blocks, interactive, options) {
      if (!Array.isArray(blocks) || blocks.length <= 1) return blocks || [];
      const MAX_GROUP_BLOCKS = clampSettingInt(options?.maxBlocks, 2, 40, DEFAULT_STUDIO_SETTINGS.readGroupMaxBlocks);
      const MAX_GROUP_CHARS = Math.max(1200, MAX_GROUP_BLOCKS * 200);
      const MAX_GROUP_MATH = Math.max(4, Math.min(24, Math.round(MAX_GROUP_BLOCKS * 0.75)));

      const out = [];
      let buf = [];
      let bufChars = 0;
      let bufMath = 0;
      let bufHeight = 0;

      const flush = () => {
        if (buf.length === 0) return;
        if (buf.length === 1) {
          out.push(buf[0]);
        } else {
          out.push({
            kind: 'prose',
            subkind: 'prose-group',
            isFirst: Boolean(buf[0].isFirst),
            startLine: buf[0].startLine,
            endLine: buf[buf.length - 1].endLine,
            raw: buf.map((b) => b.raw).join('\n\n'),
            estimatedHeight: bufHeight,
          });
        }
        buf = [];
        bufChars = 0;
        bufMath = 0;
        bufHeight = 0;
      };

      for (let i = 0; i < blocks.length; i += 1) {
        const blk = blocks[i];
        if (!blk) continue;
        // Hidden in Read mode; skip so comments do not needlessly split prose runs
        if (blk.kind === 'prose' && blk.subkind === 'comment') continue;

        const isMergeable =
          blk.kind === 'prose'
          && blk.subkind !== 'frontmatter'
          && blk.subkind !== 'html'
          && blk.subkind !== 'comment'
          && (!interactive || blk.subkind !== 'fence');

        if (!isMergeable) {
          flush();
          out.push(blk);
          continue;
        }

        const addChars = (blk.raw || '').length;
        const addMath = blk.subkind === 'math' ? 1 : 0;
        if (
          buf.length > 0
          && (
            buf.length >= MAX_GROUP_BLOCKS
            || bufChars + addChars > MAX_GROUP_CHARS
            || bufMath + addMath > MAX_GROUP_MATH
          )
        ) {
          flush();
        }
        buf.push(blk);
        bufChars += addChars;
        bufMath += addMath;
        bufHeight += estimateBlockHeight(blk);
      }
      flush();
      return out;
    }

    /**
     * Generate stable content+occurrence keys so inserting/deleting a block near
     * the top of a document never shifts keys and forces KaTeX re-renders on
     * hundreds of unchanged following blocks.
     */
    function assignStableBlockKeys(blocks, interactive) {
      const suffix = interactive ? 'p' : 's';
      const seen = new Map();
      const keys = new Array(blocks.length);
      for (let i = 0; i < blocks.length; i += 1) {
        const blk = blocks[i];
        const tag =
          blk.kind === 'prose'
            ? (blk.subkind || 'p')
            : blk.kind === 'dsh-tool'
              ? `tool:${blk.toolName}:${blk.src || ''}`
              : `cf:${blk.lang || ''}`;
        const base = `${blk.kind}:${tag}:${hashString(String(blk.raw || ''))}`;
        const occ = seen.get(base) || 0;
        seen.set(base, occ + 1);
        keys[i] = `${base}:${occ}:${suffix}`;
      }
      return keys;
    }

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

    const BUILTIN_TOOLVIEW_REGISTRANTS = new Set([
      'WC',
      'bash-toolview-sample',
      'read-toolview',
      'read-image-toolview',
      'office-toolview',
      'file-mutation-toolview',
      'search-toolview',
      'web-toolview',
      'todo-toolview',
      'details-toolview',
      'ask-question-toolview',
    ]);

    function isCustomContentToolViewEntry(entry) {
      if (!entry || typeof entry.component !== 'function') return false;
      const key = entry.options?.key;
      if (typeof key !== 'string' || !key) return false;
      if (NON_CONTENT_BUILTIN_TOOLS.has(key) || key.startsWith('mcp__')) return false;
      const locale = entry.locale ?? entry.options?.locale;
      if (locale === 'conversation') return false;
      const registrant = typeof entry.registrant === 'string' ? entry.registrant : '';
      if (registrant && (BUILTIN_TOOLVIEW_REGISTRANTS.has(registrant) || registrant.startsWith('@deepseek-ai/'))) {
        return false;
      }
      return true;
    }

    /**
     * Sealed `ToolArgs` (`PartialArguments`) adapter for synthetic `ToolResultNode`
     * blocks passed to `tool.call.toolview` renderers inside Markdown notes.
     */
    function createSyntheticToolArgs(parsedObj) {
      const obj = parsedObj !== null && typeof parsedObj === 'object' && !Array.isArray(parsedObj)
        ? parsedObj
        : {};
      const own = (key) => Object.prototype.hasOwnProperty.call(obj, key);
      return {
        closed: () => true,
        keys: () => Object.keys(obj),
        has: (key) => own(key),
        complete: (key) => own(key),
        stringLength: (key) => (own(key) && typeof obj[key] === 'string' ? obj[key].length : undefined),
        stringExceeds: (key, maxLength) => {
          if (!own(key) || typeof obj[key] !== 'string') return false;
          const limit = Math.max(0, Math.floor(Number(maxLength) || 0));
          return obj[key].length > limit;
        },
        text: (key) => (own(key) && typeof obj[key] === 'string' ? obj[key] : undefined),
        textPrefix: (key, maxLength) => {
          if (!own(key) || typeof obj[key] !== 'string') return undefined;
          const limit = Math.max(1, Math.floor(Number(maxLength) || 1));
          return obj[key].slice(0, limit);
        },
        value: (key) => (own(key) && typeof obj[key] !== 'string' ? obj[key] : undefined),
      };
    }

    // -----------------------------------------------------------------------
    // Reactive stores: per-tab studio state + global overlay state (tooltip & export modal)
    // -----------------------------------------------------------------------
    function createTabStore() {
      const states = new Map();
      const listeners = new Map();
      const saveHandlers = new Map();
      const boundSignals = new Map(); // tabKey -> { signal, onAbort }
      const lastActiveNotePathBySession = new Map();
      let lastActiveNotePath = null;

      const defaultState = () => {
        const storedMode = readPref(MODE_PREF_KEY, 'live');
        const normalizedStored = storedMode === 'edit' ? 'source' : storedMode;
        const mode =
          normalizedStored === 'read'
          || normalizedStored === 'live'
          || normalizedStored === 'source'
          || normalizedStored === 'split'
            ? normalizedStored
            : 'live';
        return {
          mode,
          interactive: readPref(INTERACTIVE_PREF_KEY, '1') !== '0',
          syncScroll: readPref(SYNC_SCROLL_PREF_KEY, '1') !== '0',
          loading: true,
          loadError: null,
          text: '',
          draft: '',
          undoStack: [],
          redoStack: [],
          lastHistoryAt: 0,
          version: null,
          absolutePath: null,
          loadedRevision: null,
          loadedPath: null,
          lastNavRevision: null,
          ownSavedVersions: [],
          saving: false,
          saveError: null,
          conflict: null,
          notice: null,
          lastSavedAt: 0,
        };
      };

      function get(tabId) {
        let st = states.get(tabId);
        if (!st) {
          st = defaultState();
          states.set(tabId, st);
        }
        return st;
      }

      function emit(tabId) {
        const set = listeners.get(tabId);
        if (!set) return;
        for (const fn of set) {
          try { fn(); } catch { /* ignore */ }
        }
      }

      function markActiveNotePath(sessionId, notePath) {
        if (!notePath) return;
        lastActiveNotePath = notePath;
        if (sessionId) lastActiveNotePathBySession.set(sessionId, notePath);
      }

      function update(tabId, patch) {
        const prev = get(tabId);
        const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
        if (next === prev) return next;
        states.set(tabId, next);
        if (next.absolutePath) {
          const sepIdx = typeof tabId === 'string' ? tabId.indexOf('\0') : -1;
          const sid = sepIdx > 0 ? tabId.slice(0, sepIdx) : '';
          markActiveNotePath(sid, next.absolutePath);
        }
        emit(tabId);
        return next;
      }

      function subscribe(tabId, fn) {
        let set = listeners.get(tabId);
        if (!set) {
          set = new Set();
          listeners.set(tabId, set);
        }
        set.add(fn);
        return () => {
          set.delete(fn);
          if (set.size === 0) listeners.delete(tabId);
        };
      }

      function remove(tabId) {
        const bound = boundSignals.get(tabId);
        if (bound) {
          bound.signal.removeEventListener('abort', bound.onAbort);
          boundSignals.delete(tabId);
        }
        states.delete(tabId);
        listeners.delete(tabId);
        saveHandlers.delete(tabId);
      }

      function bindLifetime(tabId, signal) {
        if (!signal) return;
        if (signal.aborted) {
          remove(tabId);
          return;
        }
        const existing = boundSignals.get(tabId);
        if (existing && existing.signal === signal) return;
        if (existing) {
          existing.signal.removeEventListener('abort', existing.onAbort);
        }
        const onAbort = () => {
          boundSignals.delete(tabId);
          remove(tabId);
        };
        boundSignals.set(tabId, { signal, onAbort });
        signal.addEventListener('abort', onAbort, { once: true });
      }

      function dispose() {
        for (const { signal, onAbort } of boundSignals.values()) {
          signal.removeEventListener('abort', onAbort);
        }
        boundSignals.clear();
        states.clear();
        listeners.clear();
        saveHandlers.clear();
        lastActiveNotePathBySession.clear();
        lastActiveNotePath = null;
      }

      function setSaveHandler(tabId, fn) {
        if (fn) saveHandlers.set(tabId, fn);
        else saveHandlers.delete(tabId);
      }

      function triggerSave(tabId, opts) {
        const fn = saveHandlers.get(tabId);
        if (fn) return fn(opts);
        return Promise.resolve();
      }

      function setDraft(tabId, nextDraft, mode = 'coalesce') {
        const prev = get(tabId);
        if (nextDraft === prev.draft) return prev;
        const now = Date.now();
        const shouldPush = mode === 'force' || prev.undoStack.length === 0 || (now - prev.lastHistoryAt) > 650;
        let nextUndo = prev.undoStack;
        if (shouldPush) {
          nextUndo = [...prev.undoStack.slice(-119), prev.draft];
        }
        return update(tabId, {
          draft: nextDraft,
          undoStack: nextUndo,
          redoStack: [],
          lastHistoryAt: now,
        });
      }

      function undo(tabId) {
        const prev = get(tabId);
        if (!prev.undoStack || prev.undoStack.length === 0) return false;
        const target = prev.undoStack[prev.undoStack.length - 1];
        update(tabId, {
          draft: target,
          undoStack: prev.undoStack.slice(0, -1),
          redoStack: [...prev.redoStack.slice(-119), prev.draft],
          lastHistoryAt: 0,
        });
        return true;
      }

      function redo(tabId) {
        const prev = get(tabId);
        if (!prev.redoStack || prev.redoStack.length === 0) return false;
        const target = prev.redoStack[prev.redoStack.length - 1];
        update(tabId, {
          draft: target,
          undoStack: [...prev.undoStack.slice(-119), prev.draft],
          redoStack: prev.redoStack.slice(0, -1),
          lastHistoryAt: 0,
        });
        return true;
      }

      function getLastActiveNotePath(sessionId) {
        if (sessionId) return lastActiveNotePathBySession.get(sessionId) || null;
        return lastActiveNotePath;
      }

      return {
        get,
        update,
        setDraft,
        undo,
        redo,
        subscribe,
        remove,
        bindLifetime,
        dispose,
        setSaveHandler,
        triggerSave,
        markActiveNotePath,
        getLastActiveNotePath,
      };
    }

    function createSimpleStore(initial) {
      let current = initial;
      const subs = new Set();
      return {
        get: () => current,
        set: (next) => {
          current = typeof next === 'function' ? next(current) : next;
          for (const fn of subs) {
            try { fn(); } catch { /* ignore */ }
          }
        },
        subscribe: (fn) => {
          subs.add(fn);
          return () => subs.delete(fn);
        },
      };
    }

    function useTabState(store, tabId) {
      const subscribe = React.useCallback((cb) => store.subscribe(tabId, cb), [store, tabId]);
      const getSnapshot = React.useCallback(() => store.get(tabId), [store, tabId]);
      return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    }

    function useSimpleStore(store) {
      return React.useSyncExternalStore(store.subscribe, store.get, store.get);
    }

    // -----------------------------------------------------------------------
    // ErrorBoundary for third-party plugin blocks
    // -----------------------------------------------------------------------
    class BlockErrorBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }
      static getDerivedStateFromError(error) {
        return { error };
      }
      componentDidUpdate(prevProps) {
        if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
          this.setState({ error: null });
        }
      }
      render() {
        if (this.state.error) {
          return this.props.fallback(this.state.error);
        }
        return this.props.children;
      }
    }

    // -----------------------------------------------------------------------
    // Plugin entry
    // -----------------------------------------------------------------------
    function apply(ctx) {
      const store = createTabStore();
      ctx.effect(() => () => store.dispose(), 'dsh-markdown-craft: tab store cleanup');
      const overlayStore = createSimpleStore({
        exportModal: null, // { sessionId, messageId }
        tabTooltip: null, // { path, left, top }
      });

      const readCachedSettings = () => {
        try {
          const raw = readPref(SETTINGS_PREF_KEY, '');
          if (raw) return normalizeStudioSettings(JSON.parse(raw));
        } catch {
          // ignore malformed storage
        }
        return normalizeStudioSettings(DEFAULT_STUDIO_SETTINGS);
      };

      const settingsStore = createSimpleStore({
        values: readCachedSettings(),
        syncState: 'idle', // idle | saving | saved | local | error
        canPersist: false,
      });

      let settingsSaveTimer = null;
      let settingsSaveGen = 0;

      const persistSettingsToHost = (nextValues) => {
        if (settingsSaveTimer) clearTimeout(settingsSaveTimer);
        const gen = ++settingsSaveGen;
        settingsStore.set((prev) => ({ ...prev, syncState: 'saving' }));
        settingsSaveTimer = setTimeout(() => {
          settingsSaveTimer = null;
          apiFetch('/settings', {
            method: 'POST',
            body: JSON.stringify({ settings: nextValues }),
          })
            .then((res) => {
              if (gen !== settingsSaveGen) return;
              const normalized = normalizeStudioSettings(res?.settings || nextValues);
              writePref(SETTINGS_PREF_KEY, JSON.stringify(normalized));
              settingsStore.set((prev) => ({
                ...prev,
                values: normalized,
                syncState: res?.persisted ? 'saved' : 'local',
                canPersist: Boolean(res?.persisted || prev.canPersist),
              }));
            })
            .catch(() => {
              if (gen !== settingsSaveGen) return;
              settingsStore.set((prev) => ({ ...prev, syncState: 'error' }));
            });
        }, 240);
      };

      const updateStudioSettings = (patch) => {
        const cur = settingsStore.get().values;
        const next = normalizeStudioSettings({ ...cur, ...patch }, cur);
        writePref(SETTINGS_PREF_KEY, JSON.stringify(next));
        settingsStore.set((prev) => ({ ...prev, values: next }));
        persistSettingsToHost(next);
      };

      const resetStudioSettings = () => {
        const next = normalizeStudioSettings(DEFAULT_STUDIO_SETTINGS);
        writePref(SETTINGS_PREF_KEY, JSON.stringify(next));
        settingsStore.set((prev) => ({ ...prev, values: next }));
        persistSettingsToHost(next);
      };

      // Hydrate settings from Host profile config once and sync across browser tabs
      ctx.effect(() => {
        const ac = new AbortController();
        apiFetch('/settings', { method: 'GET', signal: ac.signal })
          .then((res) => {
            if (ac.signal.aborted || !res?.settings) return;
            const fromHost = normalizeStudioSettings(res.settings);
            const hasLocal = Boolean(readPref(SETTINGS_PREF_KEY, ''));
            const hostIsDefault = Object.keys(DEFAULT_STUDIO_SETTINGS).every(
              (k) => fromHost[k] === DEFAULT_STUDIO_SETTINGS[k],
            );
            // Prefer Host config when persisted; if Host is still default and local has custom values, keep local
            const chosen = (!hostIsDefault || !hasLocal) ? fromHost : settingsStore.get().values;
            writePref(SETTINGS_PREF_KEY, JSON.stringify(chosen));
            settingsStore.set((prev) => ({
              ...prev,
              values: chosen,
              canPersist: Boolean(res.canPersist),
              syncState: res.canPersist ? 'saved' : 'local',
            }));
          })
          .catch(() => { /* keep localStorage cache */ });

        const onStorage = (ev) => {
          if (ev.key !== SETTINGS_PREF_KEY || !ev.newValue) return;
          try {
            const parsed = normalizeStudioSettings(JSON.parse(ev.newValue));
            settingsStore.set((prev) => ({ ...prev, values: parsed }));
          } catch { /* ignore */ }
        };
        window.addEventListener('storage', onStorage);
        return () => {
          ac.abort();
          if (settingsSaveTimer) {
            clearTimeout(settingsSaveTimer);
            settingsSaveTimer = null;
          }
          window.removeEventListener('storage', onStorage);
        };
      }, 'dsh-markdown-craft: settings hydration & sync');

      const ownTitleComponents = new Set();

      // Register locales
      ctx.effect(() => ctx.locale.register(LOCALE_NS, {
        zh: LOCALES.zh,
        en: LOCALES.en,
      }), 'dsh-markdown-craft: locales');

      // Inject scoped stylesheet
      ctx.effect(() => {
        const styleEl = document.createElement('style');
        styleEl.setAttribute(STYLE_ATTR, '');
        styleEl.textContent = STYLES;
        document.head.appendChild(styleEl);
        return () => styleEl.remove();
      }, 'dsh-markdown-craft: styles');

      function findToolViewEntry(toolName) {
        const activeReader = ctx.slots.entriesOfSlot || ctx.slots.entries;
        const activeList = activeReader ? activeReader.call(ctx.slots, 'tool.call.toolview') : [];
        return activeList.find(
          (e) => e && typeof e.component === 'function' && e.options?.key === toolName,
        ) || null;
      }

      function getInstalledCustomToolViewNames() {
        const activeReader = ctx.slots.entriesOfSlot || ctx.slots.entries;
        const activeList = activeReader ? activeReader.call(ctx.slots, 'tool.call.toolview') : [];
        const names = [];
        const seen = new Set();
        for (const e of activeList) {
          if (!isCustomContentToolViewEntry(e)) continue;
          const k = e.options?.key;
          if (!seen.has(k)) {
            seen.add(k);
            names.push(k);
          }
        }
        return names;
      }

      function findNativeMarkdownBody() {
        const reader = ctx.slots.entriesOfSlot || ctx.slots.entries;
        const list = reader ? reader.call(ctx.slots, 'sidebar.right.tab.document') : [];
        return list.find(
          (e) => e && typeof e.component === 'function' && e.options?.key === BUILTIN_MARKDOWN_ID,
        ) || null;
      }

      // P1-5: Mirror ALL active conversation.chat.markdown.fence plugins (including math, diff, patch & third-party!)
      function getChatFenceLangs() {
        const reader = ctx.slots.entriesOfSlot || ctx.slots.entries;
        const list = reader ? reader.call(ctx.slots, 'conversation.chat.markdown.fence') : [];
        const langs = new Set();
        for (const entry of list) {
          if (!entry || typeof entry.component !== 'function') continue;
          const k = entry.options?.key;
          if (typeof k === 'string' && k) langs.add(k.toLowerCase());
        }
        return langs;
      }

      // Shared stable helpers for ProseChunk (avoid per-block closure & locale-bind allocation)
      const sharedNoop = () => {};
      const sharedDocMdT = ctx.locale?.bind ? ctx.locale.bind('documentMarkdown') : (k) => k;

      // ---------------------------------------------------------------------
      // Component: Native Prose Chunk (reuses built-in MarkdownBody)
      // ---------------------------------------------------------------------
      const ProseChunk = React.memo(function ProseChunk({
        text,
        subkind,
        isFirst,
        interactive,
        refDefSuffix,
        resourceAddress,
        useResource,
        sessionId,
        useTabInfo,
        addResource,
      }) {
        const nativeEntry = findNativeMarkdownBody();

        const safeText = React.useMemo(() => {
          let body = String(text || '');
          if (subkind !== 'fence' && subkind !== 'math' && subkind !== 'frontmatter' && body.includes('<!--')) {
            body = stripInlineHtmlComments(body);
          }
          if (!body.trim()) return '';
          body = !isFirst && /^\uFEFF?---[ \t]*(?:\n|$)/.test(body) ? `\n${body}` : body;
          if (refDefSuffix && body.includes('[') && body.includes(']')) {
            body = `${body}\n\n${refDefSuffix}`;
          }
          return body;
        }, [text, subkind, isFirst, refDefSuffix]);

        const fakeContent = React.useMemo(() => ({
          kind: 'text',
          text: safeText,
          pages: [{ offset: 1, text: safeText, lines: countLinesFast(safeText) }],
          eof: true,
        }), [safeText]);

        if (!safeText) return null;

        if (!nativeEntry) {
          return h('pre', { className: 'dms-code-pre' }, safeText);
        }

        // Only fenced code blocks need `data-chat-flow-kind="assistant-step"` so DOM-hydrating
        // fence plugins (e.g. rich-ui) can match them without exposing hundreds of ordinary
        // paragraphs/headings/equations to chat-flow MutationObservers in other plugins.
        const attachChatFlowMarker = Boolean(interactive && subkind === 'fence');

        const NativeComp = nativeEntry.component;
        return h(
          'div',
          {
            className: 'dms-prose-chunk',
            ...(attachChatFlowMarker ? { 'data-chat-flow-kind': 'assistant-step' } : {}),
          },
          h(NativeComp, {
            content: fakeContent,
            resourceAddress,
            useResource,
            t: sharedDocMdT,
            wrap: false,
            scrollportRef: sharedNoop,
            addResource,
            setResources: sharedNoop,
            sessionId,
            useTabInfo,
          }),
        );
      });

      // ---------------------------------------------------------------------
      // Component: GitHub-style Safe HTML Block Renderer (DOMParser -> strict allowlisted React tree)
      // Supports <p align="center">, <h1 align="center">, <img src="local/https" width="96">,
      // <a href="local.md | #heading | https://...">, <details>/<summary>, <table>, <kbd>, <sub>/<sup>, etc.
      // Zero XSS: scripts/iframes/styles/event handlers are stripped before React creation.
      // ---------------------------------------------------------------------
      const SAFE_HTML_TAGS = new Set([
        'p', 'div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins',
        'mark', 'code', 'pre', 'kbd', 'sub', 'sup', 'small', 'blockquote',
        'center', 'picture', 'figure', 'figcaption', 'details', 'summary',
        'ul', 'ol', 'li', 'dl', 'dt', 'dd',
        'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
        'a', 'img',
      ]);
      const DROP_HTML_SUBTREE = new Set([
        'script', 'style', 'iframe', 'object', 'embed', 'applet',
        'form', 'input', 'textarea', 'select', 'button', 'svg', 'math',
        'meta', 'link', 'base', 'title', 'head', 'noscript', 'template',
      ]);
      const VOID_HTML_TAGS = new Set(['br', 'hr', 'img']);

      function parseSafeDimension(raw) {
        const s = String(raw || '').trim();
        if (/^\d+(?:\.\d+)?$/.test(s)) return Number(s);
        if (/^\d+(?:\.\d+)?(?:px|%)$/.test(s)) return s;
        return undefined;
      }

      const SafeHtmlBlock = React.memo(function SafeHtmlBlock({
        html,
        docPath,
        sessionId,
        previewElRef,
        onJumpHeading,
        refDefSuffix,
        resourceAddress,
        useResource,
        useTabInfo,
        addResource,
      }) {
        const handleAnchorClick = React.useCallback((ev, href) => {
          const val = String(href || '').trim();
          if (!val) return;
          if (/^https?:\/\//i.test(val) || /^mailto:/i.test(val)) {
            return; // let native target="_blank" handle it
          }
          ev.preventDefault();
          ev.stopPropagation();
          if (val.startsWith('#')) {
            const targetHeading = decodeURIComponent(val.slice(1)).trim().toLowerCase().replace(/[-_\s]+/g, '');
            const pv = previewElRef?.current;
            if (pv && targetHeading) {
              const headings = pv.querySelectorAll('h1, h2, h3, h4, h5, h6');
              let matched = false;
              for (const heading of headings) {
                const norm = (heading.textContent || '').trim().toLowerCase().replace(/[-_\s]+/g, '');
                if (norm === targetHeading || norm.includes(targetHeading)) {
                  heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  matched = true;
                  break;
                }
              }
              if (!matched && typeof onJumpHeading === 'function') {
                onJumpHeading(targetHeading);
              }
            }
            return;
          }
          // Relative local file link (e.g. README.en.md, LICENSE, docs/guide.md#L38)
          if (sessionId) {
            const hashIdx = val.indexOf('#');
            const hashPart = hashIdx >= 0 ? val.slice(hashIdx + 1) : '';
            const lineMatch = /^L(\d+)(?:-L\d+)?$/i.exec(hashPart);
            const targetLine = lineMatch ? Number(lineMatch[1]) : undefined;
            const cleanRel = val.split(/[?#]/)[0];
            let decoded = cleanRel;
            try { decoded = decodeURIComponent(cleanRel); } catch { /* keep */ }
            const resolved = resolveRelativePath(docPath, decoded);
            if (resolved) {
              try {
                const addr = buildSessionFileAddress(sessionId, resolved);
                if (Number.isFinite(targetLine) && targetLine >= 1) {
                  ctx.sidebarRight?.openResource?.(addr, { line: targetLine });
                } else {
                  ctx.sidebarRight?.openResource?.(addr);
                }
              } catch { /* ignore */ }
            }
          }
        }, [docPath, sessionId, previewElRef, onJumpHeading]);

        const rendered = React.useMemo(() => {
          if (typeof DOMParser === 'undefined') return html;
          let doc;
          try {
            doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
          } catch {
            return html;
          }

          let keyCounter = 0;
          const CODE_HTML_TAGS = new Set(['code', 'pre', 'kbd']);
          const walk = (node, inCode = false, inLink = false) => {
            if (!node) return null;
            if (node.nodeType === 3) {
              const rawText = node.textContent || '';
              if (!inCode && resourceAddress && useResource && hasInlineRichMarkdown(rawText, { inLink })) {
                const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(rawText);
                const lead = m ? m[1] : '';
                const core = m ? m[2] : rawText;
                const trail = m ? m[3] : '';
                if (core) {
                  const safeCore = !core.includes('\n')
                    ? core.replace(/^([ \t]*)([-+])([ \t]+(?=\$))/, '$1\\$2$3')
                    : core;
                  const mdNode = h(
                    'span',
                    { key: ++keyCounter, className: 'dms-html-md-inline' },
                    h(ProseChunk, {
                      text: safeCore,
                      subkind: 'html-inline',
                      isFirst: false,
                      interactive: false,
                      refDefSuffix: refDefSuffix || '',
                      resourceAddress,
                      useResource,
                      sessionId,
                      useTabInfo,
                      addResource,
                    }),
                  );
                  if (!lead && !trail) return mdNode;
                  return h(React.Fragment, { key: ++keyCounter }, lead || null, mdNode, trail || null);
                }
              }
              return rawText;
            }
            if (node.nodeType !== 1) return null;
            const tag = node.tagName.toLowerCase();
            if (DROP_HTML_SUBTREE.has(tag)) return null;

            const nextInCode = inCode || CODE_HTML_TAGS.has(tag);
            const nextInLink = inLink || tag === 'a';

            const children = [];
            if (!VOID_HTML_TAGS.has(tag)) {
              for (const child of node.childNodes) {
                const res = walk(child, nextInCode, nextInLink);
                if (res !== null && res !== undefined && res !== '') children.push(res);
              }
            }

            if (!SAFE_HTML_TAGS.has(tag)) {
              return children.length > 0 ? h(React.Fragment, { key: ++keyCounter }, ...children) : null;
            }

            const props = { key: ++keyCounter };
            const safeAlign = tag === 'center'
              ? 'center'
              : extractSafeTextAlign(node.getAttribute('align'), node.getAttribute('style'));
            if (safeAlign) {
              props.style = { textAlign: safeAlign };
            }

            const titleAttr = node.getAttribute('title');
            if (titleAttr) props.title = titleAttr;

            if (tag === 'img') {
              const rawSrc = node.getAttribute('src') || '';
              const safeSrc = resolveLocalMediaUrl(docPath, rawSrc);
              if (!safeSrc) return node.getAttribute('alt') || null;
              props.src = safeSrc;
              props.alt = node.getAttribute('alt') || '';
              props.loading = 'lazy';
              props.decoding = 'async';
              const w = parseSafeDimension(node.getAttribute('width'));
              const hDim = parseSafeDimension(node.getAttribute('height'));
              if (w !== undefined) {
                if (typeof w === 'string' && w.endsWith('%')) {
                  props.style = { ...(props.style || {}), width: w };
                } else {
                  props.width = w;
                }
              }
              if (hDim !== undefined) props.height = hDim;
              return h('img', props);
            }

            if (tag === 'a') {
              const rawHref = (node.getAttribute('href') || '').trim();
              const isSafeExternal = /^https?:\/\//i.test(rawHref) || /^mailto:/i.test(rawHref);
              const isSafeLocalOrHash =
                rawHref.startsWith('#')
                || (rawHref.length > 0 && !/^[a-z][a-z\d+.-]*:/i.test(rawHref));
              if (isSafeExternal) {
                props.href = rawHref;
                props.target = '_blank';
                props.rel = 'noopener noreferrer';
              } else if (isSafeLocalOrHash) {
                props.href = rawHref;
                props.onClick = (ev) => handleAnchorClick(ev, rawHref);
              } else {
                return h('span', props, ...children);
              }
              return h('a', props, ...children);
            }

            if (tag === 'details' && node.hasAttribute('open')) {
              props.open = true;
            }

            if (tag === 'th' || tag === 'td') {
              const cs = Number(node.getAttribute('colspan'));
              const rs = Number(node.getAttribute('rowspan'));
              if (Number.isInteger(cs) && cs > 1 && cs <= 32) props.colSpan = cs;
              if (Number.isInteger(rs) && rs > 1 && rs <= 64) props.rowSpan = rs;
            }

            const outTag = tag === 'center' ? 'div' : tag;
            return VOID_HTML_TAGS.has(outTag) ? h(outTag, props) : h(outTag, props, ...children);
          };

          const nodes = [];
          for (const child of doc.body.childNodes) {
            const res = walk(child);
            if (res !== null && res !== undefined) nodes.push(res);
          }
          return nodes;
        }, [html, docPath, handleAnchorClick, refDefSuffix, resourceAddress, useResource, sessionId, useTabInfo, addResource]);

        return h('div', { className: 'dms-html-block', 'data-dms-html': '' }, rendered);
      });

      // ---------------------------------------------------------------------
      // Component: Mirrored Chat Fence Block (math, diff, patch & third-party)
      // ---------------------------------------------------------------------
      function MirroredChatFenceBlock({ lang, code, meta, sessionId, sharedStandardProps }) {
        const [ver, setVer] = React.useState(0);
        React.useEffect(() => {
          if (!ctx.slots?.subscribe) return undefined;
          return ctx.slots.subscribe('conversation.chat.markdown.fence', () => setVer((v) => v + 1));
        }, []);

        const entries = React.useMemo(() => {
          const reader = ctx.slots.entriesOfSlot || ctx.slots.entries;
          const list = reader ? reader.call(ctx.slots, 'conversation.chat.markdown.fence') : [];
          return list
            .filter((e) => {
              if (!e || typeof e.component !== 'function') return false;
              const k = e.options?.key;
              return k === undefined || k === lang;
            })
            .slice()
            .sort((a, b) => (a.options?.order ?? 0) - (b.options?.order ?? 0));
        }, [lang, ver]);

        const fallback = h('pre', { className: 'dms-code-pre' }, code);
        if (entries.length === 0) return fallback;

        let wrapped = fallback;
        for (let idx = entries.length - 1; idx >= 0; idx -= 1) {
          const entry = entries[idx];
          const Comp = entry.component;
          const inner = wrapped;
          const entryT = entry.locale && ctx.locale?.bind ? ctx.locale.bind(entry.locale) : (k) => k;
          let entryInjected = {};
          if (typeof entry.inject === 'function') {
            try { entryInjected = entry.inject(sessionId) || {}; } catch { entryInjected = {}; }
          }
          wrapped = h(
            BlockErrorBoundary,
            {
              key: idx,
              resetKey: `${lang}:${code.length}:${ver}`,
              fallback: () => inner,
            },
            h(Comp, {
              ...sharedStandardProps,
              ...entryInjected,
              lang,
              code,
              streaming: false,
              meta,
              t: entryT,
            }, inner),
          );
        }
        return h('div', { className: 'dms-tool-wrap' }, wrapped);
      }

      // ---------------------------------------------------------------------
      // Component: Generic tool.call.toolview Bridge Block (plugin-agnostic)
      // ---------------------------------------------------------------------
      function ToolViewBridgeBlock({
        block,
        index,
        docPath,
        sessionId,
        revision,
        eagerMount,
        t,
        sharedStandardProps,
        onEditBlock,
        onQuoteTool,
      }) {
        const { toolName, src, title, inlineCode, collapsedByDefault } = block;
        const containerRef = React.useRef(null);
        const [slotVer, setSlotVer] = React.useState(0);
        const [collapsed, setCollapsed] = React.useState(Boolean(collapsedByDefault));
        const [showSource, setShowSource] = React.useState(false);
        const [inView, setInView] = React.useState(Boolean(eagerMount));
        const [assetReloadTick, setAssetReloadTick] = React.useState(0);
        const [assetState, setAssetState] = React.useState(() =>
          src
            ? { loading: true, text: null, error: null, resolvedPath: null }
            : { loading: false, text: inlineCode, error: null, resolvedPath: null },
        );

        React.useEffect(() => {
          if (!ctx.slots?.subscribe) return undefined;
          return ctx.slots.subscribe('tool.call.toolview', () => setSlotVer((v) => v + 1));
        }, []);

        React.useEffect(() => {
          if (inView || collapsed) return undefined;
          const el = containerRef.current;
          if (!el || typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return undefined;
          }
          const obs = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                setInView(true);
                obs.disconnect();
              }
            },
            { rootMargin: '260px 0px' },
          );
          obs.observe(el);
          return () => obs.disconnect();
        }, [inView, collapsed]);

        React.useEffect(() => {
          if (!src) {
            setAssetState({ loading: false, text: inlineCode, error: null, resolvedPath: null });
            return undefined;
          }
          const ac = new AbortController();
          setAssetState((prev) => ({ ...prev, loading: true, error: null }));
          const qs = new URLSearchParams();
          qs.set('src', src);
          if (docPath) qs.set('baseFile', docPath);
          if (sessionId) qs.set('sessionId', sessionId);
          apiFetch(`/asset?${qs.toString()}`, { method: 'GET', signal: ac.signal })
            .then((data) => {
              if (ac.signal.aborted) return;
              setAssetState({
                loading: false,
                text: typeof data.content === 'string' ? data.content : '',
                error: null,
                resolvedPath: data.path || null,
              });
            })
            .catch((err) => {
              if (ac.signal.aborted) return;
              setAssetState({
                loading: false,
                text: null,
                error: err?.message || t('assetFailed'),
                resolvedPath: null,
              });
            });
          return () => ac.abort();
        }, [src, inlineCode, docPath, sessionId, revision, assetReloadTick, t]);

        const rawJson = assetState.text || '';
        const stableCallId = React.useMemo(
          () => `dms:${hashString(docPath || 'doc')}:${index}:${hashString(src || toolName)}`,
          [docPath, index, src, toolName],
        );
        const payloadSig = React.useMemo(() => hashString(rawJson), [rawJson]);

        const toolEntry = React.useMemo(() => findToolViewEntry(toolName), [toolName, slotVer]);

        const parsedCheck = React.useMemo(() => {
          if (!rawJson || !rawJson.trim()) return { ok: false, parsed: null };
          try {
            const obj = JSON.parse(rawJson);
            return { ok: obj !== null && typeof obj === 'object', parsed: obj };
          } catch {
            return { ok: false, parsed: null };
          }
        }, [rawJson]);

        const displayTitle = title || (typeof parsedCheck.parsed?.title === 'string' ? parsedCheck.parsed.title : '') || toolName;

        const injectedProps = React.useMemo(() => {
          if (!toolEntry || typeof toolEntry.inject !== 'function') return {};
          try {
            return toolEntry.inject(sessionId) || {};
          } catch {
            return {};
          }
        }, [toolEntry, sessionId]);

        const syntheticBlock = React.useMemo(() => {
          if (!parsedCheck.ok) return null;
          return {
            kind: 'tool-result',
            seq: 0,
            time: 0,
            callId: stableCallId,
            name: toolName,
            args: createSyntheticToolArgs(parsedCheck.parsed),
            call: {
              name: toolName,
              argsRaw: rawJson,
              args: parsedCheck.parsed,
            },
            callTime: null,
            meta: { ok: true },
            content: [],
            isError: false,
            subCalls: [],
          };
        }, [parsedCheck.ok, parsedCheck.parsed, toolName, rawJson, stableCallId]);

        // P1-6: real UseDisclosure contract ({ expanded, setExpanded, toggle })
        const useBridgeDisclosure = React.useCallback((initial = true) => {
          const [expanded, setExpanded] = React.useState(Boolean(initial));
          const toggle = React.useCallback(() => setExpanded((v) => !v), []);
          return { expanded, setExpanded, toggle };
        }, []);

        const openExternalAsset = () => {
          if (!src || !sessionId) return;
          const targetPath = assetState.resolvedPath || resolveRelativePath(docPath, src);
          try {
            ctx.sidebarRight?.openResource?.(buildSessionFileAddress(sessionId, targetPath));
          } catch {
            // ignore
          }
        };

        const headerBar = h(
          'div',
          { className: 'dms-tool-bar' },
          h(
            'div',
            { className: 'dms-tool-bar-left' },
            h('span', { className: 'dms-tool-badge' }, `dsh-tool:${toolName}`),
            src
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-tool-src-link',
                    title: `${t('openAsset')}: ${src}`,
                    onClick: openExternalAsset,
                  },
                  src,
                )
              : h('span', null, t('inlineSourceTag')),
          ),
          h(
            'div',
            { className: 'dms-tool-bar-right' },
            onQuoteTool &&
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-tool-mini-btn',
                  title: t('quoteToChat'),
                  onClick: () =>
                    onQuoteTool({
                      toolName,
                      title: displayTitle,
                      src,
                      resolvedPath: assetState.resolvedPath || (src ? resolveRelativePath(docPath, src) : null),
                      inlineJson: !src ? rawJson : null,
                      startLine: block.startLine,
                      endLine: block.endLine,
                    }),
                },
                `❝ ${t('quoteShort')}`,
              ),
            onEditBlock &&
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-tool-mini-btn',
                  onClick: onEditBlock,
                },
                t('editBlock'),
              ),
            src &&
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-tool-mini-btn',
                  onClick: () => setAssetReloadTick((x) => x + 1),
                },
                t('reloadAsset'),
              ),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-tool-mini-btn',
                onClick: () => setShowSource((v) => !v),
              },
              showSource ? t('hideSource') : t('showSource'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-tool-mini-btn',
                onClick: () => setCollapsed((v) => !v),
              },
              collapsed ? t('expandCard') : t('collapseCard'),
            ),
          ),
        );

        let bodyNode;
        if (collapsed) {
          bodyNode = h(
            'div',
            { className: 'dms-tool-collapsed' },
            h('span', null, displayTitle),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-tool-mini-btn',
                onClick: () => {
                  setCollapsed(false);
                  setInView(true);
                },
              },
              t('expandCard'),
            ),
          );
        } else if (assetState.loading) {
          bodyNode = h('div', { className: 'dms-tool-placeholder' }, h('span', null, t('assetLoading')));
        } else if (assetState.error) {
          bodyNode = h(
            'div',
            { className: 'dms-tool-diag' },
            h('div', null, `${t('assetFailed')}: ${assetState.error}`),
          );
        } else if (!inView) {
          bodyNode = h(
            'div',
            { className: 'dms-tool-placeholder' },
            h('span', null, `${displayTitle} · ${t('lazyPlaceholder')}`),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-tool-mini-btn',
                onClick: () => setInView(true),
              },
              t('loadNow'),
            ),
          );
        } else if (!toolEntry) {
          bodyNode = h(
            'div',
            { className: 'dms-tool-diag' },
            h('div', null, t('toolNotFound', { tool: toolName })),
            h('pre', { className: 'dms-code-pre' }, rawJson.slice(0, 8000)),
          );
        } else if (!parsedCheck.ok || !syntheticBlock) {
          bodyNode = h(
            'div',
            { className: 'dms-tool-diag' },
            h('div', null, t('invalidToolJson', { tool: toolName })),
            h('pre', { className: 'dms-code-pre' }, rawJson.slice(0, 8000)),
          );
        } else {
          const Comp = toolEntry.component;
          const entryT = toolEntry.locale && ctx.locale?.bind ? ctx.locale.bind(toolEntry.locale) : (k) => k;
          const openFileFallback = (filePath, opts) => {
            if (!sessionId) return;
            const resolved = resolveRelativePath(docPath, filePath);
            ctx.sidebarRight?.openResource?.(
              buildSessionFileAddress(sessionId, resolved),
              opts?.line ? { params: { line: opts.line } } : undefined,
            );
          };
          const fallbackLoadImage = Object.assign(
            () => Promise.resolve(undefined),
            { peek: () => undefined },
          );
          const fallbackResolveFilePath = (filePath) => resolveRelativePath(docPath, filePath);
          const fallbackContextMenu = () => ({ getTriggerProps: () => ({}) });
          const fallbackRenderSlot = () => null;
          bodyNode = h(
            BlockErrorBoundary,
            {
              resetKey: `${stableCallId}:${payloadSig}:${slotVer}`,
              fallback: (err) =>
                h(
                  'div',
                  { className: 'dms-tool-diag' },
                  h('div', null, `${t('renderedFallback')} (${err?.message || 'Error'})`),
                  h('pre', { className: 'dms-code-pre' }, rawJson.slice(0, 8000)),
                ),
            },
            h(Comp, {
              ...sharedStandardProps,
              ...injectedProps,
              key: `${stableCallId}:${payloadSig}`,
              phase: 'result',
              callId: stableCallId,
              toolName,
              block: syntheticBlock,
              sessionId,
              t: entryT,
              useContextMenu: injectedProps.useContextMenu || sharedStandardProps.useContextMenu || fallbackContextMenu,
              openFile: injectedProps.openFile || openFileFallback,
              loadImage: injectedProps.loadImage || fallbackLoadImage,
              resolveFilePath: injectedProps.resolveFilePath || fallbackResolveFilePath,
              renderSlot: injectedProps.renderSlot || fallbackRenderSlot,
              useDisclosure: useBridgeDisclosure,
            }),
          );
        }

        return h(
          'div',
          {
            ref: containerRef,
            className: 'dms-tool-wrap',
            'data-dms-tool': toolName,
          },
          headerBar,
          bodyNode,
          showSource && h('pre', { className: 'dms-code-pre' }, rawJson || block.raw),
        );
      }

      // ---------------------------------------------------------------------
      // Slash Command Catalog & Popover Menu
      // ---------------------------------------------------------------------
      function getSlashCommands(t) {
        return [
          { id: 'paragraph', glyph: 'T', label: t('blockPara'), hint: 'text', keywords: 'text p para zhengwen 正文 段落', template: '' },
          { id: 'h1', glyph: 'H1', label: t('blockH1'), hint: '#', keywords: 'h1 heading1 biaoti 标题 一级', template: '# ' },
          { id: 'h2', glyph: 'H2', label: t('blockH2'), hint: '##', keywords: 'h2 heading2 biaoti 标题 二级', template: '## ' },
          { id: 'h3', glyph: 'H3', label: t('blockH3'), hint: '###', keywords: 'h3 heading3 biaoti 标题 三级', template: '### ' },
          { id: 'ul', glyph: '•', label: t('blockUl'), hint: '-', keywords: 'ul bullet list liebiao 列表 无序', template: '- ' },
          { id: 'ol', glyph: '1.', label: t('blockOl'), hint: '1.', keywords: 'ol number list liebiao 列表 有序', template: '1. ' },
          { id: 'todo', glyph: '☑', label: t('blockTodo'), hint: '- [ ]', keywords: 'todo task check daiban 待办 清单', template: '- [ ] ' },
          {
            id: 'table',
            glyph: '⊞',
            label: t('blockTable'),
            hint: '| |',
            keywords: 'table grid biaoge 表格',
            template: `| ${t('colHeaderDefault')} 1 | ${t('colHeaderDefault')} 2 | ${t('colHeaderDefault')} 3 |\n| --- | --- | --- |\n|  |  |  |\n|  |  |  |`,
          },
          { id: 'quote', glyph: '❝', label: t('blockQuote'), hint: '>', keywords: 'quote blockquote yinyong 引用', template: '> ' },
          { id: 'math', glyph: '∑', label: t('blockMath'), hint: '$$', keywords: 'math latex katex formula gongshi 公式', template: '$$\n\n$$' },
          { id: 'code', glyph: '</>', label: t('blockCode'), hint: '```', keywords: 'code fence daima 代码', template: '```\n\n```' },
          { id: 'divider', glyph: '—', label: t('blockDivider'), hint: '---', keywords: 'hr divider line fengexian 分隔线', template: '---' },
        ];
      }

      function SlashCommandMenu({ query, activeIndex, t, onSelect, onHover }) {
        const all = React.useMemo(() => getSlashCommands(t), [t]);
        const q = String(query || '').trim().toLowerCase();
        const items = React.useMemo(
          () => (!q ? all : all.filter((c) => c.label.toLowerCase().includes(q) || c.keywords.includes(q) || c.id.includes(q))),
          [all, q],
        );

        return h(
          'div',
          {
            className: 'dms-popover-menu',
            style: { left: '10px', top: 'calc(100% + 4px)' },
            onMouseDown: (ev) => ev.preventDefault(),
          },
          items.length === 0
            ? h('div', { className: 'dms-menu-section' }, t('slashNoMatch'))
            : items.map((item, idx) =>
                h(
                  'button',
                  {
                    key: item.id,
                    type: 'button',
                    className: 'dms-menu-row',
                    'data-active': idx === activeIndex ? 'true' : 'false',
                    onMouseEnter: () => onHover(idx),
                    onClick: () => onSelect(item),
                  },
                  h(
                    'span',
                    { className: 'dms-menu-row-left' },
                    h('span', { className: 'dms-menu-glyph' }, item.glyph),
                    h('span', null, item.label),
                  ),
                  h('span', { className: 'dms-menu-hint' }, item.hint),
                ),
              ),
        );
      }

      // ---------------------------------------------------------------------
      // Block Context Action Menu (`⋮⋮` click)
      // ---------------------------------------------------------------------
      function BlockActionMenu({
        blk,
        t,
        onClose,
        onQuoteBlock,
        onConvert,
        onInsertAbove,
        onInsertBelow,
        onDuplicate,
        onEditSource,
        onMoveBlock,
        onDelete,
      }) {
        const ref = React.useRef(null);
        const onCloseRef = React.useRef(onClose);
        onCloseRef.current = onClose;
        React.useEffect(() => {
          const onDown = (ev) => {
            if (!ref.current || ref.current.contains(ev.target)) return;
            // Let clicking the menu's own trigger button toggle it closed in onClick instead of closing on mousedown and reopening on click.
            if (ev.target?.closest?.('.dms-block-gutter[data-open="true"] .dms-gutter-btn[data-drag="true"]')) return;
            onCloseRef.current();
          };
          const onKey = (ev) => {
            if (ev.key === 'Escape') {
              ev.stopPropagation();
              onCloseRef.current();
            }
          };
          window.addEventListener('mousedown', onDown, true);
          window.addEventListener('keydown', onKey, true);
          return () => {
            window.removeEventListener('mousedown', onDown, true);
            window.removeEventListener('keydown', onKey, true);
          };
        }, []);

        const canConvert = blk.kind === 'prose' && blk.subkind !== 'table' && blk.subkind !== 'frontmatter' && blk.subkind !== 'hr' && blk.subkind !== 'comment';
        const turnTargets = [
          ['paragraph', 'T', t('blockPara')],
          ['h1', 'H1', t('blockH1')],
          ['h2', 'H2', t('blockH2')],
          ['h3', 'H3', t('blockH3')],
          ['ul', '•', t('blockUl')],
          ['ol', '1.', t('blockOl')],
          ['todo', '☑', t('blockTodo')],
          ['quote', '❝', t('blockQuote')],
          ['code', '</>', t('blockCode')],
        ];

        return h(
          'div',
          {
            ref,
            className: 'dms-popover-menu',
            style: { left: '4px', top: '28px' },
            onClick: (ev) => ev.stopPropagation(),
          },
          onQuoteBlock &&
            h(
              'button',
              {
                type: 'button',
                className: 'dms-menu-row',
                onClick: () => { onQuoteBlock(); onClose(); },
              },
              h(
                'span',
                { className: 'dms-menu-row-left' },
                h('span', { className: 'dms-menu-glyph' }, '❝'),
                h('span', null, t('quoteBlockToChat')),
              ),
            ),
          onQuoteBlock && h('div', { className: 'dms-menu-sep' }),
          h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { onInsertAbove(); onClose(); } }, t('insertAbove')),
          h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { onInsertBelow(); onClose(); } }, t('insertBelow')),
          h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { onDuplicate(); onClose(); } }, t('duplicateBlock')),
          h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { onEditSource(); onClose(); } }, t('editAsSource')),
          onMoveBlock && h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { onMoveBlock(); onClose(); } }, t('moveBlock')),
          canConvert && h('div', { className: 'dms-menu-sep' }),
          canConvert && h('div', { className: 'dms-menu-section' }, t('turnInto')),
          canConvert &&
            turnTargets.map(([kind, glyph, label]) =>
              h(
                'button',
                {
                  key: kind,
                  type: 'button',
                  className: 'dms-menu-row',
                  onClick: () => { onConvert(kind); onClose(); },
                },
                h(
                  'span',
                  { className: 'dms-menu-row-left' },
                  h('span', { className: 'dms-menu-glyph' }, glyph),
                  h('span', null, label),
                ),
              ),
            ),
          h('div', { className: 'dms-menu-sep' }),
          h(
            'button',
            {
              type: 'button',
              className: 'dms-menu-row',
              'data-danger': 'true',
              onClick: () => { onDelete(); onClose(); },
            },
            t('deleteBlock'),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Visual Table Editor (Notion-style Interactive Grid)
      // ---------------------------------------------------------------------
      function VisualTableBlock({
        raw,
        editable,
        interactive,
        initialCell,
        resourceAddress,
        useResource,
        sessionId,
        useTabInfo,
        addResource,
        t,
        onCommit,
        onBlurSave,
        onDone,
        onQuoteTable,
        onEditRawSource,
      }) {
        const table = React.useMemo(() => parseGfmTable(raw), [raw]);
        const wrapRef = React.useRef(null);
        const [focusedCell, setFocusedCell] = React.useState(() => initialCell || { row: 0, col: 0 });
        const [openColMenu, setOpenColMenu] = React.useState(null);
        const [openRowMenu, setOpenRowMenu] = React.useState(null);
        const cellInputRef = React.useRef(null);

        // Clicking outside the active visual table exits back to native MarkdownBody seamlessly!
        React.useEffect(() => {
          if (typeof onDone !== 'function') return undefined;
          const onOutsideDown = (ev) => {
            if (ev.target?.closest?.('.dms-block-gutter, .dms-popover-menu')) return;
            if (wrapRef.current && !wrapRef.current.contains(ev.target)) {
              if (typeof onBlurSave === 'function') onBlurSave();
              onDone();
            }
          };
          document.addEventListener('mousedown', onOutsideDown, true);
          return () => document.removeEventListener('mousedown', onOutsideDown, true);
        }, [onDone, onBlurSave]);

        React.useEffect(() => {
          if (openColMenu === null && openRowMenu === null) return undefined;
          const onDown = () => {
            setOpenColMenu(null);
            setOpenRowMenu(null);
          };
          window.addEventListener('mousedown', onDown);
          return () => window.removeEventListener('mousedown', onDown);
        }, [openColMenu, openRowMenu]);

        React.useLayoutEffect(() => {
          const el = cellInputRef.current;
          if (!el) return;
          el.style.height = 'auto';
          el.style.height = `${Math.max(20, el.scrollHeight)}px`;
        }, [focusedCell, raw]);

        if (!table) {
          return h(ProseChunk, {
            text: raw,
            isFirst: false,
            interactive,
            refDefSuffix: '',
            resourceAddress,
            useResource,
            sessionId,
            useTabInfo,
            addResource,
          });
        }

        const commitTable = (nextTable, forceUndo = true) => {
          onCommit(serializeGfmTable(nextTable), forceUndo ? 'force' : 'coalesce', forceUndo);
        };

        const updateCell = (rowIdx, colIdx, val) => {
          if (rowIdx === -1) {
            const headers = table.headers.slice();
            headers[colIdx] = val;
            commitTable({ ...table, headers }, false);
          } else {
            const rows = table.rows.map((r, ri) => (ri === rowIdx ? r.map((c, ci) => (ci === colIdx ? val : c)) : r));
            commitTable({ ...table, rows }, false);
          }
        };

        const addRowAt = (idx) => {
          const empty = Array.from({ length: table.headers.length }, () => '');
          const rows = table.rows.slice();
          rows.splice(idx, 0, empty);
          commitTable({ ...table, rows }, true);
          setFocusedCell({ row: idx, col: 0 });
        };

        const deleteRowAt = (idx) => {
          const rows = table.rows.filter((_, i) => i !== idx);
          commitTable({ ...table, rows }, true);
          setFocusedCell(null);
        };

        const moveRow = (idx, delta) => {
          const target = idx + delta;
          if (target < 0 || target >= table.rows.length) return;
          const rows = table.rows.slice();
          const [item] = rows.splice(idx, 1);
          rows.splice(target, 0, item);
          commitTable({ ...table, rows }, true);
        };

        const addColAt = (idx) => {
          const headers = table.headers.slice();
          const alignments = table.alignments.slice();
          headers.splice(idx, 0, `${t('colHeaderDefault')} ${headers.length + 1}`);
          alignments.splice(idx, 0, null);
          const rows = table.rows.map((r) => {
            const copy = r.slice();
            copy.splice(idx, 0, '');
            return copy;
          });
          commitTable({ headers, alignments, rows }, true);
          setFocusedCell({ row: -1, col: idx });
        };

        const deleteColAt = (idx) => {
          if (table.headers.length <= 1) return;
          const headers = table.headers.filter((_, i) => i !== idx);
          const alignments = table.alignments.filter((_, i) => i !== idx);
          const rows = table.rows.map((r) => r.filter((_, i) => i !== idx));
          commitTable({ headers, alignments, rows }, true);
          setFocusedCell(null);
        };

        const moveCol = (idx, delta) => {
          const target = idx + delta;
          if (target < 0 || target >= table.headers.length) return;
          const swap = (arr) => {
            const copy = arr.slice();
            const [item] = copy.splice(idx, 1);
            copy.splice(target, 0, item);
            return copy;
          };
          commitTable({
            headers: swap(table.headers),
            alignments: swap(table.alignments),
            rows: table.rows.map(swap),
          }, true);
        };

        const setColAlign = (idx, align) => {
          const alignments = table.alignments.slice();
          alignments[idx] = align;
          commitTable({ ...table, alignments }, true);
        };

        const handleCellKeyDown = (ev, rowIdx, colIdx) => {
          const colCount = table.headers.length;
          const rowCount = table.rows.length;
          if (ev.key === 'Escape') {
            ev.preventDefault();
            ev.stopPropagation();
            setFocusedCell(null);
            if (typeof onBlurSave === 'function') onBlurSave();
            if (typeof onDone === 'function') onDone();
            return;
          }
          if (ev.key === 'Tab') {
            ev.preventDefault();
            if (ev.shiftKey) {
              if (colIdx > 0) setFocusedCell({ row: rowIdx, col: colIdx - 1 });
              else if (rowIdx > -1) setFocusedCell({ row: rowIdx - 1, col: colCount - 1 });
            } else {
              if (colIdx + 1 < colCount) setFocusedCell({ row: rowIdx, col: colIdx + 1 });
              else if (rowIdx + 1 < rowCount) setFocusedCell({ row: rowIdx + 1, col: 0 });
              else addRowAt(rowCount);
            }
            return;
          }
          if (ev.key === 'Enter' && !ev.shiftKey) {
            ev.preventDefault();
            if (rowIdx + 1 < rowCount) setFocusedCell({ row: rowIdx + 1, col: colIdx });
            else addRowAt(rowCount);
          }
        };

        const renderCellBody = (val, rowIdx, colIdx, align) => {
          const isFocused = editable && focusedCell && focusedCell.row === rowIdx && focusedCell.col === colIdx;
          const textAlign = align || 'left';
          if (isFocused) {
            return h(
              'div',
              { className: 'dms-table-cell-inner', 'data-focused': 'true', style: { textAlign } },
              h('textarea', {
                ref: cellInputRef,
                autoFocus: true,
                rows: 1,
                className: 'dms-table-cell-input',
                style: { textAlign },
                value: val,
                spellCheck: false,
                onChange: (ev) => updateCell(rowIdx, colIdx, ev.target.value),
                onKeyDown: (ev) => handleCellKeyDown(ev, rowIdx, colIdx),
                onBlur: () => {
                  setFocusedCell((cur) => (cur && cur.row === rowIdx && cur.col === colIdx ? null : cur));
                  if (typeof onBlurSave === 'function') onBlurSave();
                },
              }),
            );
          }

          const hasRichSyntax = /[*`$~\[\]\\]|<br/i.test(val);
          return h(
            'div',
            {
              className: 'dms-table-cell-inner',
              style: { textAlign },
              onClick: (ev) => {
                if (!editable) return;
                if (ev.target?.closest?.('a')) return;
                ev.stopPropagation();
                setFocusedCell({ row: rowIdx, col: colIdx });
              },
            },
            hasRichSyntax
              ? h(
                  'div',
                  { style: { width: '100%', minWidth: 0 } },
                  h(ProseChunk, {
                    text: val.replace(/<br\s*\/?>/gi, '  \n'),
                    isFirst: false,
                    interactive: false,
                    refDefSuffix: '',
                    resourceAddress,
                    useResource,
                    sessionId,
                    useTabInfo,
                    addResource,
                  }),
                )
              : h('span', { style: { width: '100%' } }, val || '\u00a0'),
          );
        };

        return h(
          'div',
          { ref: wrapRef, className: 'dms-table-wrap', onClick: (ev) => ev.stopPropagation() },
          editable &&
            h(
              'div',
              { className: 'dms-table-headbar' },
              h('span', null, `${t('tableTitle')} · ${table.rows.length + 1} × ${table.headers.length}`),
              h(
                'div',
                { className: 'dms-edit-group' },
                onQuoteTable &&
                  h('button', { type: 'button', className: 'dms-fmt-btn', onClick: onQuoteTable }, t('quoteTableToChat')),
                h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => addRowAt(table.rows.length) }, `+ ${t('addRow')}`),
                h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => addColAt(table.headers.length) }, `+ ${t('addCol')}`),
                h('button', { type: 'button', className: 'dms-fmt-btn', onClick: onEditRawSource }, t('tableSourceMode')),
                typeof onDone === 'function' &&
                  h('button', { type: 'button', className: 'dms-fmt-btn', 'data-active': 'true', onClick: () => { if (typeof onBlurSave === 'function') onBlurSave(); onDone(); } }, t('doneBlock')),
              ),
            ),
          h(
            'div',
            { className: 'dms-table-grid-shell' },
            h(
              'div',
              { className: 'dms-table-scroll' },
              h(
                'table',
                { className: 'dms-table' },
                h(
                  'thead',
                  null,
                  h(
                    'tr',
                    null,
                    editable && h('th', { className: 'dms-table-row-ctrl-col' }, ''),
                    table.headers.map((headerText, ci) =>
                      h(
                        'th',
                        { key: ci },
                        renderCellBody(headerText, -1, ci, table.alignments[ci]),
                        editable &&
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'dms-table-col-menu-btn',
                              'data-open': openColMenu === ci ? 'true' : 'false',
                              onMouseDown: (ev) => ev.stopPropagation(),
                              onClick: (ev) => {
                                ev.stopPropagation();
                                setOpenRowMenu(null);
                                setOpenColMenu((cur) => (cur === ci ? null : ci));
                              },
                            },
                            '▾',
                          ),
                        editable && openColMenu === ci &&
                          h(
                            'div',
                            {
                              className: 'dms-popover-menu',
                              style: { right: '2px', top: '26px', minWidth: '150px' },
                              onMouseDown: (ev) => ev.stopPropagation(),
                            },
                            h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { setColAlign(ci, 'left'); setOpenColMenu(null); } }, t('alignLeft')),
                            h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { setColAlign(ci, 'center'); setOpenColMenu(null); } }, t('alignCenter')),
                            h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { setColAlign(ci, 'right'); setOpenColMenu(null); } }, t('alignRight')),
                            h('div', { className: 'dms-menu-sep' }),
                            h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { addColAt(ci); setOpenColMenu(null); } }, t('insertColLeft')),
                            h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { addColAt(ci + 1); setOpenColMenu(null); } }, t('insertColRight')),
                            ci > 0 && h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { moveCol(ci, -1); setOpenColMenu(null); } }, t('moveColLeft')),
                            ci + 1 < table.headers.length && h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { moveCol(ci, 1); setOpenColMenu(null); } }, t('moveColRight')),
                            table.headers.length > 1 && h('div', { className: 'dms-menu-sep' }),
                            table.headers.length > 1 &&
                              h('button', { type: 'button', className: 'dms-menu-row', 'data-danger': 'true', onClick: () => { deleteColAt(ci); setOpenColMenu(null); } }, t('deleteCol')),
                          ),
                      ),
                    ),
                  ),
                ),
                h(
                  'tbody',
                  null,
                  table.rows.map((rowCells, ri) =>
                    h(
                      'tr',
                      { key: ri },
                      editable &&
                        h(
                          'td',
                          { className: 'dms-table-row-ctrl-col' },
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'dms-gutter-btn',
                              onMouseDown: (ev) => ev.stopPropagation(),
                              onClick: (ev) => {
                                ev.stopPropagation();
                                setOpenColMenu(null);
                                setOpenRowMenu((cur) => (cur === ri ? null : ri));
                              },
                            },
                            '⋮',
                          ),
                          openRowMenu === ri &&
                            h(
                              'div',
                              {
                                className: 'dms-popover-menu',
                                style: { left: '22px', top: '4px', minWidth: '140px' },
                                onMouseDown: (ev) => ev.stopPropagation(),
                              },
                              h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { addRowAt(ri); setOpenRowMenu(null); } }, t('insertRowAbove')),
                              h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { addRowAt(ri + 1); setOpenRowMenu(null); } }, t('insertRowBelow')),
                              ri > 0 && h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { moveRow(ri, -1); setOpenRowMenu(null); } }, t('moveRowUp')),
                              ri + 1 < table.rows.length && h('button', { type: 'button', className: 'dms-menu-row', onClick: () => { moveRow(ri, 1); setOpenRowMenu(null); } }, t('moveRowDown')),
                              h('div', { className: 'dms-menu-sep' }),
                              h('button', { type: 'button', className: 'dms-menu-row', 'data-danger': 'true', onClick: () => { deleteRowAt(ri); setOpenRowMenu(null); } }, t('deleteRow')),
                            ),
                        ),
                      rowCells.map((cellVal, ci) =>
                        h('td', { key: ci }, renderCellBody(cellVal, ri, ci, table.alignments[ci])),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            editable &&
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-table-add-col',
                  title: t('addCol'),
                  onClick: () => addColAt(table.headers.length),
                },
                '+',
              ),
          ),
          editable &&
            h(
              'button',
              {
                type: 'button',
                className: 'dms-table-add-row',
                onClick: () => addRowAt(table.rows.length),
              },
              `+ ${t('addRow')}`,
            ),
        );
      }

      // ---------------------------------------------------------------------
      // Visual Frontmatter Properties Block (Notion Page Properties)
      // ---------------------------------------------------------------------
      function VisualFrontmatterBlock({ raw, t, onCommit, onBlurSave, onDone, onEditRawSource }) {
        const parsed = React.useMemo(() => parseFrontmatterProps(raw), [raw]);
        const [tagDrafts, setTagDrafts] = React.useState({});
        const cardRef = React.useRef(null);

        React.useEffect(() => {
          if (typeof onDone !== 'function') return undefined;
          const onOutsideDown = (ev) => {
            if (ev.target?.closest?.('.dms-block-gutter, .dms-popover-menu')) return;
            if (cardRef.current && !cardRef.current.contains(ev.target)) {
              if (typeof onBlurSave === 'function') onBlurSave();
              onDone();
            }
          };
          document.addEventListener('mousedown', onOutsideDown, true);
          return () => document.removeEventListener('mousedown', onOutsideDown, true);
        }, [onDone, onBlurSave]);

        if (parsed.complex) {
          return h(
            'div',
            { ref: cardRef, className: 'dms-fm-card' },
            h(
              'div',
              { className: 'dms-fm-head' },
              h('span', null, `${t('fmTitle')} · ${t('fmComplexNotice')}`),
              h(
                'div',
                { className: 'dms-edit-group' },
                h('button', { type: 'button', className: 'dms-fmt-btn', onClick: onEditRawSource }, t('editAsSource')),
                typeof onDone === 'function' &&
                  h('button', { type: 'button', className: 'dms-fmt-btn', 'data-active': 'true', onClick: onDone }, t('doneBlock')),
              ),
            ),
            h('pre', { className: 'dms-code-pre', style: { marginTop: '4px' } }, raw),
          );
        }

        const props = parsed.props;
        const saveProps = (nextProps, force = true) => {
          onCommit(serializeFrontmatterProps(nextProps), force ? 'force' : 'coalesce', force);
        };

        return h(
          'div',
          { ref: cardRef, className: 'dms-fm-card', onClick: (ev) => ev.stopPropagation() },
          h(
            'div',
            { className: 'dms-fm-head' },
            h('span', null, t('fmTitle')),
            h(
              'div',
              { className: 'dms-edit-group' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-fmt-btn',
                  onClick: () => saveProps([...props, { key: 'property', kind: 'scalar', value: '' }], true),
                },
                `+ ${t('fmAddProp')}`,
              ),
              h('button', { type: 'button', className: 'dms-fmt-btn', onClick: onEditRawSource }, t('tableSourceMode')),
              typeof onDone === 'function' &&
                h('button', { type: 'button', className: 'dms-fmt-btn', 'data-active': 'true', onClick: () => { if (typeof onBlurSave === 'function') onBlurSave(); onDone(); } }, t('doneBlock')),
            ),
          ),
          h(
            'div',
            { className: 'dms-fm-rows' },
            props.map((p, idx) =>
              h(
                'div',
                { key: idx, className: 'dms-fm-row' },
                h('input', {
                  type: 'text',
                  className: 'dms-fm-key',
                  value: p.key,
                  placeholder: t('fmKeyPlaceholder'),
                  onChange: (ev) => {
                    const next = props.map((x, i) => (i === idx ? { ...x, key: ev.target.value } : x));
                    saveProps(next, false);
                  },
                  onBlur: () => { if (typeof onBlurSave === 'function') onBlurSave(); },
                }),
                p.kind === 'list'
                  ? h(
                      'div',
                      { className: 'dms-fm-tags' },
                      (p.value || []).map((tag, ti) =>
                        h(
                          'span',
                          { key: ti, className: 'dms-fm-tag' },
                          h('span', null, tag),
                          h(
                            'button',
                            {
                              type: 'button',
                              onClick: () => {
                                const next = props.map((x, i) =>
                                  i === idx ? { ...x, value: x.value.filter((_, j) => j !== ti) } : x,
                                );
                                saveProps(next, true);
                              },
                            },
                            '×',
                          ),
                        ),
                      ),
                      h('input', {
                        type: 'text',
                        className: 'dms-fm-tag-input',
                        placeholder: t('fmAddTag'),
                        value: tagDrafts[idx] || '',
                        onChange: (ev) => setTagDrafts((d) => ({ ...d, [idx]: ev.target.value })),
                        onKeyDown: (ev) => {
                          if (ev.key === 'Enter' && (tagDrafts[idx] || '').trim()) {
                            ev.preventDefault();
                            const added = tagDrafts[idx].trim();
                            const next = props.map((x, i) =>
                              i === idx ? { ...x, value: [...(x.value || []), added] } : x,
                            );
                            saveProps(next, true);
                            setTagDrafts((d) => ({ ...d, [idx]: '' }));
                          }
                        },
                      }),
                    )
                  : h('input', {
                      type: 'text',
                      className: 'dms-fm-val',
                      value: p.value,
                      placeholder: t('fmValPlaceholder'),
                      onChange: (ev) => {
                        const next = props.map((x, i) => (i === idx ? { ...x, value: ev.target.value } : x));
                        saveProps(next, false);
                      },
                      onBlur: () => { if (typeof onBlurSave === 'function') onBlurSave(); },
                    }),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-gutter-btn',
                    title: t('deleteBlock'),
                    onClick: () => saveProps(props.filter((_, i) => i !== idx), true),
                  },
                  '×',
                ),
              ),
            ),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Live Split Equation Editor (`$$ ... $$` with real-time KaTeX preview)
      // ---------------------------------------------------------------------
      function LiveMathBlockEditor({
        value,
        resourceAddress,
        useResource,
        sessionId,
        useTabInfo,
        addResource,
        t,
        onChange,
        onDone,
        onSave,
        isGutterPointerDown,
      }) {
        const ref = React.useRef(null);
        const innerTex = React.useMemo(() => {
          const s = String(value || '').trim();
          if (s.startsWith('$$') && s.endsWith('$$') && s.length >= 4) {
            return s.slice(2, -2).trim();
          }
          return s.replace(/^\$\$|\$\$$/g, '').trim();
        }, [value]);

        React.useLayoutEffect(() => {
          const el = ref.current;
          if (!el) return;
          el.style.height = 'auto';
          el.style.height = `${Math.max(44, el.scrollHeight)}px`;
        }, [innerTex]);

        React.useEffect(() => {
          const el = ref.current;
          if (el) {
            el.focus();
            el.setSelectionRange(el.value.length, el.value.length);
          }
        }, []);

        const previewMarkdown = innerTex ? `$$\n${innerTex}\n$$` : '';

        return h(
          'div',
          { className: 'dms-math-editor', onClick: (ev) => ev.stopPropagation() },
          h(
            'div',
            { className: 'dms-math-preview-box' },
            h(
              'div',
              { className: 'dms-tool-bar', style: { marginBottom: '4px' } },
              h('span', null, t('mathPreviewLabel')),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-tool-mini-btn',
                  onMouseDown: (ev) => { ev.preventDefault(); onDone(); },
                },
                t('doneBlock'),
              ),
            ),
            previewMarkdown
              ? h(ProseChunk, {
                  text: previewMarkdown,
                  isFirst: false,
                  interactive: false,
                  refDefSuffix: '',
                  resourceAddress,
                  useResource,
                  sessionId,
                  useTabInfo,
                  addResource,
                })
              : h('div', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' } }, t('mathEmptyHint')),
          ),
          h(
            'div',
            { className: 'dms-math-src-box' },
            h('textarea', {
              ref,
              className: 'dms-block-textarea',
              'data-visual': 'code',
              value: innerTex,
              spellCheck: false,
              placeholder: 'J_z \\frac{d\\omega_z}{dt} = M_z',
              onChange: (ev) => onChange(`$$\n${ev.target.value}\n$$`),
              onKeyDown: (ev) => {
                if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
                  ev.preventDefault();
                  onSave();
                } else if (ev.key === 'Escape' || ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter')) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  onDone();
                }
              },
              onBlur: (ev) => {
                if (ev.relatedTarget?.closest?.('.dms-block-gutter') || isGutterPointerDown?.()) return;
                onDone();
              },
            }),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Inline Auto-Sizing Block Editor (Visual Typography + Floating Selection
      // Format Bubble + Slash Command Menu + Natural Enter/Backspace Flow)
      // ---------------------------------------------------------------------
      function InlineBlockEditor({
        value,
        subkind,
        caretAt,
        initialSlash,
        t,
        onChange,
        onDone,
        onMovePrev,
        onMoveNext,
        onSplitBlock,
        onMergePrev,
        onDeleteEmpty,
        onApplySlashCommand,
        onQuoteSelection,
        onSave,
        isGutterPointerDown,
      }) {
        const ref = React.useRef(null);
        const [selRange, setSelRange] = React.useState(null);
        const [slashOpen, setSlashOpen] = React.useState(Boolean(initialSlash));
        const [slashIdx, setSlashIdx] = React.useState(0);

        const visualStyle = getVisualEditStyle(value, subkind);
        const slashQuery = React.useMemo(() => {
          if (value.startsWith('/') && !value.includes('\n')) return value.slice(1);
          return '';
        }, [value]);
        const slashCommands = React.useMemo(() => getSlashCommands(t), [t]);
        const filteredSlash = React.useMemo(() => {
          const q = slashQuery.trim().toLowerCase();
          return !q
            ? slashCommands
            : slashCommands.filter((c) => c.label.toLowerCase().includes(q) || c.keywords.includes(q) || c.id.includes(q));
        }, [slashCommands, slashQuery]);

        React.useLayoutEffect(() => {
          const el = ref.current;
          if (!el) return;
          el.style.height = 'auto';
          el.style.height = `${Math.max(24, el.scrollHeight)}px`;
        }, [value, visualStyle]);

        React.useEffect(() => {
          const el = ref.current;
          if (!el) return;
          el.focus();
          const pos = typeof caretAt === 'number'
            ? Math.max(0, Math.min(el.value.length, caretAt))
            : caretAt === 'start'
              ? 0
              : el.value.length;
          try { el.setSelectionRange(pos, pos); } catch { /* ignore */ }
        }, []);

        const updateSelection = () => {
          const el = ref.current;
          if (!el) return;
          if (el.selectionStart !== el.selectionEnd) {
            setSelRange({ start: el.selectionStart, end: el.selectionEnd });
          } else {
            setSelRange(null);
          }
        };

        const applyInlineFormat = (before, after) => {
          const el = ref.current;
          if (!el) return;
          const s = el.selectionStart ?? 0;
          const e = el.selectionEnd ?? 0;
          if (s === e) return;
          const selected = value.slice(s, e);
          const alreadyWrapped = selected.startsWith(before) && selected.endsWith(after) && selected.length >= before.length + after.length;
          const nextPiece = alreadyWrapped
            ? selected.slice(before.length, selected.length - after.length)
            : `${before}${selected}${after}`;
          const nextVal = value.slice(0, s) + nextPiece + value.slice(e);
          onChange(nextVal, 'force');
          requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(s, s + nextPiece.length);
            updateSelection();
          });
        };

        const handleChange = (nextVal) => {
          // Markdown live shortcut triggers inside a single-line paragraph
          if (nextVal.startsWith('/') && !nextVal.includes('\n')) {
            setSlashOpen(true);
            setSlashIdx(0);
          } else if (slashOpen) {
            setSlashOpen(false);
          }
          onChange(nextVal, 'coalesce');
        };

        const pickSlash = (cmd) => {
          setSlashOpen(false);
          onApplySlashCommand(cmd);
        };

        const onKeyDown = (ev) => {
          const el = ev.currentTarget;
          if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
            ev.preventDefault();
            onSave();
            return;
          }

          // Slash menu keyboard navigation
          if (slashOpen) {
            if (ev.key === 'ArrowDown') {
              ev.preventDefault();
              setSlashIdx((i) => (filteredSlash.length > 0 ? (i + 1) % filteredSlash.length : 0));
              return;
            }
            if (ev.key === 'ArrowUp') {
              ev.preventDefault();
              setSlashIdx((i) => (filteredSlash.length > 0 ? (i - 1 + filteredSlash.length) % filteredSlash.length : 0));
              return;
            }
            if (ev.key === 'Enter' && !ev.shiftKey && filteredSlash.length > 0) {
              ev.preventDefault();
              pickSlash(filteredSlash[Math.min(slashIdx, filteredSlash.length - 1)]);
              return;
            }
            if (ev.key === 'Escape') {
              ev.preventDefault();
              ev.stopPropagation();
              setSlashOpen(false);
              return;
            }
          }

          if (ev.key === 'Escape') {
            ev.preventDefault();
            ev.stopPropagation();
            onDone();
            return;
          }

          if (ev.key === 'Tab') {
            ev.preventDefault();
            const s = el.selectionStart ?? 0;
            const e = el.selectionEnd ?? 0;
            const next = `${value.slice(0, s)}  ${value.slice(e)}`;
            onChange(next, 'coalesce');
            requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
            return;
          }

          // Natural Enter behavior (split block on prose/heading; continue/exit list on list)
          if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) {
            const s = el.selectionStart ?? 0;
            const e = el.selectionEnd ?? 0;
            const isCodeLike = visualStyle === 'code';

            if (!isCodeLike) {
              // Check if current line is a list item
              const lineStart = value.lastIndexOf('\n', Math.max(0, s - 1)) + 1;
              const currentLine = value.slice(lineStart, s);
              const listMatch = currentLine.match(/^([ \t]*)([-*+]|\d+[.)])([ \t]+)(\[[ xX]\][ \t]+)?(.*)$/);
              if (listMatch) {
                ev.preventDefault();
                const [, indent, marker, sp, todoBox, bodyAfter] = listMatch;
                const restOnLine = value.slice(e);
                const endOfLineIdx = restOnLine.indexOf('\n');
                const restBeforeNl = endOfLineIdx === -1 ? restOnLine : restOnLine.slice(0, endOfLineIdx);
                // Pressing Enter on an empty list item exits the list cleanly into a new paragraph below
                if (bodyAfter.trim() === '' && restBeforeNl.trim() === '') {
                  const before = value.slice(0, lineStart).replace(/\n$/, '');
                  const after = endOfLineIdx === -1 ? '' : restOnLine.slice(endOfLineIdx + 1);
                  onSplitBlock(before, after);
                } else {
                  let nextMarker = marker;
                  const numMatch = marker.match(/^(\d+)([.)])$/);
                  if (numMatch) nextMarker = `${Number(numMatch[1]) + 1}${numMatch[2]}`;
                  const nextPrefix = `${indent}${nextMarker}${sp}${todoBox ? '[ ] ' : ''}`;
                  const nextVal = `${value.slice(0, s)}\n${nextPrefix}${value.slice(e)}`;
                  onChange(nextVal, 'force');
                  const nextCaret = s + 1 + nextPrefix.length;
                  requestAnimationFrame(() => el.setSelectionRange(nextCaret, nextCaret));
                }
                return;
              }

              // Heading or plain paragraph: Enter splits into two blocks cleanly!
              if (subkind !== 'quote') {
                ev.preventDefault();
                const before = value.slice(0, s);
                const after = value.slice(e);
                onSplitBlock(before, after);
                return;
              }
            }
          }

          if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
            ev.preventDefault();
            onSplitBlock(value, '');
            return;
          }

          // Natural Backspace at caret 0: delete empty block, strip heading/quote prefix, or merge with previous block
          if (ev.key === 'Backspace' && el.selectionStart === 0 && el.selectionEnd === 0 && !ev.isComposing) {
            if (value.trim() === '') {
              ev.preventDefault();
              onDeleteEmpty();
              return;
            }
            const prefixMatch = value.match(/^ {0,3}(?:#{1,6}[ \t]+|>[ \t]?|(?:[-*+]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)/);
            if (prefixMatch) {
              ev.preventDefault();
              onChange(value.slice(prefixMatch[0].length), 'force');
              requestAnimationFrame(() => el.setSelectionRange(0, 0));
              return;
            }
            if (visualStyle !== 'code') {
              ev.preventDefault();
              onMergePrev();
              return;
            }
          }

          if (ev.key === 'ArrowUp' && el.selectionStart === 0 && el.selectionEnd === 0) {
            ev.preventDefault();
            onMovePrev();
            return;
          }
          if (ev.key === 'ArrowDown' && el.selectionStart === el.value.length && el.selectionEnd === el.value.length) {
            ev.preventDefault();
            onMoveNext();
          }
        };

        return h(
          'div',
          { className: 'dms-block-editor-shell', onClick: (ev) => ev.stopPropagation() },
          selRange &&
            h(
              'div',
              {
                className: 'dms-bubble-bar',
                onMouseDown: (ev) => ev.preventDefault(),
              },
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtBold'), onClick: () => applyInlineFormat('**', '**') }, 'B'),
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtItalic'), style: { fontStyle: 'italic' }, onClick: () => applyInlineFormat('*', '*') }, 'I'),
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtStrike'), style: { textDecoration: 'line-through' }, onClick: () => applyInlineFormat('~~', '~~') }, 'S'),
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtCode'), onClick: () => applyInlineFormat('`', '`') }, '</>'),
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtMath'), onClick: () => applyInlineFormat('$', '$') }, '$x$'),
              h('button', { type: 'button', className: 'dms-bubble-btn', title: t('fmtLink'), onClick: () => applyInlineFormat('[', '](https://)') }, '🔗'),
              onQuoteSelection && h('span', { className: 'dms-bubble-sep' }),
              onQuoteSelection &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-bubble-btn',
                    title: t('quoteToChat'),
                    onClick: () => {
                      const el = ref.current;
                      if (!el) return;
                      const selected = value.slice(el.selectionStart ?? 0, el.selectionEnd ?? 0).trim();
                      if (selected) onQuoteSelection(selected);
                    },
                  },
                  `❝ ${t('quoteShort')}`,
                ),
            ),
          h('textarea', {
            ref,
            className: 'dms-block-textarea',
            'data-visual': visualStyle,
            value,
            placeholder: t('slashPlaceholder'),
            spellCheck: false,
            onChange: (ev) => handleChange(ev.target.value),
            onKeyDown,
            onSelect: updateSelection,
            onMouseUp: updateSelection,
            onKeyUp: updateSelection,
            onBlur: (ev) => {
              setSelRange(null);
              setSlashOpen(false);
              if (ev.relatedTarget?.closest?.('.dms-block-gutter') || isGutterPointerDown?.()) return;
              onDone();
            },
          }),
          slashOpen &&
            h(SlashCommandMenu, {
              query: slashQuery,
              activeIndex: slashIdx,
              t,
              onHover: setSlashIdx,
              onSelect: pickSlash,
            }),
        );
      }

      // ---------------------------------------------------------------------
      // Component: In-place Notice Card when "Plugin support" is turned OFF
      // ---------------------------------------------------------------------
      function PluginDisabledPlaceholder({ badge, title, raw, t, onEnablePlugins, onEditBlock }) {
        const [showSource, setShowSource] = React.useState(false);
        return h(
          'div',
          { className: 'dms-plugin-off-card', onClick: (ev) => ev.stopPropagation() },
          h(
            'div',
            { className: 'dms-plugin-off-head' },
            h(
              'div',
              { className: 'dms-plugin-off-info' },
              h(IconSparkles, null),
              h('span', { className: 'dms-plugin-off-title' }, t('pluginDisabledTitle')),
              badge && h('span', { className: 'dms-tool-badge' }, badge),
              title && h('span', { className: 'dms-plugin-off-sub' }, title),
            ),
            h(
              'div',
              { className: 'dms-tool-bar-right' },
              onEditBlock &&
                h('button', { type: 'button', className: 'dms-tool-mini-btn', onClick: onEditBlock }, t('editBlock')),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-tool-mini-btn',
                  onClick: () => setShowSource((v) => !v),
                },
                showSource ? t('hideSource') : t('showSource'),
              ),
              onEnablePlugins &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-tool-mini-btn',
                    onClick: onEnablePlugins,
                  },
                  t('enablePluginsNow'),
                ),
            ),
          ),
          showSource && h('pre', { className: 'dms-code-pre' }, raw),
        );
      }

      // ---------------------------------------------------------------------
      // Component: Memoized Block Row (on-demand gutter SVG + viewport lazy mount)
      // ---------------------------------------------------------------------
      const StudioBlockRow = React.memo(function StudioBlockRow({
        blk,
        idx,
        isMounted,
        placeholderHeight,
        editable,
        interactive,
        isEditing,
        editingMeta,
        isMenuOpen,
        isDragging,
        dropPos,
        refDefSuffix,
        docPath,
        resourceAddress,
        useResource,
        sessionId,
        useTabInfo,
        addResource,
        revision,
        eagerToolMount,
        t,
        sharedStandardProps,
        previewElRef,
        actionsRef,
        registerBlockEl,
        onJumpHeading,
      }) {
        const [gutterVisible, setGutterVisible] = React.useState(false);

        const rowRef = React.useCallback((el) => {
          if (typeof registerBlockEl === 'function') {
            registerBlockEl(idx, el);
          }
          if (editable && el && el.matches?.(':hover')) {
            setGutterVisible(true);
          }
        }, [idx, editable, registerBlockEl]);

        React.useEffect(() => {
          if (!editable && gutterVisible) setGutterVisible(false);
        }, [editable, gutterVisible]);

        const showGutter = editable && (gutterVisible || isMenuOpen || isEditing || isDragging);

        const hoverHandlers = editable
          ? {
              onMouseEnter: () => { if (!gutterVisible) setGutterVisible(true); },
              onMouseMove: !gutterVisible ? () => setGutterVisible(true) : undefined,
              onMouseLeave: () => { if (gutterVisible && !isMenuOpen && !isEditing && !isDragging) setGutterVisible(false); },
              onFocus: () => { if (!gutterVisible) setGutterVisible(true); },
            }
          : {};

        const renderGutter = () => {
          if (!showGutter) return null;
          return h(
            'div',
            {
              className: 'dms-block-gutter',
              'data-open': isMenuOpen ? 'true' : 'false',
              onMouseDown: () => actionsRef.current.markGutterPointerDown(),
              onClick: (ev) => ev.stopPropagation(),
              onBlur: (ev) => {
                if (
                  actionsRef.current.hasActiveBlock()
                  && !ev.relatedTarget?.closest?.('[data-editing="true"], .dms-block-gutter, .dms-popover-menu')
                ) {
                  actionsRef.current.finishEditing();
                }
              },
            },
            h(
              'button',
              {
                type: 'button',
                className: 'dms-gutter-btn',
                title: t('addBlockBelow'),
                onClick: () => actionsRef.current.insertFreshBlockAt(idx + 1, '/', true),
              },
              h(IconPlus, null),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-gutter-btn',
                'data-drag': 'true',
                title: t('dragOrMenu'),
                onMouseDown: (ev) => {
                  if (ev.button !== 0) return;
                  ev.preventDefault();
                  actionsRef.current.onGripMouseDown(ev, idx);
                },
                onClick: (ev) => {
                  ev.stopPropagation();
                  actionsRef.current.onGripClick(idx);
                },
              },
              h(IconGrip, null),
            ),
            isMenuOpen &&
              h(BlockActionMenu, {
                blk,
                t,
                onClose: () => actionsRef.current.closeBlockMenu(),
                onQuoteBlock: actionsRef.current.hasQuoteExcerpt
                  ? () => actionsRef.current.quoteBlock(blk)
                  : undefined,
                onInsertAbove: () => actionsRef.current.insertFreshBlockAt(idx, '/', true),
                onInsertBelow: () => actionsRef.current.insertFreshBlockAt(idx + 1, '/', true),
                onDuplicate: () => actionsRef.current.handleDuplicateBlock(idx),
                onEditSource: () => actionsRef.current.openSourceEditor(idx),
                onMoveBlock: () => actionsRef.current.startPickMoveBlock(idx),
                onConvert: (kind) => actionsRef.current.handleConvertBlock(idx, kind),
                onDelete: () => actionsRef.current.handleDeleteBlock(idx),
              }),
          );
        };

        // Hidden comment block in Read/Split modes
        if (!editable && blk.kind === 'prose' && blk.subkind === 'comment') {
          return null;
        }

        const baseProps = {
          ref: rowRef,
          className: isMounted ? 'dms-block-item' : 'dms-block-item dms-block-placeholder',
          'data-live-gutter': editable ? 'true' : 'false',
          'data-dms-block-idx': idx,
          'data-dms-line-start': blk.startLine,
          'data-dms-line-end': blk.endLine,
          'data-dragging': isDragging ? 'true' : undefined,
          'data-drop-pos': dropPos,
          'data-menu-open': isMenuOpen ? 'true' : undefined,
        };

        // Lightweight offscreen placeholder: 1 empty div preserving line anchors & measured height
        if (!isMounted) {
          return h('div', {
            ...baseProps,
            style: { minHeight: `${Math.max(24, Math.round(placeholderHeight || 48))}px` },
          });
        }

        const act = actionsRef.current;

        // 1. Live Split Equation Editor when editing a $$...$$ math block (unless forceSource)
        if (isEditing && blk.kind === 'prose' && blk.subkind === 'math' && !editingMeta?.forceSource) {
          return h(
            'div',
            { ...baseProps, ...hoverHandlers, 'data-editing': 'true' },
            renderGutter(),
            h(LiveMathBlockEditor, {
              value: blk.raw,
              resourceAddress,
              useResource,
              sessionId,
              useTabInfo,
              addResource,
              t,
              onChange: (nextVal) => act.editBlock(idx, nextVal, 'coalesce', false),
              onDone: () => act.finishEditing(),
              onSave: () => act.save(),
              isGutterPointerDown: () => act.isGutterPointerDown(),
            }),
          );
        }

        // 1b. Visual Frontmatter Properties Editor ONLY while editing frontmatter
        if (isEditing && blk.kind === 'prose' && blk.subkind === 'frontmatter' && !editingMeta?.forceSource) {
          return h(
            'div',
            { ...baseProps, ...hoverHandlers, 'data-editing': 'true' },
            renderGutter(),
            h(VisualFrontmatterBlock, {
              raw: blk.raw,
              t,
              onCommit: (nextVal, mode, commitAfter) => act.editBlock(idx, nextVal, mode, commitAfter),
              onBlurSave: () => act.notifyCommitted(),
              onDone: () => act.clearActiveBlock(),
              onEditRawSource: () => act.openSourceEditor(idx),
            }),
          );
        }

        // 1c. Visual Notion-Style Grid Table Editor ONLY while editing table
        if (isEditing && blk.kind === 'prose' && blk.subkind === 'table' && !editingMeta?.forceSource) {
          return h(
            'div',
            { ...baseProps, ...hoverHandlers, 'data-editing': 'true' },
            renderGutter(),
            h(VisualTableBlock, {
              raw: blk.raw,
              editable: true,
              interactive,
              initialCell: editingMeta?.initialCell,
              resourceAddress,
              useResource,
              sessionId,
              useTabInfo,
              addResource,
              t,
              onCommit: (nextVal, mode, commitAfter) => act.editBlock(idx, nextVal, mode, commitAfter),
              onBlurSave: () => act.notifyCommitted(),
              onDone: () => act.clearActiveBlock(),
              onQuoteTable: act.hasQuoteExcerpt
                ? () => act.quoteExcerpt({ text: blk.raw, startLine: blk.startLine, endLine: blk.endLine })
                : undefined,
              onEditRawSource: () => act.openSourceEditor(idx),
            }),
          );
        }

        // 2. Inline Block Editor (prose, headings, lists, quotes, fences, or forced source edit)
        if (isEditing) {
          const editorVal = blk.raw.replace(/\u200b/g, '');
          return h(
            'div',
            { ...baseProps, ...hoverHandlers, 'data-editing': 'true' },
            renderGutter(),
            h(InlineBlockEditor, {
              value: editorVal,
              subkind: editingMeta?.forceSource ? 'fence' : blk.subkind,
              caretAt: editingMeta?.caretAt,
              initialSlash: editingMeta?.initialSlash,
              t,
              onChange: (nextVal, mode) => act.editBlock(idx, nextVal === '' ? '\u200b' : nextVal, mode, false),
              onDone: () => act.finishInlineEditing(idx, blk.raw),
              onSave: () => act.save(),
              isGutterPointerDown: () => act.isGutterPointerDown(),
              onMovePrev: () => act.movePrevBlock(idx),
              onMoveNext: () => act.moveNextBlock(idx),
              onSplitBlock: (before, after) => act.handleSplitBlock(idx, before, after),
              onMergePrev: () => act.handleMergePrev(idx),
              onDeleteEmpty: () => act.handleDeleteEmpty(idx),
              onApplySlashCommand: (cmd) => act.handleApplySlash(idx, cmd),
              onQuoteSelection: act.hasQuoteExcerpt
                ? (selectedText) => act.quoteExcerpt({ text: selectedText, startLine: blk.startLine, endLine: blk.endLine })
                : undefined,
            }),
          );
        }

        // Enable CSS content-visibility: auto ONLY on read-only prose blocks (!editable).
        // Dynamically toggling content-visibility: auto off/on in Live mode (e.g. closing BlockActionMenu
        // during capture-phase mousedown) creates a fresh DisplayLockContext mid-handleMousePressEvent,
        // triggering a Chromium/Blink CHECK crash in SelectionController::handleMousePressEventSingleClick
        // (0x80000003). Live mode already uses IntersectionObserver viewport virtualization for offscreen blocks.
        const cvAttr = !editable && blk.kind === 'prose' ? 'auto' : undefined;
        const cvStyle = cvAttr && placeholderHeight > 72
          ? { containIntrinsicSize: `auto ${Math.round(placeholderHeight)}px` }
          : undefined;

        // 4a. HTML Comment Block (<!-- ... -->): subtle editable pill in Live
        if (blk.kind === 'prose' && blk.subkind === 'comment') {
          const rawLines = blk.raw.split('\n').map((l) => l.trim()).filter(Boolean);
          const firstLine = (rawLines[0] || blk.raw).replace(/^<!--\s*/, '').replace(/\s*-->$/, '').trim() || '<!-- … -->';
          const summary = rawLines.length > 1 ? `${firstLine} (+${rawLines.length - 1})` : firstLine;
          return h(
            'div',
            {
              ...baseProps,
              ...hoverHandlers,
              'data-cv': cvAttr,
              'data-editable': 'true',
              onClick: (ev) => actionsRef.current.handleProseClick(ev, idx, blk),
            },
            renderGutter(),
            h(
              'div',
              { className: 'dms-html-comment-pill', title: blk.raw },
              h('span', { className: 'dms-html-comment-badge' }, t('htmlCommentBadge')),
              h('span', { className: 'dms-html-comment-preview' }, summary),
            ),
          );
        }

        // 4b. Safe GitHub HTML Block
        if (blk.kind === 'prose' && blk.subkind === 'html') {
          return h(
            'div',
            {
              ...baseProps,
              ...hoverHandlers,
              'data-cv': cvAttr,
              style: cvStyle,
              'data-editable': editable ? 'true' : 'false',
              onClick: editable ? (ev) => actionsRef.current.handleProseClick(ev, idx, blk) : undefined,
            },
            renderGutter(),
            h(SafeHtmlBlock, {
              html: blk.raw,
              docPath,
              sessionId,
              previewElRef,
              onJumpHeading,
              refDefSuffix,
              resourceAddress,
              useResource,
              useTabInfo,
              addResource,
            }),
          );
        }

        // 5. Ordinary Prose / Heading / List / Quote / Math / Code / Coalesced Prose Group
        if (blk.kind === 'prose') {
          return h(
            'div',
            {
              ...baseProps,
              ...hoverHandlers,
              'data-cv': cvAttr,
              style: cvStyle,
              'data-editable': editable ? 'true' : 'false',
              onClick: editable ? (ev) => actionsRef.current.handleProseClick(ev, idx, blk) : undefined,
            },
            renderGutter(),
            h(ProseChunk, {
              text: blk.raw,
              subkind: blk.subkind,
              isFirst: blk.isFirst,
              interactive,
              refDefSuffix,
              resourceAddress,
              useResource,
              sessionId,
              useTabInfo,
              addResource,
            }),
          );
        }

        // 6. Mirrored Chat Fence block (math, diff, patch, custom plugins)
        if (blk.kind === 'chat-fence') {
          if (!interactive) {
            return h(
              'div',
              { ...baseProps, ...hoverHandlers },
              renderGutter(),
              h(PluginDisabledPlaceholder, {
                badge: blk.lang,
                title: blk.meta || '',
                raw: blk.raw,
                t,
                onEnablePlugins: () => act.enablePlugins(),
                onEditBlock: editable ? () => act.openSourceEditor(idx) : undefined,
              }),
            );
          }
          return h(
            'div',
            {
              ...baseProps,
              ...hoverHandlers,
              'data-editable': editable ? 'true' : 'false',
              onClick: editable ? (ev) => actionsRef.current.handleChatFenceClick(ev, idx) : undefined,
            },
            renderGutter(),
            h(MirroredChatFenceBlock, {
              lang: blk.lang,
              code: blk.code,
              meta: blk.meta,
              sessionId,
              sharedStandardProps,
            }),
          );
        }

        // 7. Generic tool.call.toolview Bridge block
        if (blk.kind === 'dsh-tool') {
          if (!interactive) {
            return h(
              'div',
              { ...baseProps, ...hoverHandlers },
              renderGutter(),
              h(PluginDisabledPlaceholder, {
                badge: `dsh-tool:${blk.toolName}`,
                title: blk.title || blk.src || '',
                raw: blk.raw,
                t,
                onEnablePlugins: () => act.enablePlugins(),
                onEditBlock: editable ? () => act.openSourceEditor(idx) : undefined,
              }),
            );
          }
          return h(
            'div',
            { ...baseProps, ...hoverHandlers },
            renderGutter(),
            h(ToolViewBridgeBlock, {
              block: blk,
              index: idx,
              docPath,
              sessionId,
              revision,
              eagerMount: eagerToolMount,
              t,
              sharedStandardProps,
              onEditBlock: editable ? () => act.openSourceEditor(idx) : undefined,
              onQuoteTool: act.hasQuoteTool ? (payload) => act.quoteTool(payload) : undefined,
            }),
          );
        }

        return null;
      }, (prev, next) => (
        prev.idx === next.idx
        && prev.isMounted === next.isMounted
        && prev.placeholderHeight === next.placeholderHeight
        && prev.editable === next.editable
        && prev.interactive === next.interactive
        && prev.isEditing === next.isEditing
        && prev.editingMeta === next.editingMeta
        && prev.isMenuOpen === next.isMenuOpen
        && prev.isDragging === next.isDragging
        && prev.dropPos === next.dropPos
        && prev.refDefSuffix === next.refDefSuffix
        && prev.docPath === next.docPath
        && prev.resourceAddress === next.resourceAddress
        && prev.sessionId === next.sessionId
        && prev.revision === next.revision
        && prev.eagerToolMount === next.eagerToolMount
        && prev.t === next.t
        && prev.sharedStandardProps === next.sharedStandardProps
        && prev.blk.raw === next.blk.raw
        && prev.blk.kind === next.blk.kind
        && prev.blk.subkind === next.blk.subkind
        && prev.blk.startLine === next.blk.startLine
        && prev.blk.endLine === next.blk.endLine
        && prev.blk.isFirst === next.blk.isFirst
      ));

      // ---------------------------------------------------------------------
      // Component: Unified Block-Aware Preview (Notion Live Editing + VSCode Split Sync)
      // ---------------------------------------------------------------------
      function AiMarkdownBlockView({
        markdown,
        interactive,
        editable,
        coalesceProse,
        docPath,
        resourceAddress,
        useResource,
        sessionId,
        useTabInfo,
        addResource,
        revision,
        t,
        sharedStandardProps,
        previewRef,
        onPreviewScroll,
        onUpdateDraft,
        onBlockCommitted,
        onQuoteExcerpt,
        onQuoteTool,
        onEnablePlugins,
        onSave,
      }) {
        const [fenceVer, setFenceVer] = React.useState(0);
        const [activeBlock, setActiveBlock] = React.useState(null); // { index, caretAt, forceSource, initialSlash }
        const [openMenuIdx, setOpenMenuIdx] = React.useState(null);
        const [dragInfo, setDragInfo] = React.useState(null); // { fromIdx, overIdx, pos: 'above'|'below', mode: 'drag'|'pick' }
        const [selectionPill, setSelectionPill] = React.useState(null); // { text, startLine, endLine, left, top }
        const [previewNode, setPreviewNode] = React.useState(null);
        const localPreviewRef = React.useRef(null);
        const gutterPointerDownRef = React.useRef(false);
        const gutterClearTimerRef = React.useRef(null);
        const dragInfoRef = React.useRef(null);
        dragInfoRef.current = dragInfo;
        const activeBlockRef = React.useRef(null);
        activeBlockRef.current = activeBlock;
        const pointerPosRef = React.useRef({ x: 0, y: 0 });
        const dragGhostRef = React.useRef(null);
        const pendingDragCleanupRef = React.useRef(null);
        const suppressGripClickRef = React.useRef(false);
        const suppressGripClickTimerRef = React.useRef(null);
        const suppressOutsideEditClickRef = React.useRef(false);

        const clearGutterPointerDown = React.useCallback(() => {
          gutterPointerDownRef.current = false;
          if (gutterClearTimerRef.current) {
            window.clearTimeout(gutterClearTimerRef.current);
            gutterClearTimerRef.current = null;
          }
        }, []);

        const markGutterPointerDown = React.useCallback(() => {
          clearGutterPointerDown();
          gutterPointerDownRef.current = true;
          const scheduleClear = () => {
            if (gutterClearTimerRef.current) window.clearTimeout(gutterClearTimerRef.current);
            gutterClearTimerRef.current = window.setTimeout(clearGutterPointerDown, 0);
          };
          window.addEventListener('mouseup', scheduleClear, { once: true, capture: true });
          window.addEventListener('dragend', scheduleClear, { once: true, capture: true });
          gutterClearTimerRef.current = window.setTimeout(clearGutterPointerDown, 1500);
        }, [clearGutterPointerDown]);

        React.useEffect(() => () => {
          clearGutterPointerDown();
          suppressOutsideEditClickRef.current = false;
          if (pendingDragCleanupRef.current) {
            pendingDragCleanupRef.current();
            pendingDragCleanupRef.current = null;
          }
          if (suppressGripClickTimerRef.current) {
            window.clearTimeout(suppressGripClickTimerRef.current);
            suppressGripClickTimerRef.current = null;
          }
        }, [clearGutterPointerDown]);

        // While editing a block, clicking another block/append area inside preview must first exit
        // editing instead of immediately entering edit mode on that other block.
        // Zero-timer pointerdown -> capture-phase click guard (no mouseup/setTimeout race).
        React.useEffect(() => {
          if (!editable) {
            suppressOutsideEditClickRef.current = false;
            return undefined;
          }
          const downEvent = typeof window.PointerEvent === 'function' ? 'pointerdown' : 'mousedown';
          const onWindowPointerDown = (ev) => {
            const pv = localPreviewRef.current;
            if (activeBlockRef.current === null || !pv) {
              suppressOutsideEditClickRef.current = false;
              return;
            }
            const targetEl = ev.target?.nodeType === 1 ? ev.target : ev.target?.parentElement;
            if (!targetEl || !pv.contains(targetEl)) {
              suppressOutsideEditClickRef.current = false;
              return;
            }
            if (targetEl.closest?.('[data-editing="true"], .dms-block-gutter, .dms-popover-menu, .dms-move-banner')) {
              suppressOutsideEditClickRef.current = false;
              return;
            }
            suppressOutsideEditClickRef.current = true;
          };
          const onWindowClick = (ev) => {
            if (!suppressOutsideEditClickRef.current) return;
            suppressOutsideEditClickRef.current = false;
            const pv = localPreviewRef.current;
            const targetEl = ev.target?.nodeType === 1 ? ev.target : ev.target?.parentElement;
            if (!pv || !targetEl || !pv.contains(targetEl)) return;
            if (targetEl.closest?.('.dms-block-gutter, .dms-popover-menu, .dms-move-banner')) return;
            ev.preventDefault();
            ev.stopPropagation();
            if (activeBlockRef.current !== null) {
              actionsRef.current?.finishEditing?.();
            }
          };
          window.addEventListener(downEvent, onWindowPointerDown, true);
          window.addEventListener('click', onWindowClick, true);
          return () => {
            suppressOutsideEditClickRef.current = false;
            window.removeEventListener(downEvent, onWindowPointerDown, true);
            window.removeEventListener('click', onWindowClick, true);
          };
        }, [editable]);

        const setCombinedPreviewRef = React.useCallback((el) => {
          localPreviewRef.current = el;
          setPreviewNode((prev) => (prev === el ? prev : el));
          if (typeof previewRef === 'function') previewRef(el);
          else if (previewRef && typeof previewRef === 'object') previewRef.current = el;
        }, [previewRef]);

        // Detect non-editing text selections inside rendered Markdown blocks -> show floating "Quote to chat" pill
        React.useEffect(() => {
          if (typeof onQuoteExcerpt !== 'function') return undefined;
          const checkSelection = () => {
            const pv = localPreviewRef.current;
            if (!pv) {
              setSelectionPill(null);
              return;
            }
            const sel = window.getSelection?.();
            if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
              setSelectionPill(null);
              return;
            }
            const range = sel.getRangeAt(0);
            const common = range.commonAncestorContainer;
            const hostNode = common?.nodeType === 1 ? common : common?.parentElement;
            if (!hostNode || !pv.contains(hostNode)) {
              setSelectionPill(null);
              return;
            }
            // Do not double-show when selecting inside an active block textarea / table input
            if (hostNode.closest?.('textarea, input, [data-editing="true"]')) {
              setSelectionPill(null);
              return;
            }
            const extracted = extractSelectionWithTex(sel);
            if (!extracted) {
              setSelectionPill(null);
              return;
            }
            const rect = range.getBoundingClientRect();
            if (!rect || (rect.width === 0 && rect.height === 0)) {
              setSelectionPill(null);
              return;
            }
            const startBlockEl = (range.startContainer?.nodeType === 1 ? range.startContainer : range.startContainer?.parentElement)?.closest?.('[data-dms-line-start]');
            const endBlockEl = (range.endContainer?.nodeType === 1 ? range.endContainer : range.endContainer?.parentElement)?.closest?.('[data-dms-line-end]');
            const startLine = startBlockEl ? Number(startBlockEl.getAttribute('data-dms-line-start')) : undefined;
            const endLine = endBlockEl ? Number(endBlockEl.getAttribute('data-dms-line-end')) : undefined;
            const left = Math.max(12, Math.min(window.innerWidth - 150, rect.left + rect.width / 2 - 56));
            const top = Math.max(48, rect.top - 36);
            setSelectionPill({
              text: extracted,
              startLine: Number.isFinite(startLine) ? startLine : undefined,
              endLine: Number.isFinite(endLine) ? endLine : undefined,
              left,
              top,
            });
          };

          const onMouseUp = () => requestAnimationFrame(checkSelection);
          const onSelChange = () => {
            const sel = window.getSelection?.();
            if (!sel || sel.isCollapsed) setSelectionPill(null);
          };
          const onScrollHide = () => setSelectionPill(null);

          document.addEventListener('mouseup', onMouseUp);
          document.addEventListener('keyup', onMouseUp);
          document.addEventListener('selectionchange', onSelChange);
          if (previewNode) previewNode.addEventListener('scroll', onScrollHide, { passive: true });
          return () => {
            document.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('keyup', onMouseUp);
            document.removeEventListener('selectionchange', onSelChange);
            if (previewNode) previewNode.removeEventListener('scroll', onScrollHide);
          };
        }, [onQuoteExcerpt, previewNode]);

        React.useEffect(() => {
          if (!ctx.slots?.subscribe) return undefined;
          return ctx.slots.subscribe('conversation.chat.markdown.fence', () => setFenceVer((v) => v + 1));
        }, []);

        React.useEffect(() => {
          if (!editable) {
            setActiveBlock(null);
            setOpenMenuIdx(null);
            setDragInfo(null);
          }
        }, [editable]);

        React.useEffect(() => {
          setDragInfo(null);
        }, [resourceAddress]);

        const settingsState = useSimpleStore(settingsStore);
        const perf = settingsState.values;
        const chatFenceLangs = React.useMemo(() => getChatFenceLangs(), [fenceVer]);
        const blocks = React.useMemo(
          () => parseMarkdownBlocks(markdown, chatFenceLangs, interactive),
          [markdown, chatFenceLangs, interactive],
        );
        const blocksRef = React.useRef(blocks);
        blocksRef.current = blocks;
        const renderBlocks = React.useMemo(
          () => (
            coalesceProse && !editable
              ? coalesceReadBlocks(blocks, interactive, { maxBlocks: perf.readGroupMaxBlocks })
              : blocks
          ),
          [blocks, coalesceProse, editable, interactive, perf.readGroupMaxBlocks],
        );
        const blockKeys = React.useMemo(
          () => assignStableBlockKeys(renderBlocks, interactive),
          [renderBlocks, interactive],
        );
        const refDefSuffix = React.useMemo(() => {
          if (renderBlocks.length <= 1) return '';
          const defs = collectReferenceDefinitions(markdown);
          return defs.length > 0 ? defs.join('\n') : '';
        }, [markdown, renderBlocks.length]);

        // Viewport lazy mounting window for long documents (configurable in Plugin Settings)
        const isVirtualized = Boolean(perf.virtualizeEnabled && renderBlocks.length > perf.virtualizeThreshold);
        const initialWindowEnd = coalesceProse && !editable
          ? Math.max(1, perf.initialReadGroups - 1)
          : Math.max(1, perf.initialLiveBlocks - 1);
        const [windowRange, setWindowRange] = React.useState(() => ({ start: 0, end: initialWindowEnd }));
        const windowRangeRef = React.useRef(windowRange);
        windowRangeRef.current = windowRange;
        const perfRef = React.useRef(perf);
        perfRef.current = perf;
        const blockElsRef = React.useRef(new Map());
        const visibleSetRef = React.useRef(new Set());
        const measuredHeightsRef = React.useRef(new Map());
        const observerRef = React.useRef(null);
        const blockKeysRef = React.useRef(blockKeys);
        blockKeysRef.current = blockKeys;
        const renderBlocksLenRef = React.useRef(renderBlocks.length);
        renderBlocksLenRef.current = renderBlocks.length;

        // Reset viewport window & measured cache when switching document or Read/Live coalescing mode
        React.useEffect(() => {
          visibleSetRef.current.clear();
          measuredHeightsRef.current.clear();
          setWindowRange({ start: 0, end: initialWindowEnd });
        }, [resourceAddress, coalesceProse, perf.readGroupMaxBlocks]);

        // Expand initial window immediately when the user increases initial prerender count while at top
        React.useEffect(() => {
          setWindowRange((cur) => {
            if (cur.start === 0 && cur.end !== initialWindowEnd && visibleSetRef.current.size === 0) {
              return { start: 0, end: initialWindowEnd };
            }
            return cur;
          });
        }, [initialWindowEnd]);

        const registerBlockEl = React.useCallback((idx, el) => {
          const map = blockElsRef.current;
          const prev = map.get(idx);
          if (prev === el) return;
          if (prev) {
            observerRef.current?.unobserve(prev);
            map.delete(idx);
            visibleSetRef.current.delete(idx);
          }
          if (el) {
            map.set(idx, el);
            observerRef.current?.observe(el);
          }
        }, []);

        React.useEffect(() => {
          if (!isVirtualized || !previewNode || typeof IntersectionObserver === 'undefined') {
            observerRef.current = null;
            return undefined;
          }

          let rafId = 0;
          const flushWindow = () => {
            rafId = 0;
            const visible = visibleSetRef.current;
            const total = renderBlocksLenRef.current;
            if (visible.size === 0 || total === 0) return;

            let minVis = total - 1;
            let maxVis = 0;
            for (const i of visible) {
              if (i < minVis) minVis = i;
              if (i > maxVis) maxVis = i;
            }
            const curPerf = perfRef.current;
            const overscan = curPerf.overscanBlocks;
            const nextStart = Math.max(0, minVis - overscan);
            const nextEnd = Math.min(total - 1, maxVis + overscan);
            const cur = windowRangeRef.current;

            // Avoid unmounting blocks while the user holds an active text selection or enabled keepMounted
            const sel = window.getSelection?.();
            const hasSelection = Boolean(sel && !sel.isCollapsed && previewNode.contains(sel.anchorNode));
            const preserveVisited = hasSelection || Boolean(curPerf.keepMounted);
            const targetStart = preserveVisited ? Math.min(cur.start, nextStart) : nextStart;
            const targetEnd = preserveVisited ? Math.max(cur.end, nextEnd) : nextEnd;

            const hysteresis = Math.min(6, Math.max(2, Math.floor(overscan / 2)));
            const needUpdate =
              targetStart < cur.start
              || targetStart > cur.start + hysteresis
              || targetEnd > cur.end
              || targetEnd < cur.end - hysteresis;

            if (!needUpdate) return;

            // Record exact heights of blocks leaving the mounted window so scroll position stays rock-solid
            const keys = blockKeysRef.current;
            const els = blockElsRef.current;
            const heights = measuredHeightsRef.current;
            if (targetStart > cur.start) {
              for (let k = cur.start; k < Math.min(targetStart, total); k += 1) {
                const el = els.get(k);
                if (el && el.offsetHeight > 0 && keys[k]) heights.set(keys[k], el.offsetHeight);
              }
            }
            if (targetEnd < cur.end) {
              for (let k = Math.max(0, targetEnd + 1); k <= Math.min(cur.end, total - 1); k += 1) {
                const el = els.get(k);
                if (el && el.offsetHeight > 0 && keys[k]) heights.set(keys[k], el.offsetHeight);
              }
            }

            setWindowRange({ start: targetStart, end: targetEnd });
          };

          const obs = new IntersectionObserver(
            (entries) => {
              const visible = visibleSetRef.current;
              for (const entry of entries) {
                const rawIdx = entry.target.getAttribute('data-dms-block-idx');
                const idx = Number(rawIdx);
                if (!Number.isInteger(idx)) continue;
                if (entry.isIntersecting) visible.add(idx);
                else visible.delete(idx);
              }
              if (!rafId) rafId = window.requestAnimationFrame(flushWindow);
            },
            { root: previewNode, rootMargin: `${perf.overscanPx}px 0px ${perf.overscanPx}px 0px`, threshold: 0 },
          );

          observerRef.current = obs;
          for (const el of blockElsRef.current.values()) {
            obs.observe(el);
          }

          return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            obs.disconnect();
            if (observerRef.current === obs) observerRef.current = null;
          };
        }, [isVirtualized, previewNode, perf.overscanPx, perf.overscanBlocks, perf.keepMounted]);

        // Fallback heading anchor jump for offscreen/unmounted headings in virtualized documents
        const handleJumpHeading = React.useCallback((targetHeading) => {
          if (!targetHeading) return;
          for (let i = 0; i < renderBlocks.length; i += 1) {
            const raw = String(renderBlocks[i]?.raw || '');
            const lines = raw.split('\n');
            for (const line of lines) {
              const hm = /^ {0,3}#{1,6}[ \t]+(.+)$/.exec(line);
              if (!hm) continue;
              const norm = hm[1].trim().toLowerCase().replace(/[-_\s]+/g, '');
              if (norm === targetHeading || norm.includes(targetHeading)) {
                const el = blockElsRef.current.get(i);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
              }
            }
          }
        }, [renderBlocks]);

        const notifyCommitted = () => {
          if (typeof onBlockCommitted === 'function') onBlockCommitted();
        };

        const editBlock = (idx, nextRaw, mode = 'coalesce', commitAfter = false) => {
          const blk = blocks[idx];
          if (!blk) return;
          const nextDoc = replaceBlockLines(markdown, blk.startLine, blk.endLine, nextRaw);
          onUpdateDraft(nextDoc, mode);
          if (commitAfter) notifyCommitted();
        };

        const insertFreshBlockAt = (insertIdx, template = '/', openSlash = true) => {
          clearGutterPointerDown();
          const seed = openSlash ? '/' : template;
          const nextDoc = insertBlockAt(markdown, blocks, insertIdx, seed);
          onUpdateDraft(nextDoc, 'force');
          setOpenMenuIdx(null);
          setActiveBlock({ index: insertIdx, caretAt: 'end', initialSlash: openSlash });
        };

        const handleDeleteBlock = (idx) => {
          const nextDoc = deleteBlockAt(markdown, blocks, idx);
          onUpdateDraft(nextDoc, 'force');
          setActiveBlock(null);
          notifyCommitted();
        };

        const handleDuplicateBlock = (idx) => {
          const nextDoc = duplicateBlockAt(markdown, blocks, idx);
          onUpdateDraft(nextDoc, 'force');
          notifyCommitted();
        };

        const handleConvertBlock = (idx, targetKind) => {
          const blk = blocks[idx];
          if (!blk) return;
          const converted = convertBlockKind(blk.raw, targetKind);
          editBlock(idx, converted, 'force', true);
        };

        const handleApplySlash = (idx, cmd) => {
          if (cmd.id === 'table') {
            editBlock(idx, cmd.template, 'force', true);
            setActiveBlock({ index: idx, caretAt: 'end', initialCell: { row: -1, col: 0 } });
            return;
          }
          if (cmd.id === 'divider') {
            editBlock(idx, '---', 'force', true);
            setActiveBlock(null);
            return;
          }
          if (cmd.id === 'widget') {
            editBlock(idx, cmd.template, 'force', true);
            setActiveBlock(null);
            return;
          }
          if (cmd.id === 'math') {
            editBlock(idx, '$$\n\n$$', 'force', false);
            setActiveBlock({ index: idx, caretAt: 'end', forceSource: false });
            return;
          }
          editBlock(idx, cmd.template || '\u200b', 'force', false);
          setActiveBlock({ index: idx, caretAt: 'end', initialSlash: false });
        };

        const handleSplitBlock = (idx, before, after) => {
          const blk = blocks[idx];
          if (!blk) return;
          if (!before.trim() && !after.trim()) {
            setActiveBlock(null);
            return;
          }
          if (!before.trim()) {
            editBlock(idx, after, 'force', true);
            setActiveBlock({ index: idx, caretAt: 0 });
            return;
          }
          const secondBlock = after.trim().length > 0 ? after : '\u200b';
          const nextDoc = replaceBlockLines(markdown, blk.startLine, blk.endLine, `${before}\n\n${secondBlock}`);
          onUpdateDraft(nextDoc, 'force');
          setActiveBlock({ index: idx + 1, caretAt: 0 });
          notifyCommitted();
        };

        const handleMergePrev = (idx) => {
          if (idx <= 0) return;
          const prev = blocks[idx - 1];
          const cur = blocks[idx];
          if (!prev || !cur || prev.kind !== 'prose' || prev.subkind === 'table' || prev.subkind === 'frontmatter' || prev.subkind === 'hr' || prev.subkind === 'comment') {
            return;
          }
          const caretOffset = prev.raw.length;
          const merged = `${prev.raw}${cur.raw}`;
          const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
          lines.splice(prev.startLine, cur.endLine - prev.startLine, ...merged.split('\n'));
          onUpdateDraft(lines.join('\n'), 'force');
          setActiveBlock({ index: idx - 1, caretAt: caretOffset });
          notifyCommitted();
        };

        const handleDeleteEmpty = (idx) => {
          const nextDoc = deleteBlockAt(markdown, blocks, idx);
          onUpdateDraft(nextDoc, 'force');
          if (idx > 0) setActiveBlock({ index: idx - 1, caretAt: 'end' });
          else setActiveBlock(null);
          notifyCommitted();
        };

        const resolveDropTarget = React.useCallback((clientX, clientY) => {
          const pv = localPreviewRef.current;
          const curBlocks = blocksRef.current;
          if (!pv || !curBlocks || curBlocks.length === 0) return null;

          const hitEl = document.elementFromPoint(clientX, clientY);
          if (hitEl && pv.contains(hitEl)) {
            const blockEl = hitEl.closest?.('[data-dms-block-idx]');
            if (blockEl && pv.contains(blockEl)) {
              const idx = Number(blockEl.getAttribute('data-dms-block-idx'));
              if (Number.isInteger(idx) && idx >= 0 && idx < curBlocks.length) {
                const rect = blockEl.getBoundingClientRect();
                const pos = clientY < rect.top + rect.height / 2 ? 'above' : 'below';
                return { overIdx: idx, pos };
              }
            }
            if (hitEl.closest?.('.dms-append-zone')) {
              return { overIdx: curBlocks.length - 1, pos: 'below' };
            }
          }

          // Fallback when cursor is in gaps/margins or near top/bottom of the preview pane
          let bestIdx = -1;
          let bestDist = Infinity;
          let bestMidDist = Infinity;
          let bestMid = 0;
          for (const [idx, el] of blockElsRef.current.entries()) {
            if (!el || idx < 0 || idx >= curBlocks.length) continue;
            const rect = el.getBoundingClientRect();
            if (rect.height === 0 && rect.width === 0) continue;
            const dist = clientY < rect.top ? rect.top - clientY : clientY > rect.bottom ? clientY - rect.bottom : 0;
            const mid = rect.top + rect.height / 2;
            const midDist = Math.abs(clientY - mid);
            if (dist < bestDist || (dist === bestDist && midDist < bestMidDist)) {
              bestDist = dist;
              bestMidDist = midDist;
              bestIdx = idx;
              bestMid = mid;
            }
          }
          if (bestIdx === -1) return null;
          return { overIdx: bestIdx, pos: clientY < bestMid ? 'above' : 'below' };
        }, []);

        const updateDropTarget = React.useCallback((clientX, clientY) => {
          const cur = dragInfoRef.current;
          if (!cur) return;
          const target = resolveDropTarget(clientX, clientY);
          if (!target) return;
          if (cur.overIdx !== target.overIdx || cur.pos !== target.pos) {
            setDragInfo((prev) => (prev ? { ...prev, overIdx: target.overIdx, pos: target.pos } : null));
          }
        }, [resolveDropTarget]);

        const commitMove = (info) => {
          if (!info) return;
          const { fromIdx, overIdx, pos } = info;
          setDragInfo(null);
          if (overIdx === null || overIdx === undefined) return;
          const curBlocks = blocksRef.current;
          let targetIdx = pos === 'below' ? overIdx + 1 : overIdx;
          if (targetIdx > fromIdx) targetIdx -= 1;
          if (targetIdx === fromIdx) return;
          const nextDoc = moveBlockOrder(curBlocks, fromIdx, targetIdx);
          if (nextDoc !== null) {
            onUpdateDraft(nextDoc, 'force');
            setActiveBlock(null);
            notifyCommitted();
            window.requestAnimationFrame(() => {
              const placedEl = blockElsRef.current.get(targetIdx);
              if (placedEl) {
                placedEl.classList.remove('dms-nav-flash');
                void placedEl.offsetWidth;
                placedEl.classList.add('dms-nav-flash');
                window.setTimeout(() => placedEl.classList.remove('dms-nav-flash'), 1200);
              }
            });
          }
        };
        const commitMoveRef = React.useRef(commitMove);
        commitMoveRef.current = commitMove;

        // Unified pointer-drag (with wheel scrolling & edge auto-scroll) and click-to-place move mode
        const moveMode = dragInfo?.mode || null;
        React.useEffect(() => {
          if (!moveMode) return undefined;

          const cancelMove = () => setDragInfo(null);

          const onKeyDown = (ev) => {
            if (ev.key === 'Escape') {
              ev.preventDefault();
              ev.stopPropagation();
              cancelMove();
            }
          };

          const onContextMenu = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            cancelMove();
          };

          if (moveMode === 'drag') {
            const positionGhost = (x, y) => {
              const ghost = dragGhostRef.current;
              if (ghost) ghost.style.transform = `translate3d(${Math.round(x + 14)}px, ${Math.round(y + 14)}px, 0)`;
            };
            positionGhost(pointerPosRef.current.x, pointerPosRef.current.y);

            const onMouseMove = (ev) => {
              pointerPosRef.current = { x: ev.clientX, y: ev.clientY };
              positionGhost(ev.clientX, ev.clientY);
              updateDropTarget(ev.clientX, ev.clientY);
            };

            // Explicit wheel scrolling while holding a block (replaces native HTML5 drag which swallows wheel events)
            const onWheel = (ev) => {
              const pv = localPreviewRef.current;
              if (!pv) return;
              ev.preventDefault();
              let dy = ev.deltaY;
              if (ev.deltaMode === 1) dy *= 32;
              else if (ev.deltaMode === 2) dy *= pv.clientHeight;
              pv.scrollTop += dy;
              updateDropTarget(pointerPosRef.current.x, pointerPosRef.current.y);
            };

            const scheduleClearSuppressClick = () => {
              if (suppressGripClickTimerRef.current) window.clearTimeout(suppressGripClickTimerRef.current);
              suppressGripClickTimerRef.current = window.setTimeout(() => {
                suppressGripClickRef.current = false;
                suppressGripClickTimerRef.current = null;
              }, 60);
            };

            const onMouseUp = (ev) => {
              suppressGripClickRef.current = true;
              scheduleClearSuppressClick();
              if (ev.button === 2) {
                cancelMove();
                return;
              }
              const latest = resolveDropTarget(ev.clientX, ev.clientY);
              const cur = dragInfoRef.current;
              if (cur && latest) {
                commitMoveRef.current({ ...cur, overIdx: latest.overIdx, pos: latest.pos });
              } else {
                commitMoveRef.current(cur);
              }
            };

            // Smooth edge auto-scroll when dragging near top/bottom edges of preview pane
            let rafId = 0;
            const tickAutoScroll = () => {
              const pv = localPreviewRef.current;
              if (pv && dragInfoRef.current?.mode === 'drag') {
                const rect = pv.getBoundingClientRect();
                const { x, y } = pointerPosRef.current;
                const edge = 44;
                if (x >= rect.left && x <= rect.right) {
                  let delta = 0;
                  if (y < rect.top + edge && y > rect.top - 80) {
                    const ratio = Math.min(1, Math.max(0, (rect.top + edge - y) / edge));
                    delta = -Math.round(4 + ratio * 12);
                  } else if (y > rect.bottom - edge && y < rect.bottom + 80) {
                    const ratio = Math.min(1, Math.max(0, (y - (rect.bottom - edge)) / edge));
                    delta = Math.round(4 + ratio * 12);
                  }
                  if (delta !== 0) {
                    const before = pv.scrollTop;
                    pv.scrollTop += delta;
                    if (pv.scrollTop !== before) updateDropTarget(x, y);
                  }
                }
              }
              rafId = window.requestAnimationFrame(tickAutoScroll);
            };
            rafId = window.requestAnimationFrame(tickAutoScroll);

            window.addEventListener('mousemove', onMouseMove, true);
            window.addEventListener('wheel', onWheel, { passive: false, capture: true });
            window.addEventListener('mouseup', onMouseUp, true);
            window.addEventListener('keydown', onKeyDown, true);
            window.addEventListener('contextmenu', onContextMenu, true);
            window.addEventListener('blur', cancelMove);
            return () => {
              if (rafId) window.cancelAnimationFrame(rafId);
              scheduleClearSuppressClick();
              window.removeEventListener('mousemove', onMouseMove, true);
              window.removeEventListener('wheel', onWheel, { capture: true });
              window.removeEventListener('mouseup', onMouseUp, true);
              window.removeEventListener('keydown', onKeyDown, true);
              window.removeEventListener('contextmenu', onContextMenu, true);
              window.removeEventListener('blur', cancelMove);
            };
          }

          // moveMode === 'pick' (click-to-place from BlockActionMenu "Move block")
          const pv = previewNode || localPreviewRef.current;
          const isInsideContent = (ev) => {
            if (!pv) return false;
            if (ev.target?.closest?.('.dms-move-banner')) return false;
            const rect = pv.getBoundingClientRect();
            return ev.clientX >= rect.left && ev.clientX <= rect.left + pv.clientWidth
              && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
          };

          const onMouseMove = (ev) => {
            pointerPosRef.current = { x: ev.clientX, y: ev.clientY };
            if (isInsideContent(ev)) updateDropTarget(ev.clientX, ev.clientY);
          };

          const onPreviewScrollMove = () => {
            const { x, y } = pointerPosRef.current;
            if (pv) {
              const rect = pv.getBoundingClientRect();
              if (x >= rect.left && x <= rect.left + pv.clientWidth && y >= rect.top && y <= rect.bottom) {
                updateDropTarget(x, y);
              }
            }
          };

          const onPreviewMouseDown = (ev) => {
            if (!isInsideContent(ev)) return;
            if (ev.button === 2) {
              ev.preventDefault();
              ev.stopPropagation();
              cancelMove();
              return;
            }
            if (ev.button === 0) {
              ev.preventDefault();
              ev.stopPropagation();
            }
          };

          const onPreviewClick = (ev) => {
            if (!isInsideContent(ev)) return;
            ev.preventDefault();
            ev.stopPropagation();
            const latest = resolveDropTarget(ev.clientX, ev.clientY);
            const cur = dragInfoRef.current;
            if (cur && latest) {
              commitMoveRef.current({ ...cur, overIdx: latest.overIdx, pos: latest.pos });
            } else {
              commitMoveRef.current(cur);
            }
          };

          window.addEventListener('mousemove', onMouseMove, true);
          window.addEventListener('keydown', onKeyDown, true);
          window.addEventListener('contextmenu', onContextMenu, true);
          if (pv) {
            pv.addEventListener('scroll', onPreviewScrollMove, { passive: true });
            pv.addEventListener('mousedown', onPreviewMouseDown, true);
            pv.addEventListener('click', onPreviewClick, true);
          }
          return () => {
            window.removeEventListener('mousemove', onMouseMove, true);
            window.removeEventListener('keydown', onKeyDown, true);
            window.removeEventListener('contextmenu', onContextMenu, true);
            if (pv) {
              pv.removeEventListener('scroll', onPreviewScrollMove);
              pv.removeEventListener('mousedown', onPreviewMouseDown, true);
              pv.removeEventListener('click', onPreviewClick, true);
            }
          };
        }, [moveMode, previewNode, resolveDropTarget, updateDropTarget]);

        const handleProseClick = (ev, idx, blk) => {
          if (!editable) return;
          if (suppressOutsideEditClickRef.current) {
            suppressOutsideEditClickRef.current = false;
            return;
          }
          const sel = window.getSelection?.();
          if (sel && sel.toString().length > 0) return;

          const cb = ev.target?.closest?.('input[type="checkbox"]');
          if (cb) {
            ev.preventDefault();
            ev.stopPropagation();
            const allCbs = [...ev.currentTarget.querySelectorAll('input[type="checkbox"]')];
            const cbIdx = allCbs.indexOf(cb);
            if (cbIdx !== -1) {
              const toggled = toggleTaskCheckboxInBlock(blk.raw, cbIdx);
              if (toggled !== blk.raw) editBlock(idx, toggled, 'force', true);
            }
            return;
          }

          if (ev.target?.closest?.('a, button, input, select, textarea, summary, .dms-block-gutter, .dms-popover-menu')) {
            return;
          }
          // Clicking directly on a native-rendered table cell opens VisualTableBlock with that exact cell focused!
          if (blk.subkind === 'table') {
            const cell = ev.target?.closest?.('th, td');
            let initialCell = { row: 0, col: 0 };
            if (cell) {
              const tr = cell.parentElement;
              const colIdx = tr ? [...tr.children].indexOf(cell) : 0;
              if (cell.tagName.toLowerCase() === 'th') {
                initialCell = { row: -1, col: Math.max(0, colIdx) };
              } else {
                const tbody = tr?.parentElement;
                const rowIdx = tbody ? [...tbody.children].indexOf(tr) : 0;
                initialCell = { row: Math.max(0, rowIdx), col: Math.max(0, colIdx) };
              }
            }
            setActiveBlock({ index: idx, caretAt: 'end', initialCell });
            return;
          }
          setActiveBlock({ index: idx, caretAt: 'end' });
        };

        const toggleBlockMenu = (idx) => {
          clearGutterPointerDown();
          if (activeBlockRef.current !== null) {
            setActiveBlock(null);
            notifyCommitted();
          }
          setDragInfo(null);
          setOpenMenuIdx((cur) => (cur === idx ? null : idx));
        };

        const startPickMoveBlock = (idx) => {
          clearGutterPointerDown();
          if (activeBlockRef.current !== null) {
            setActiveBlock(null);
            notifyCommitted();
          }
          setOpenMenuIdx(null);
          setDragInfo({ fromIdx: idx, overIdx: idx, pos: 'above', mode: 'pick' });
        };

        const onGripMouseDown = (ev, idx) => {
          if (pendingDragCleanupRef.current) {
            pendingDragCleanupRef.current();
            pendingDragCleanupRef.current = null;
          }
          const startX = ev.clientX;
          const startY = ev.clientY;
          pointerPosRef.current = { x: startX, y: startY };

          const cleanup = () => {
            window.removeEventListener('mousemove', onMoveThreshold, true);
            window.removeEventListener('mouseup', onUpBeforeDrag, true);
            window.removeEventListener('blur', onUpBeforeDrag);
            if (pendingDragCleanupRef.current === cleanup) pendingDragCleanupRef.current = null;
          };

          const onMoveThreshold = (me) => {
            if (Math.hypot(me.clientX - startX, me.clientY - startY) < 5) return;
            cleanup();
            clearGutterPointerDown();
            if (suppressGripClickTimerRef.current) {
              window.clearTimeout(suppressGripClickTimerRef.current);
              suppressGripClickTimerRef.current = null;
            }
            suppressGripClickRef.current = true;
            try { window.getSelection?.()?.removeAllRanges?.(); } catch { /* ignore */ }
            if (activeBlockRef.current !== null) {
              setActiveBlock(null);
              notifyCommitted();
            }
            setOpenMenuIdx(null);
            pointerPosRef.current = { x: me.clientX, y: me.clientY };
            const initial = resolveDropTarget(me.clientX, me.clientY) || { overIdx: idx, pos: 'above' };
            setDragInfo({ fromIdx: idx, overIdx: initial.overIdx, pos: initial.pos, mode: 'drag' });
          };

          const onUpBeforeDrag = () => {
            cleanup();
          };

          pendingDragCleanupRef.current = cleanup;
          window.addEventListener('mousemove', onMoveThreshold, true);
          window.addEventListener('mouseup', onUpBeforeDrag, true);
          window.addEventListener('blur', onUpBeforeDrag);
        };

        const onGripClick = (idx) => {
          if (suppressGripClickRef.current) {
            suppressGripClickRef.current = false;
            if (suppressGripClickTimerRef.current) {
              window.clearTimeout(suppressGripClickTimerRef.current);
              suppressGripClickTimerRef.current = null;
            }
            return;
          }
          toggleBlockMenu(idx);
        };

        // Stable action ref so memoized StudioBlockRow children never invalidate on parent re-renders
        const actionsRef = React.useRef(null);
        actionsRef.current = {
          hasQuoteExcerpt: typeof onQuoteExcerpt === 'function',
          hasQuoteTool: typeof onQuoteTool === 'function',
          hasActiveBlock: () => activeBlock !== null,
          markGutterPointerDown,
          isGutterPointerDown: () => gutterPointerDownRef.current,
          notifyCommitted,
          editBlock,
          insertFreshBlockAt,
          handleDeleteBlock,
          handleDuplicateBlock,
          handleConvertBlock,
          handleApplySlash,
          handleSplitBlock,
          handleMergePrev,
          handleDeleteEmpty,
          handleProseClick,
          save: () => { if (typeof onSave === 'function') onSave(); },
          enablePlugins: () => { if (typeof onEnablePlugins === 'function') onEnablePlugins(); },
          clearActiveBlock: () => setActiveBlock(null),
          finishEditing: () => {
            setActiveBlock(null);
            notifyCommitted();
          },
          finishInlineEditing: (idx, raw) => {
            if (String(raw || '').replace(/\u200b/g, '').trim() === '') {
              handleDeleteBlock(idx);
            } else {
              setActiveBlock(null);
              notifyCommitted();
            }
          },
          movePrevBlock: (idx) => {
            notifyCommitted();
            if (idx > 0) setActiveBlock({ index: idx - 1, caretAt: 'end' });
          },
          moveNextBlock: (idx) => {
            notifyCommitted();
            if (idx + 1 < blocks.length) setActiveBlock({ index: idx + 1, caretAt: 'start' });
            else setActiveBlock(null);
          },
          openSourceEditor: (idx) => setActiveBlock({ index: idx, caretAt: 'end', forceSource: true }),
          toggleBlockMenu,
          closeBlockMenu: () => setOpenMenuIdx(null),
          startPickMoveBlock,
          onGripMouseDown,
          onGripClick,
          handleChatFenceClick: (ev, idx) => {
            if (!editable) return;
            if (suppressOutsideEditClickRef.current) {
              suppressOutsideEditClickRef.current = false;
              return;
            }
            if (ev.target?.closest?.('a, button, .dms-block-gutter, .dms-popover-menu')) return;
            const sel = window.getSelection?.();
            if (sel && sel.toString().length > 0) return;
            setActiveBlock({ index: idx, caretAt: 'end', forceSource: true });
          },
          quoteExcerpt: (payload) => { if (typeof onQuoteExcerpt === 'function') onQuoteExcerpt(payload); },
          quoteTool: (payload) => { if (typeof onQuoteTool === 'function') onQuoteTool(payload); },
          quoteBlock: (blk) => {
            if (blk.kind === 'dsh-tool' && typeof onQuoteTool === 'function') {
              onQuoteTool({
                toolName: blk.toolName,
                title: blk.title || blk.toolName,
                src: blk.src,
                resolvedPath: blk.src ? resolveRelativePath(docPath, blk.src) : null,
                inlineJson: !blk.src ? blk.inlineCode : null,
                startLine: blk.startLine,
                endLine: blk.endLine,
              });
            } else if (typeof onQuoteExcerpt === 'function') {
              onQuoteExcerpt({
                text: blk.raw,
                startLine: blk.startLine,
                endLine: blk.endLine,
              });
            }
          },
        };

        let toolCardCount = 0;
        const movingBlock = dragInfo ? renderBlocks[dragInfo.fromIdx] : null;
        const movingSnippet = movingBlock
          ? (
              movingBlock.kind === 'dsh-tool'
                ? (movingBlock.title || movingBlock.toolName || 'tool')
                : movingBlock.kind === 'chat-fence'
                  ? (movingBlock.meta ? `${movingBlock.lang} · ${movingBlock.meta}` : movingBlock.lang)
                  : (
                      String(movingBlock.raw || '')
                        .replace(/\u200b/g, '')
                        .split('\n')
                        .map((l) => l.trim())
                        .find(Boolean) || ''
                    ).replace(/^#{1,6}\s+/, '').replace(/^[-*+]\s+/, '').replace(/^>\s*/, '').slice(0, 32)
            )
          : '';

        return h(
          'div',
          {
            className: 'dms-pane-preview',
            ref: setCombinedPreviewRef,
            onScroll: onPreviewScroll,
            'data-dms-preview': '',
            'data-move-mode': dragInfo?.mode || undefined,
          },
          dragInfo?.mode === 'pick' &&
            h(
              'div',
              { className: 'dms-move-banner-anchor' },
              h(
                'div',
                {
                  className: 'dms-move-banner',
                  onMouseDown: (ev) => ev.stopPropagation(),
                  onClick: (ev) => ev.stopPropagation(),
                },
                h('span', { className: 'dms-move-banner-dot', 'aria-hidden': 'true' }),
                h(
                  'span',
                  { className: 'dms-move-banner-text' },
                  movingSnippet ? `「${movingSnippet}」· ${t('movePickBanner')}` : t('movePickBanner'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-move-banner-cancel',
                    onClick: () => setDragInfo(null),
                  },
                  t('cancel'),
                ),
              ),
            ),
          dragInfo?.mode === 'drag' &&
            h(
              'div',
              {
                ref: dragGhostRef,
                className: 'dms-drag-ghost',
                style: {
                  transform: `translate3d(${Math.round(pointerPosRef.current.x + 14)}px, ${Math.round(pointerPosRef.current.y + 14)}px, 0)`,
                },
              },
              h('span', { className: 'dms-move-banner-dot', 'aria-hidden': 'true' }),
              h('span', null, movingSnippet || t('moveDragHint')),
            ),
          selectionPill && typeof onQuoteExcerpt === 'function' &&
            h(
              'button',
              {
                type: 'button',
                className: 'dms-sel-quote-pill',
                style: { left: `${selectionPill.left}px`, top: `${selectionPill.top}px` },
                onMouseDown: (ev) => ev.preventDefault(),
                onClick: (ev) => {
                  ev.stopPropagation();
                  onQuoteExcerpt({
                    text: selectionPill.text,
                    startLine: selectionPill.startLine,
                    endLine: selectionPill.endLine,
                  });
                  try { window.getSelection?.()?.removeAllRanges?.(); } catch { /* ignore */ }
                  setSelectionPill(null);
                },
              },
              `❝ ${t('quoteToChat')}`,
            ),
          renderBlocks.map((blk, idx) => {
            const isEditing = editable && activeBlock !== null && activeBlock.index === idx;
            const isMenuOpen = editable && openMenuIdx === idx;
            const isDragging = dragInfo?.fromIdx === idx;
            const isNoopEdge = dragInfo && (
              dragInfo.fromIdx === idx
              || (dragInfo.overIdx === dragInfo.fromIdx - 1 && dragInfo.pos === 'below')
              || (dragInfo.overIdx === dragInfo.fromIdx + 1 && dragInfo.pos === 'above')
            );
            const dropPos = dragInfo && dragInfo.overIdx === idx && !isNoopEdge ? dragInfo.pos : undefined;
            const stableKey = blockKeys[idx];
            const rowKey = isEditing ? `editing-block-${idx}` : stableKey;

            let eagerToolMount = false;
            if (blk.kind === 'dsh-tool' && interactive) {
              eagerToolMount = toolCardCount < 2;
              toolCardCount += 1;
            }

            const isMounted =
              !isVirtualized
              || (idx >= windowRange.start && idx <= windowRange.end)
              || isEditing
              || isMenuOpen
              || isDragging
              || blk.kind === 'dsh-tool';

            const placeholderHeight = measuredHeightsRef.current.get(stableKey) || estimateBlockHeight(blk);

            return h(StudioBlockRow, {
              key: rowKey,
              blk,
              idx,
              isMounted,
              placeholderHeight,
              editable,
              interactive,
              isEditing,
              editingMeta: isEditing ? activeBlock : null,
              isMenuOpen,
              isDragging,
              dropPos,
              refDefSuffix,
              docPath,
              resourceAddress,
              useResource,
              sessionId,
              useTabInfo,
              addResource,
              revision,
              eagerToolMount,
              t,
              sharedStandardProps,
              previewElRef: localPreviewRef,
              actionsRef,
              registerBlockEl,
              onJumpHeading: handleJumpHeading,
            });
          }),
          editable &&
            h(
              'div',
              {
                className: 'dms-append-zone',
                style: { marginLeft: '42px' },
                onClick: () => {
                  if (suppressOutsideEditClickRef.current) {
                    suppressOutsideEditClickRef.current = false;
                    return;
                  }
                  insertFreshBlockAt(blocks.length, '/', true);
                },
              },
              t('addBlockHint'),
            ),
        );
      }

      // ---------------------------------------------------------------------
      // Crisp 1.3px-stroke inline SVG icons matching DSH's native toolbar chrome
      // ---------------------------------------------------------------------
      function SvgIcon({ size = 15, children }) {
        return h(
          'svg',
          {
            width: size,
            height: size,
            viewBox: '0 0 16 16',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.3,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': 'true',
          },
          children,
        );
      }

      const IconRead = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M2.2 8C3.5 5.3 5.6 4 8 4s4.5 1.3 5.8 4c-1.3 2.7-3.4 4-5.8 4S3.5 10.7 2.2 8Z' }),
        h('circle', { cx: 8, cy: 8, r: 1.7 }),
      );
      const IconLive = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M10.8 2.8l2.4 2.4-7.2 7.2-2.9.5.5-2.9 7.2-7.2Z' }),
      );
      const IconCodeEdit = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M5.5 5L2.5 8l3 3M10.5 5l3 3-3 3M8.9 3.8L7.1 12.2' }),
      );
      const IconSplit = () => h(SvgIcon, { size: 13.5 },
        h('rect', { x: 2.2, y: 3, width: 11.6, height: 10, rx: 1.8 }),
        h('path', { d: 'M8 3v10' }),
      );
      const IconSparkles = () => h(SvgIcon, { size: 15 },
        h('path', { d: 'M8 2.2l1.1 3.3L12.4 6.6l-3.3 1.1L8 11l-1.1-3.3-3.3-1.1 3.3-1.1L8 2.2Z' }),
        h('path', { d: 'M12.4 10.6l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5.5-1.4Z' }),
      );
      const IconUndo = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M4.5 6.2H10a2.8 2.8 0 1 1 0 5.6H7.2' }),
        h('path', { d: 'M6.5 4L4.2 6.2l2.3 2.2' }),
      );
      const IconRedo = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M11.5 6.2H6a2.8 2.8 0 1 0 0 5.6h2.8' }),
        h('path', { d: 'M9.5 4l2.3 2.2-2.3 2.2' }),
      );
      const IconQuote = () => h(SvgIcon, { size: 13.5 },
        h('path', { d: 'M6.5 6.5H4.2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1.3c0 1.1-.6 1.9-1.7 2.2' }),
        h('path', { d: 'M12.3 6.5H10a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1.3c0 1.1-.6 1.9-1.7 2.2' }),
      );
      const IconPlus = () => h(SvgIcon, { size: 13 },
        h('path', { d: 'M8 3.5v9M3.5 8h9' }),
      );
      const IconGrip = () => h(
        'svg',
        { width: 12, height: 14, viewBox: '0 0 12 14', fill: 'currentColor', 'aria-hidden': 'true' },
        h('circle', { cx: 3.8, cy: 3.5, r: 1.05 }),
        h('circle', { cx: 8.2, cy: 3.5, r: 1.05 }),
        h('circle', { cx: 3.8, cy: 7, r: 1.05 }),
        h('circle', { cx: 8.2, cy: 7, r: 1.05 }),
        h('circle', { cx: 3.8, cy: 10.5, r: 1.05 }),
        h('circle', { cx: 8.2, cy: 10.5, r: 1.05 }),
      );

      // ---------------------------------------------------------------------
      // Component: Document Toolbar Action (`sidebar.right.tab.document.action`)
      // Quiet native DSH chrome: hairline divider + flat mode icons + 28x28 AI sparkle toggle
      // ---------------------------------------------------------------------
      function StudioToolbarAction({ useTabInfo, sessionId, t }) {
        const { tab } = useTabInfo();
        const tabKey = makeTabKey(sessionId, tab);
        const st = useTabState(store, tabKey);
        const dirty = st.draft.replace(/\u200b/g, '') !== st.text;

        const setMode = (nextMode) => {
          writePref(MODE_PREF_KEY, nextMode);
          store.update(tabKey, { mode: nextMode });
        };

        const toggleInteractive = () => {
          const next = !st.interactive;
          writePref(INTERACTIVE_PREF_KEY, next ? '1' : '0');
          store.update(tabKey, { interactive: next });
        };

        return h(
          'div',
          { className: 'dms-header-controls', 'data-dms-toolbar': '' },
          h(
            'div',
            { className: 'dms-seg', role: 'group', 'aria-label': t('viewerLabel') },
            [
              ['read', t('modeRead'), IconRead],
              ['live', t('modeLive'), IconLive],
              ['source', t('modeSource'), IconCodeEdit],
              ['split', t('modeSplit'), IconSplit],
            ].map(([id, label, IconComp]) =>
              h(
                'button',
                {
                  key: id,
                  type: 'button',
                  className: 'dms-seg-btn',
                  title: label,
                  'aria-pressed': st.mode === id ? 'true' : 'false',
                  onClick: () => setMode(id),
                },
                h(IconComp, null),
                h('span', null, label),
              ),
            ),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'dms-icon-tool',
              'aria-pressed': st.interactive ? 'true' : 'false',
              'aria-label': st.interactive ? t('interactiveOn') : t('interactiveOff'),
              title: `${st.interactive ? t('interactiveOn') : t('interactiveOff')} · ${t('interactiveTitle')}`,
              onClick: toggleInteractive,
            },
            h(IconSparkles, null),
            st.interactive && h('span', { className: 'dms-icon-tool-dot', 'aria-hidden': 'true' }),
          ),
          (dirty || st.saving) &&
            h(
              'button',
              {
                type: 'button',
                className: 'dms-save-tool',
                disabled: st.saving,
                title: t('shortcutSave'),
                onClick: () => { void store.triggerSave(tabKey); },
              },
              h('span', { className: 'dms-dot', 'aria-hidden': 'true' }),
              h('span', null, st.saving ? t('saving') : t('save')),
            ),
        );
      }

      // ---------------------------------------------------------------------
      // Component: Main Document Studio Body (`sidebar.right.tab.document`)
      // ---------------------------------------------------------------------
      function MarkdownStudioBody(props) {
        const {
          content,
          resourceAddress,
          useResource,
          useTabInfo,
          scrollportRef,
          addResource,
          sessionId,
          inputActions,
          useSession,
          useContextMenu,
          useAccess,
          renderFactorySlot,
          t,
        } = props;

        const { tab, sidebar } = useTabInfo();
        const tabKey = makeTabKey(sessionId, tab, resourceAddress);
        const st = useTabState(store, tabKey);
        // P0-1: single-argument useResource(address)
        const meta = useResource(resourceAddress);
        const parsedAddr = React.useMemo(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);
        const targetSessionId = parsedAddr?.sessionId || sessionId;
        const targetPath = meta?.value?.absolutePath || parsedAddr?.path || '';
        const revision = content?.kind === 'renderer' ? content.revision : 0;

        const textareaRef = React.useRef(null);
        const mirrorRef = React.useRef(null);
        const previewElRef = React.useRef(null);
        const workspaceRef = React.useRef(null);
        const editorLineMapRef = React.useRef({ text: null, width: 0, lines: [], paddingTop: 12 });
        const anchorCacheRef = React.useRef(null);
        const scrollSyncRafRef = React.useRef({ editor: 0, preview: 0 });
        const syncLockRef = React.useRef({ owner: null, until: 0 });
        const loadGenRef = React.useRef(0);
        const activeAbortRef = React.useRef(null);
        const timerCleanupRef = React.useRef([]);

        const [debouncedDraft, setDebouncedDraft] = React.useState(st.draft);
        const [extracting, setExtracting] = React.useState(false);
        const [chatSentFlash, setChatSentFlash] = React.useState(false);
        const [splitRatio, setSplitRatio] = React.useState(() => {
          const parsed = parseFloat(readPref(SPLIT_RATIO_PREF_KEY, '48'));
          return Number.isFinite(parsed) && parsed >= 20 && parsed <= 80 ? parsed : 48;
        });
        const [resizingSplit, setResizingSplit] = React.useState(false);

        const startSplitResize = React.useCallback((ev) => {
          const ws = workspaceRef.current;
          if (!ws) return;
          ev.preventDefault();
          const rect = ws.getBoundingClientRect();
          const isVertical = window.getComputedStyle(ws).flexDirection === 'column';
          setResizingSplit(true);

          const onMove = (moveEv) => {
            const clientPos = isVertical ? moveEv.clientY : moveEv.clientX;
            const origin = isVertical ? rect.top : rect.left;
            const total = Math.max(1, isVertical ? rect.height : rect.width);
            const pct = Math.max(20, Math.min(80, ((clientPos - origin) / total) * 100));
            setSplitRatio(pct);
            writePref(SPLIT_RATIO_PREF_KEY, pct.toFixed(1));
          };

          const onUp = () => {
            setResizingSplit(false);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
          };

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        }, []);

        const sharedStandardProps = React.useMemo(() => ({
          useResource,
          useSession,
          useContextMenu,
          useAccess,
          renderFactorySlot,
          sessionId: targetSessionId,
        }), [useResource, useSession, useContextMenu, useAccess, renderFactorySlot, targetSessionId]);

        // Cleanup timers & active fetches on unmount
        React.useEffect(() => {
          return () => {
            if (activeAbortRef.current) activeAbortRef.current.abort();
            for (const id of timerCleanupRef.current) clearTimeout(id);
            timerCleanupRef.current = [];
          };
        }, []);

        // Cleanup tab state when tab actually closes (bound to tab.signal lifetime, survives tab/session unmounts)
        React.useEffect(() => {
          store.bindLifetime(tabKey, tab.signal);
        }, [tabKey, tab.signal]);

        const settingsSnap = useSimpleStore(settingsStore);
        const perfSettings = settingsSnap.values;

        // Debounce live preview in Split mode (configurable in Plugin Settings)
        const prevDebouncedTabKeyRef = React.useRef(tabKey);
        React.useEffect(() => {
          if (prevDebouncedTabKeyRef.current !== tabKey || st.mode !== 'split') {
            prevDebouncedTabKeyRef.current = tabKey;
            setDebouncedDraft(st.draft);
            return undefined;
          }
          const timer = setTimeout(() => setDebouncedDraft(st.draft), perfSettings.splitDebounceMs);
          return () => clearTimeout(timer);
        }, [tabKey, st.draft, st.mode, perfSettings.splitDebounceMs]);

        // Keep the exact `workspaceFiles` version string observed by TextPreview (`meta.value.version`).
        // Always report THIS string to `content.loaded(...)` so TextPreview's `observedVersion !== current.version`
        // NEVER mismatches our Host `ctx.fs` FsVersion and NEVER enters an autoRefresh reload loop!
        const remoteVersion = meta?.value?.version ? String(meta.value.version) : null;
        const observedMetaVerRef = React.useRef(remoteVersion);
        observedMetaVerRef.current = remoteVersion;

        const reportRendererLoaded = React.useCallback((fallbackVersion) => {
          if (content?.kind !== 'renderer' || typeof content.loaded !== 'function') return;
          const ver = observedMetaVerRef.current || fallbackVersion;
          if (ver) content.loaded(ver);
        }, [content]);

        // Load document with generation guard & AbortController (P0-2)
        // NEVER sets `loading: true` once this tab has already loaded the file, so focus NEVER drops!
        const loadDocument = React.useCallback(async (opts = {}) => {
          const { silent = false, forceOverwrite = false, expectRev = revision } = opts;
          const curBefore = store.get(tabKey);
          const pathToRead = resolveDocumentPath(curBefore, resourceAddress, targetPath);
          if (!pathToRead) return;

          if (activeAbortRef.current) activeAbortRef.current.abort();
          const ac = new AbortController();
          activeAbortRef.current = ac;
          const gen = ++loadGenRef.current;

          const isColdFirstLoad = curBefore.loadedPath !== resourceAddress;
          if (!silent && isColdFirstLoad) {
            store.update(tabKey, { loading: true, loadError: null });
          }

          try {
            const qs = new URLSearchParams();
            qs.set('path', pathToRead);
            if (targetSessionId) qs.set('sessionId', targetSessionId);
            const data = await apiFetch(`/file?${qs.toString()}`, { method: 'GET', signal: ac.signal });
            if (ac.signal.aborted || gen !== loadGenRef.current || tab.signal?.aborted) return;

            const cur = store.get(tabKey);
            const hasUnsaved = cur.loadedPath === resourceAddress && cur.draft.replace(/\u200b/g, '') !== cur.text;
            const sameContentAsLoaded = cur.loadedPath === resourceAddress && data.content === cur.text;

            // If disk content is identical to what we already hold/saved, reconcile silently without touching focus, draft, or Undo stack!
            if (sameContentAsLoaded) {
              store.update(tabKey, {
                loading: false,
                loadError: null,
                version: data.version,
                absolutePath: data.path,
                loadedRevision: expectRev,
                loadedPath: resourceAddress,
                conflict: null,
                saveError: null,
              });
              reportRendererLoaded(data.version);
              return;
            }

            if (hasUnsaved && !forceOverwrite) {
              // Never wipe unsaved draft on external change or reload — surface conflict banner instead!
              store.update(tabKey, {
                loading: false,
                loadedRevision: expectRev,
                conflict: {
                  latestContent: data.content,
                  latestVersion: data.version,
                },
              });
              reportRendererLoaded(data.version);
              return;
            }

            const isTrueExternalUpdate = silent && cur.loadedPath === resourceAddress && data.content !== cur.text;
            store.update(tabKey, {
              loading: false,
              loadError: null,
              text: data.content,
              draft: data.content,
              undoStack: [],
              redoStack: [],
              lastHistoryAt: 0,
              version: data.version,
              absolutePath: data.path,
              loadedRevision: expectRev,
              loadedPath: resourceAddress,
              conflict: null,
              saveError: null,
              notice: isTrueExternalUpdate ? t('externalChanged') : null,
            });
            setDebouncedDraft(data.content);
            reportRendererLoaded(data.version);
          } catch (err) {
            if (ac.signal.aborted || gen !== loadGenRef.current || tab.signal?.aborted) return;
            store.update(tabKey, {
              loading: false,
              loadError: err?.message || t('loadFailed'),
            });
            if (content?.kind === 'renderer' && typeof content.failed === 'function') {
              content.failed();
            }
          }
        }, [tabKey, tab.signal, targetPath, targetSessionId, resourceAddress, revision, content, reportRendererLoaded, t]);

        // Initial load & explicit reload (switching tabs keeps store intact without reloading)
        React.useEffect(() => {
          const cur = store.get(tabKey);
          if (cur.loadedPath === resourceAddress && cur.loadedRevision === revision && !cur.loading) {
            return;
          }
          const isReload = cur.loadedPath === resourceAddress && cur.loadedRevision !== null;
          // If TextPreview bumped revision right after our own save, acknowledge version without noisy reload
          if (isReload && (cur.saving || Date.now() - (cur.lastSavedAt || 0) < 2500)) {
            store.update(tabKey, { loadedRevision: revision });
            reportRendererLoaded(cur.version);
            return;
          }
          void loadDocument({
            silent: isReload,
            forceOverwrite: !isReload,
            expectRev: revision,
          });
        }, [tabKey, resourceAddress, revision, targetPath]);

        // Watch external metadata version changes strictly by comparing observedMetaVersion (never cross-comparing with Host FsVersion!)
        const lastSeenRemoteVerRef = React.useRef({ key: null, version: null });
        React.useEffect(() => {
          if (!remoteVersion) return;
          const prevSeen = lastSeenRemoteVerRef.current.key === tabKey ? lastSeenRemoteVerRef.current.version : null;
          if (prevSeen === remoteVersion) return;
          lastSeenRemoteVerRef.current = { key: tabKey, version: remoteVersion };

          const cur = store.get(tabKey);
          // First time metadata arrives after initial load: sync TextPreview's loaded version so autoRefresh stays quiet!
          if (prevSeen === null) {
            if (cur.loadedPath === resourceAddress && !cur.loading) {
              reportRendererLoaded(remoteVersion);
            }
            return;
          }

          if (cur.loading || cur.loadedPath !== resourceAddress) return;

          // If this watcher tick is our own save settling on disk, acknowledge immediately and stay silent!
          if (cur.saving || Date.now() - (cur.lastSavedAt || 0) < 2500) {
            reportRendererLoaded(remoteVersion);
            return;
          }

          // Genuine external modification: check in background without unmounting or stealing focus
          void loadDocument({ silent: true, forceOverwrite: false, expectRev: revision });
        }, [remoteVersion, tabKey, resourceAddress, revision, loadDocument, reportRendererLoaded]);

        // Auto-clear transient notice
        React.useEffect(() => {
          if (!st.notice) return undefined;
          const timer = setTimeout(() => store.update(tabKey, { notice: null }), 2600);
          return () => clearTimeout(timer);
        }, [st.notice, tabKey]);

        // Save handler with FsVersion optimistic lock
        const saveDocument = React.useCallback(async (opts = {}) => {
          const cur = store.get(tabKey);
          const filePath = resolveDocumentPath(cur, resourceAddress, targetPath);
          if (!filePath || cur.saving) return;
          const cleanDraft = cur.draft.replace(/\u200b/g, '');
          if (!opts.force && cleanDraft === cur.text) return;
          store.update(tabKey, { saving: true, saveError: null });
          try {
            const res = await apiFetch('/file', {
              method: 'POST',
              body: JSON.stringify({
                sessionId: targetSessionId,
                path: filePath,
                content: cleanDraft,
                expectedVersion: cur.version || undefined,
                force: Boolean(opts.force),
              }),
            });
            store.update(tabKey, {
              saving: false,
              text: cleanDraft,
              draft: cur.draft,
              version: res.version,
              absolutePath: res.path || filePath,
              conflict: null,
              saveError: null,
              lastSavedAt: Date.now(),
            });
            reportRendererLoaded(res.version);
          } catch (err) {
            if (err?.status === 409 || err?.code === 'FS_STALE_VERSION') {
              store.update(tabKey, {
                saving: false,
                conflict: {
                  latestContent: err?.data?.latestContent ?? null,
                  latestVersion: err?.data?.latestVersion ?? null,
                },
              });
            } else {
              store.update(tabKey, {
                saving: false,
                saveError: err?.message || 'Save failed',
              });
            }
          }
        }, [tabKey, resourceAddress, targetPath, targetSessionId, reportRendererLoaded]);

        React.useEffect(() => {
          store.setSaveHandler(tabKey, saveDocument);
          return () => store.setSaveHandler(tabKey, null);
        }, [tabKey, saveDocument]);

        // Auto-save ONLY after a block edit finishes / commits (never mid-typing, never stealing focus!)
        const blockSaveTimerRef = React.useRef(null);
        const scheduleBlockCommitSave = React.useCallback(() => {
          if (blockSaveTimerRef.current) clearTimeout(blockSaveTimerRef.current);
          blockSaveTimerRef.current = setTimeout(() => {
            blockSaveTimerRef.current = null;
            const cur = store.get(tabKey);
            if (cur.loading || cur.saving || cur.conflict) return;
            if (cur.draft.replace(/\u200b/g, '') !== cur.text) {
              void saveDocument();
            }
          }, 80);
        }, [tabKey, saveDocument]);

        React.useEffect(() => {
          return () => {
            if (blockSaveTimerRef.current) clearTimeout(blockSaveTimerRef.current);
          };
        }, []);

        // Forward preview DOM element to TextPreview's scrollportRef (P2-5)
        const bindPreviewRef = React.useCallback((el) => {
          previewElRef.current = el;
          if (typeof scrollportRef === 'function') scrollportRef(el);
        }, [scrollportRef]);

        // -------------------------------------------------------------------
        // VSCode-style bidirectional content-aligned scroll sync for Split mode
        // Measures TRUE soft-wrapped pixel offsets of every logical line in the
        // textarea via an offscreen mirror div, then builds a monotonic pair map
        // (editorBlockY <-> previewBlockY) for every rendered Markdown/plugin block.
        // -------------------------------------------------------------------
        const ensureEditorLineOffsets = React.useCallback((ta, sourceText) => {
          const mirror = mirrorRef.current;
          if (!ta || !mirror) return null;
          const width = ta.clientWidth;
          if (width <= 0) return null;

          const cached = editorLineMapRef.current;
          if (cached.text === sourceText && Math.abs(cached.width - width) < 1 && cached.lines.length > 0) {
            return cached;
          }

          const cs = window.getComputedStyle(ta);
          const paddingTop = parseFloat(cs.paddingTop) || 12;
          mirror.style.width = `${width}px`;
          mirror.style.fontFamily = cs.fontFamily;
          mirror.style.fontSize = cs.fontSize;
          mirror.style.fontWeight = cs.fontWeight;
          mirror.style.lineHeight = cs.lineHeight;
          mirror.style.letterSpacing = cs.letterSpacing;
          mirror.style.paddingTop = cs.paddingTop;
          mirror.style.paddingRight = cs.paddingRight;
          mirror.style.paddingBottom = cs.paddingBottom;
          mirror.style.paddingLeft = cs.paddingLeft;
          mirror.style.tabSize = cs.tabSize || '2';

          const rawLines = String(sourceText || '').replace(/\r\n/g, '\n').split('\n');
          const frag = document.createDocumentFragment();
          for (let i = 0; i < rawLines.length; i += 1) {
            const div = document.createElement('div');
            div.className = 'dms-mirror-line';
            div.textContent = rawLines[i].length > 0 ? rawLines[i] : '\u200b';
            frag.appendChild(div);
          }
          mirror.textContent = '';
          mirror.appendChild(frag);

          const scale = mirror.scrollHeight > 0 && ta.scrollHeight > 0
            ? ta.scrollHeight / mirror.scrollHeight
            : 1;

          const measured = new Array(rawLines.length);
          const children = mirror.children;
          for (let i = 0; i < children.length; i += 1) {
            const el = children[i];
            const top = el.offsetTop * scale;
            const bottom = (el.offsetTop + el.offsetHeight) * scale;
            measured[i] = { top, bottom };
          }

          const result = { text: sourceText, width, lines: measured, paddingTop: paddingTop * scale };
          editorLineMapRef.current = result;
          return result;
        }, []);

        // Invalidate cached mirror & anchor metrics when source/split pane resizes, and free mirror DOM off-mode
        React.useEffect(() => {
          anchorCacheRef.current = null;
          if (st.mode !== 'split' && st.mode !== 'source') {
            if (mirrorRef.current) mirrorRef.current.textContent = '';
            editorLineMapRef.current = { text: null, width: 0, lines: [], paddingTop: 12 };
            return undefined;
          }
          const ta = textareaRef.current;
          const pv = previewElRef.current;
          if (typeof ResizeObserver === 'undefined' || (!ta && !pv)) return undefined;
          const ro = new ResizeObserver(() => {
            editorLineMapRef.current = { text: null, width: 0, lines: [], paddingTop: 12 };
            anchorCacheRef.current = null;
          });
          if (ta) ro.observe(ta);
          if (pv && st.mode === 'split') ro.observe(pv);
          return () => {
            ro.disconnect();
            if (scrollSyncRafRef.current.editor) {
              window.cancelAnimationFrame(scrollSyncRafRef.current.editor);
              scrollSyncRafRef.current.editor = 0;
            }
            if (scrollSyncRafRef.current.preview) {
              window.cancelAnimationFrame(scrollSyncRafRef.current.preview);
              scrollSyncRafRef.current.preview = 0;
            }
          };
        }, [st.mode]);

        const buildContentAnchorPairs = React.useCallback((ta, pv, sourceText) => {
          const taScrollHeight = ta.scrollHeight;
          const pvScrollHeight = pv.scrollHeight;
          const taMax = Math.max(0, taScrollHeight - ta.clientHeight);
          const pvMax = Math.max(0, pvScrollHeight - pv.clientHeight);
          if (taMax <= 0 || pvMax <= 0) return null;

          const taWidth = ta.clientWidth;
          const pvWidth = pv.clientWidth;
          const cached = anchorCacheRef.current;
          if (
            cached
            && cached.text === sourceText
            && cached.taWidth === taWidth
            && cached.pvWidth === pvWidth
            && cached.taScrollHeight === taScrollHeight
            && cached.pvScrollHeight === pvScrollHeight
            && cached.taMax === taMax
            && cached.pvMax === pvMax
          ) {
            return cached.result;
          }

          const lineMap = ensureEditorLineOffsets(ta, sourceText);
          if (!lineMap || lineMap.lines.length === 0) return null;

          const pvCs = window.getComputedStyle(pv);
          const pvPadTop = parseFloat(pvCs.paddingTop) || 10;
          const pvRect = pv.getBoundingClientRect();
          const nodes = pv.querySelectorAll('[data-dms-line-start]');
          if (nodes.length === 0) return null;

          const maxLineIdx = lineMap.lines.length - 1;
          const pairs = [{ ed: 0, pv: 0 }];

          const pushMonotonic = (edVal, pvVal) => {
            const ed = Math.max(0, Math.min(taMax, edVal));
            const p = Math.max(0, Math.min(pvMax, pvVal));
            const last = pairs[pairs.length - 1];
            if (ed > last.ed + 0.5 && p > last.pv + 0.5) {
              pairs.push({ ed, pv: p });
            }
          };

          for (const node of nodes) {
            const sLine = Math.max(0, Math.min(maxLineIdx, Number(node.getAttribute('data-dms-line-start'))));
            const eLineRaw = Number(node.getAttribute('data-dms-line-end'));
            const eLine = Math.max(sLine, Math.min(maxLineIdx, Number.isFinite(eLineRaw) ? eLineRaw - 1 : sLine));
            if (!Number.isFinite(sLine)) continue;

            const rect = node.getBoundingClientRect();
            const pvTop = (rect.top - pvRect.top) + pv.scrollTop - pvPadTop;
            const pvBottom = pvTop + rect.height;

            const edTop = lineMap.lines[sLine].top - lineMap.paddingTop;
            const edBottom = lineMap.lines[eLine].bottom - lineMap.paddingTop;

            pushMonotonic(edTop, pvTop);
            // Also anchor block bottoms for tall blocks (tables, code blocks, plugin cards, long wrapped paragraphs)
            if (rect.height > 48 || (edBottom - edTop) > 48) {
              pushMonotonic(edBottom, pvBottom);
            }
          }

          const last = pairs[pairs.length - 1];
          if (last.ed < taMax || last.pv < pvMax) {
            pairs.push({ ed: taMax, pv: pvMax });
          }

          const result = { pairs, taMax, pvMax };
          anchorCacheRef.current = {
            text: sourceText,
            taWidth,
            pvWidth,
            taScrollHeight,
            pvScrollHeight,
            taMax,
            pvMax,
            result,
          };
          return result;
        }, [ensureEditorLineOffsets]);

        const interpolatePairs = (pairs, value, fromKey, toKey) => {
          if (pairs.length === 0) return 0;
          if (value <= pairs[0][fromKey]) return pairs[0][toKey];
          const last = pairs[pairs.length - 1];
          if (value >= last[fromKey]) return last[toKey];
          // Binary search for bracketing segment
          let lo = 0;
          let hi = pairs.length - 1;
          while (lo + 1 < hi) {
            const mid = (lo + hi) >> 1;
            if (pairs[mid][fromKey] <= value) lo = mid;
            else hi = mid;
          }
          const a = pairs[lo];
          const b = pairs[hi];
          const span = b[fromKey] - a[fromKey];
          if (span <= 0) return a[toKey];
          const frac = (value - a[fromKey]) / span;
          return a[toKey] + frac * (b[toKey] - a[toKey]);
        };

        const syncEditorToPreview = React.useCallback(() => {
          if (st.mode !== 'split' || !st.syncScroll) return;
          if (scrollSyncRafRef.current.editor) return;
          scrollSyncRafRef.current.editor = window.requestAnimationFrame(() => {
            scrollSyncRafRef.current.editor = 0;
            const now = performance.now();
            if (syncLockRef.current.owner === 'preview' && now < syncLockRef.current.until) return;
            const ta = textareaRef.current;
            const pv = previewElRef.current;
            if (!ta || !pv) return;

            const mapped = buildContentAnchorPairs(ta, pv, debouncedDraft);
            if (!mapped) return;

            syncLockRef.current = { owner: 'editor', until: now + 90 };
            const targetPv = interpolatePairs(mapped.pairs, ta.scrollTop, 'ed', 'pv');
            pv.scrollTop = Math.max(0, Math.min(mapped.pvMax, targetPv));
          });
        }, [st.mode, st.syncScroll, debouncedDraft, buildContentAnchorPairs]);

        const syncPreviewToEditor = React.useCallback(() => {
          if (st.mode !== 'split' || !st.syncScroll) return;
          if (scrollSyncRafRef.current.preview) return;
          scrollSyncRafRef.current.preview = window.requestAnimationFrame(() => {
            scrollSyncRafRef.current.preview = 0;
            const now = performance.now();
            if (syncLockRef.current.owner === 'editor' && now < syncLockRef.current.until) return;
            const ta = textareaRef.current;
            const pv = previewElRef.current;
            if (!ta || !pv) return;

            const mapped = buildContentAnchorPairs(ta, pv, debouncedDraft);
            if (!mapped) return;

            syncLockRef.current = { owner: 'preview', until: now + 90 };
            const targetEd = interpolatePairs(mapped.pairs, pv.scrollTop, 'pv', 'ed');
            ta.scrollTop = Math.max(0, Math.min(mapped.taMax, targetEd));
          });
        }, [st.mode, st.syncScroll, debouncedDraft, buildContentAnchorPairs]);

        // -------------------------------------------------------------------
        // Source-line navigation from chat citations (e.g. README.md:38 / #L38)
        // Listens to `tab.navigation` across Read / Live / Source / Split modes.
        // -------------------------------------------------------------------
        const navRevision = tab?.navigation?.revision;
        const navParams = tab?.navigation?.params;
        const navLine = navParams && typeof navParams === 'object' && 'line' in navParams
          ? Number(navParams.line)
          : undefined;

        React.useEffect(() => {
          if (!Number.isFinite(navLine) || navLine < 1) return undefined;
          if (navRevision === undefined || navRevision === null) return undefined;
          if (st.loading || st.loadedPath !== resourceAddress) return undefined;
          if (store.get(tabKey).lastNavRevision === navRevision) return undefined;

          store.update(tabKey, { lastNavRevision: navRevision });

          const zeroLine = Math.max(0, Math.floor(navLine) - 1);
          let raf1 = 0;
          let raf2 = 0;
          let flashTimer = 0;
          let flashedEl = null;

          const runScroll = () => {
            const curState = store.get(tabKey);
            const mode = curState.mode;
            const now = performance.now();
            // Prevent split scroll-sync from overriding the explicit line target
            syncLockRef.current = { owner: 'editor', until: now + 280 };

            // 1. Source / Split left pane: scroll to exact wrapped line + select line text
            if (mode === 'source' || mode === 'split') {
              const ta = textareaRef.current;
              if (ta) {
                const sourceText = curState.draft;
                const lineMap = ensureEditorLineOffsets(ta, sourceText);
                let targetY = 0;
                if (lineMap && lineMap.lines.length > 0) {
                  const clamped = Math.min(zeroLine, lineMap.lines.length - 1);
                  targetY = Math.max(0, lineMap.lines[clamped].top - lineMap.paddingTop);
                } else {
                  const cs = window.getComputedStyle(ta);
                  const lh = parseFloat(cs.lineHeight) || 21;
                  targetY = zeroLine * lh;
                }
                const maxScroll = Math.max(0, ta.scrollHeight - ta.clientHeight);
                const viewOffset = Math.min(110, ta.clientHeight * 0.25);
                ta.scrollTop = Math.max(0, Math.min(maxScroll, targetY - viewOffset));

                const range = getLineCharRange(sourceText, zeroLine);
                try {
                  ta.focus({ preventScroll: true });
                  ta.setSelectionRange(range.start, range.end);
                } catch { /* ignore focus errors */ }
              }
            }

            // 2. Read / Live / Split preview pane: scroll to matching block + highlight flash
            if (mode === 'read' || mode === 'live' || mode === 'split') {
              const pv = previewElRef.current;
              if (pv) {
                const nodes = Array.from(pv.querySelectorAll('[data-dms-line-start]'));
                const ranges = nodes
                  .map((el) => {
                    const startLine = Number(el.getAttribute('data-dms-line-start'));
                    const endAttr = Number(el.getAttribute('data-dms-line-end'));
                    const endLine = Number.isFinite(endAttr) ? endAttr : startLine + 1;
                    return Number.isFinite(startLine) ? { startLine, endLine, el } : null;
                  })
                  .filter(Boolean);

                const hit = findTargetBlockForLine(ranges, zeroLine);
                if (hit && ranges[hit.index]) {
                  const targetEl = ranges[hit.index].el;
                  const pvRect = pv.getBoundingClientRect();
                  const rect = targetEl.getBoundingClientRect();
                  const blockTop = (rect.top - pvRect.top) + pv.scrollTop;
                  let anchorY = blockTop;
                  if (hit.exact && rect.height > pv.clientHeight * 0.55) {
                    anchorY = blockTop + rect.height * hit.innerFrac;
                  }
                  const maxScroll = Math.max(0, pv.scrollHeight - pv.clientHeight);
                  const viewOffset = Math.min(110, pv.clientHeight * 0.25);
                  const finalTop = Math.max(0, Math.min(maxScroll, anchorY - viewOffset));
                  try {
                    pv.scrollTo({ top: finalTop, behavior: 'smooth' });
                  } catch {
                    pv.scrollTop = finalTop;
                  }

                  targetEl.classList.remove('dms-nav-flash');
                  // Force reflow so repeated clicks on the same line replay the highlight
                  void targetEl.offsetWidth;
                  targetEl.classList.add('dms-nav-flash');
                  flashedEl = targetEl;
                  flashTimer = window.setTimeout(() => {
                    targetEl.classList.remove('dms-nav-flash');
                  }, 2100);
                }
              }
            }
          };

          // Wait two animation frames so freshly loaded Markdown blocks and scroll restoration settle first
          raf1 = window.requestAnimationFrame(() => {
            raf2 = window.requestAnimationFrame(runScroll);
          });

          return () => {
            if (raf1) window.cancelAnimationFrame(raf1);
            if (raf2) window.cancelAnimationFrame(raf2);
            if (flashTimer) window.clearTimeout(flashTimer);
            if (flashedEl) flashedEl.classList.remove('dms-nav-flash');
          };
        }, [
          tabKey,
          navRevision,
          navLine,
          st.loading,
          st.loadedPath,
          resourceAddress,
          ensureEditorLineOffsets,
        ]);

        // Formatting helpers preserving Undo stack (P2-5)
        const wrapSelection = (before, after = '', placeholder = '') => {
          const el = textareaRef.current;
          if (!el) return;
          const start = el.selectionStart ?? 0;
          const end = el.selectionEnd ?? 0;
          const cur = store.get(tabKey).draft;
          const selected = cur.slice(start, end) || placeholder;
          const replacement = `${before}${selected}${after}`;
          if (!insertIntoTextareaPreservingUndo(el, replacement)) {
            const next = cur.slice(0, start) + replacement + cur.slice(end);
            store.update(tabKey, { draft: next });
          }
          requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(start + before.length, start + before.length + selected.length);
          });
        };

        const extractLargeInlineBlocks = async () => {
          if (extracting) return;
          const cur = store.get(tabKey);
          const docPath = resolveDocumentPath(cur, resourceAddress, targetPath);
          if (!docPath) return;
          const blks = parseMarkdownBlocks(cur.draft, new Set(), true);
          const candidates = blks.filter(
            (b) => b.kind === 'dsh-tool' && !b.src && b.inlineCode.trim().length > EXTERNAL_THRESHOLD_CHARS,
          );
          if (candidates.length === 0) {
            store.update(tabKey, { notice: t('nothingToExtract') });
            return;
          }
          setExtracting(true);
          try {
            let lines = cur.draft.replace(/\r\n/g, '\n').split('\n');
            const sorted = candidates.slice().sort((a, b) => b.startLine - a.startLine);
            let count = 0;
            for (const blk of sorted) {
              let pretty = blk.inlineCode.trim();
              let titleHint = blk.title || '';
              try {
                const parsed = JSON.parse(pretty);
                pretty = JSON.stringify(parsed, null, 2);
                if (!titleHint && typeof parsed?.title === 'string') titleHint = parsed.title;
              } catch {
                // keep verbatim
              }
              const asset = await apiFetch('/asset', {
                method: 'POST',
                body: JSON.stringify({
                  sessionId: targetSessionId,
                  baseFile: docPath,
                  toolName: blk.toolName,
                  titleHint,
                  content: `${pretty}\n`,
                }),
              });
              const titleAttr = titleHint ? ` title="${titleHint.replace(/"/g, '\\"')}"` : '';
              const replacement = [
                `\`\`\`dsh-tool:${blk.toolName} src="${asset.relSrc}"${titleAttr}`,
                '```',
              ];
              lines.splice(blk.startLine, blk.endLine - blk.startLine, ...replacement);
              count += 1;
            }
            store.update(tabKey, {
              draft: lines.join('\n'),
              notice: t('extractedCount', { count }),
            });
          } catch (err) {
            store.update(tabKey, { saveError: err?.message || 'Extract failed' });
          } finally {
            setExtracting(false);
          }
        };

        const insertNativeQuote = React.useCallback((quoteText) => {
          const clean = String(quoteText || '').trim();
          if (!clean) return false;
          let ok = false;
          if (typeof inputActions?.insertQuote === 'function') {
            try {
              ok = Boolean(inputActions.insertQuote(clean));
            } catch {
              ok = false;
            }
          }
          if (!ok && typeof inputActions?.insertText === 'function' && typeof inputActions?.captureInsertion === 'function') {
            try {
              const mdQuote = `${clean.split('\n').map((l) => `> ${l}`).join('\n')}\n\n`;
              ok = Boolean(inputActions.insertText(mdQuote, inputActions.captureInsertion()));
            } catch {
              ok = false;
            }
          }
          if (!ok && navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(clean);
          }
          store.update(tabKey, { notice: t('quotedToChat') });
          return ok;
        }, [inputActions, tabKey, t]);

        const getDisplayNoteRef = React.useCallback(() => {
          const cur = store.get(tabKey);
          return parsedAddr?.path || resolveDocumentPath(cur, resourceAddress, targetPath);
        }, [tabKey, parsedAddr, resourceAddress, targetPath]);

        const quoteExcerptToChat = React.useCallback(({ text, startLine, endLine }) => {
          const clean = String(text || '').trim();
          if (!clean) return;
          const noteRef = formatMentionToken(getDisplayNoteRef());
          const lineTag =
            typeof startLine === 'number' && Number.isFinite(startLine)
              ? (typeof endLine === 'number' && endLine > startLine + 1
                  ? ` L${startLine + 1}-L${endLine}`
                  : ` L${startLine + 1}`)
              : '';
          const header = `[${t('quoteSourceLabel')}: ${noteRef}${lineTag}]`;
          insertNativeQuote(`${header}\n${clean}`);
        }, [getDisplayNoteRef, insertNativeQuote, t]);

        const quoteToolToChat = React.useCallback(({ toolName, title, src, resolvedPath, inlineJson, startLine, endLine }) => {
          const noteRef = formatMentionToken(getDisplayNoteRef());
          const lineTag =
            typeof startLine === 'number' && Number.isFinite(startLine)
              ? ` L${startLine + 1}-L${Math.max(startLine + 1, endLine || startLine + 1)}`
              : '';
          const titleText = title || toolName;
          if (src) {
            const assetRef = formatMentionToken(resolvedPath || src);
            const summary = `[${t('quoteToolLabel')}「${titleText}」 · dsh-tool:${toolName} · ${noteRef}${lineTag} · ${t('quoteAssetLabel')}: ${assetRef}]`;
            insertNativeQuote(summary);
          } else {
            const snippet = String(inlineJson || '').trim();
            const bounded = snippet.length > 1600 ? `${snippet.slice(0, 1600)}\n...` : snippet;
            const header = `[${t('quoteToolLabel')}「${titleText}」 · dsh-tool:${toolName} · ${noteRef}${lineTag}]`;
            insertNativeQuote(`${header}\n\`\`\`json\n${bounded}\n\`\`\``);
          }
        }, [getDisplayNoteRef, insertNativeQuote, t]);

        // Smart bottom-bar "Quote to chat": quotes active selection if any, otherwise inserts @file mention at composer cursor
        const sendSelectionToChat = () => {
          const cur = store.get(tabKey);
          const el = textareaRef.current;
          if (el && el.selectionStart !== el.selectionEnd) {
            const selected = cur.draft.slice(el.selectionStart, el.selectionEnd).trim();
            if (selected) {
              const beforeSel = cur.draft.slice(0, el.selectionStart);
              const startLine = beforeSel.split('\n').length - 1;
              const endLine = startLine + selected.split('\n').length;
              quoteExcerptToChat({ text: selected, startLine, endLine });
              setChatSentFlash(true);
              const tid = setTimeout(() => setChatSentFlash(false), 1800);
              timerCleanupRef.current.push(tid);
              return;
            }
          }
          const winSel = window.getSelection?.();
          if (winSel && !winSel.isCollapsed && previewElRef.current?.contains(winSel.anchorNode)) {
            const extracted = extractSelectionWithTex(winSel);
            if (extracted) {
              quoteExcerptToChat({ text: extracted });
              try { winSel.removeAllRanges(); } catch { /* ignore */ }
              setChatSentFlash(true);
              const tid = setTimeout(() => setChatSentFlash(false), 1800);
              timerCleanupRef.current.push(tid);
              return;
            }
          }

          const mention = `${formatMentionToken(getDisplayNoteRef())} `;
          let delivered = false;
          if (typeof inputActions?.insertText === 'function' && typeof inputActions?.captureInsertion === 'function') {
            try {
              const span = inputActions.captureInsertion();
              delivered = Boolean(inputActions.insertText(mention, span));
            } catch {
              delivered = false;
            }
          }
          if (!delivered && typeof inputActions?.setDraft === 'function') {
            try {
              inputActions.setDraft(mention);
              delivered = true;
            } catch {
              delivered = false;
            }
          }
          if (!delivered && navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(mention);
          }
          store.update(tabKey, { notice: t('quotedToChat') });
          setChatSentFlash(true);
          const tid = setTimeout(() => setChatSentFlash(false), 1800);
          timerCleanupRef.current.push(tid);
        };

        const onTextareaKeyDown = (ev) => {
          if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
            ev.preventDefault();
            void saveDocument();
            return;
          }
          if (ev.key === 'Tab') {
            ev.preventDefault();
            const el = ev.currentTarget;
            if (!insertIntoTextareaPreservingUndo(el, '  ')) {
              const start = el.selectionStart ?? 0;
              const end = el.selectionEnd ?? 0;
              const cur = store.get(tabKey).draft;
              const next = `${cur.slice(0, start)}  ${cur.slice(end)}`;
              store.update(tabKey, { draft: next });
              requestAnimationFrame(() => el.setSelectionRange(start + 2, start + 2));
            }
          }
        };

        const onRootKeyDown = (ev) => {
          if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
            ev.preventDefault();
            void saveDocument();
            return;
          }
          if (st.mode === 'live' && (ev.ctrlKey || ev.metaKey)) {
            const key = ev.key.toLowerCase();
            if (key === 'z' && !ev.shiftKey) {
              ev.preventDefault();
              if (store.undo(tabKey)) scheduleBlockCommitSave();
              return;
            }
            if ((key === 'z' && ev.shiftKey) || key === 'y') {
              ev.preventDefault();
              if (store.redo(tabKey)) scheduleBlockCommitSave();
            }
          }
        };

        const toggleSyncScroll = () => {
          const next = !st.syncScroll;
          writePref(SYNC_SCROLL_PREF_KEY, next ? '1' : '0');
          store.update(tabKey, { syncScroll: next });
        };

        const hasLargeInlineTool = React.useMemo(() => {
          if (!st.draft || !st.draft.includes('dsh-tool:')) return false;
          const blks = parseMarkdownBlocks(st.draft, new Set(), true);
          return blks.some((b) => b.kind === 'dsh-tool' && !b.src && b.inlineCode.trim().length > EXTERNAL_THRESHOLD_CHARS);
        }, [st.draft]);

        const activeDocPath = resolveDocumentPath(st, resourceAddress, targetPath);

        React.useEffect(() => {
          if (tab.visible !== false && activeDocPath && targetSessionId) {
            store.markActiveNotePath(targetSessionId, activeDocPath);
          }
        }, [tab.visible, activeDocPath, targetSessionId]);

        const handleUpdateDraft = React.useCallback(
          (nextDraft, mode = 'coalesce') => store.setDraft(tabKey, nextDraft, mode),
          [tabKey],
        );
        const handleEnablePlugins = React.useCallback(() => {
          writePref(INTERACTIVE_PREF_KEY, '1');
          store.update(tabKey, { interactive: true });
        }, [tabKey]);
        const handleSaveDocument = React.useCallback(() => {
          void saveDocument();
        }, [saveDocument]);

        const { lineCount, charCount, isDirty } = React.useMemo(() => {
          const clean = st.draft ? st.draft.replace(/\u200b/g, '') : '';
          return {
            lineCount: countLinesFast(st.draft),
            charCount: clean.length,
            isDirty: clean !== st.text,
          };
        }, [st.draft, st.text]);

        if (st.loading && st.loadedPath !== resourceAddress) {
          return h('div', { className: 'dms-center-state' }, t('loading'));
        }

        if (st.loadError) {
          return h(
            'div',
            { className: 'dms-center-state' },
            h('div', null, `${t('loadFailed')}: ${st.loadError}`),
            h(
              'button',
              {
                type: 'button',
                className: 'dms-chip-btn',
                onClick: () => { void loadDocument({ forceOverwrite: true }); },
              },
              t('retry'),
            ),
          );
        }

        return h(
          'div',
          { className: 'dms-root', 'data-dms-mode': st.mode, onKeyDown: onRootKeyDown },
          st.conflict &&
            h(
              'div',
              { className: 'dms-banner', 'data-tone': 'warn' },
              h('span', null, t('conflictMsg')),
              h(
                'div',
                { className: 'dms-banner-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-chip-btn',
                    onClick: () => { void loadDocument({ forceOverwrite: true }); },
                  },
                  t('loadLatest'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-chip-btn',
                    'data-dirty': 'true',
                    onClick: () => { void saveDocument({ force: true }); },
                  },
                  t('forceSave'),
                ),
              ),
            ),
          st.saveError &&
            h(
              'div',
              { className: 'dms-banner', 'data-tone': 'error' },
              h('span', null, st.saveError),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-chip-btn',
                  onClick: () => store.update(tabKey, { saveError: null }),
                },
                '×',
              ),
            ),
          st.notice &&
            h(
              'div',
              { className: 'dms-banner', 'data-tone': 'info' },
              h('span', null, st.notice),
              sidebar?.fullscreen && st.notice === t('quotedToChat') &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-chip-btn',
                    onClick: () => {
                      try {
                        const target = ctx.sidebarRight?.commandTarget?.();
                        if (target) ctx.sidebarRight?.toggleFullscreen?.(target);
                      } catch { /* ignore */ }
                    },
                  },
                  t('returnToChat'),
                ),
            ),
          h(
            'div',
            {
              ref: workspaceRef,
              className: 'dms-workspace',
              'data-mode': st.mode,
              'data-resizing': resizingSplit ? 'true' : undefined,
              style: st.mode === 'split' ? { '--dms-split-ratio': `${splitRatio}%` } : undefined,
            },
            (st.mode === 'source' || st.mode === 'split') &&
              h(
                'div',
                { className: 'dms-pane-edit' },
                h(
                  'div',
                  { className: 'dms-edit-bar' },
                  h(
                    'div',
                    { className: 'dms-edit-group' },
                    h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => wrapSelection('**', '**', 'bold') }, 'B'),
                    h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => wrapSelection('*', '*', 'italic') }, 'I'),
                    h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => wrapSelection('`', '`', 'code') }, '</>'),
                    h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => wrapSelection('\n## ', '', 'Heading') }, 'H2'),
                    h('button', { type: 'button', className: 'dms-fmt-btn', onClick: () => wrapSelection('\n- [ ] ', '', 'Task') }, '☑'),
                  ),
                  h(
                    'div',
                    { className: 'dms-edit-group' },
                    st.mode === 'split' &&
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-fmt-btn',
                          'data-active': st.syncScroll ? 'true' : 'false',
                          onClick: toggleSyncScroll,
                        },
                        st.syncScroll ? t('syncScrollOn') : t('syncScrollOff'),
                      ),
                    hasLargeInlineTool &&
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-fmt-btn',
                          disabled: extracting,
                          onClick: () => { void extractLargeInlineBlocks(); },
                        },
                        extracting ? t('extracting') : t('extractLarge'),
                      ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dms-fmt-btn',
                        onClick: sendSelectionToChat,
                      },
                      h(IconQuote, null),
                      h('span', null, chatSentFlash ? t('quotedToChat') : t('quoteToChat')),
                    ),
                  ),
                ),
                h('textarea', {
                  ref: textareaRef,
                  className: 'dms-textarea',
                  value: st.draft,
                  spellCheck: false,
                  onChange: (ev) => store.update(tabKey, { draft: ev.target.value }),
                  onKeyDown: onTextareaKeyDown,
                  onScroll: syncEditorToPreview,
                }),
                (st.mode === 'split' || st.mode === 'source') &&
                  h('div', {
                    ref: mirrorRef,
                    className: 'dms-mirror',
                    'aria-hidden': 'true',
                  }),
              ),
            st.mode === 'split' &&
              h('div', {
                className: 'dms-split-divider',
                role: 'separator',
                'aria-label': t('resizeSplitHint'),
                'data-dragging': resizingSplit ? 'true' : undefined,
                title: t('resizeSplitHint'),
                onPointerDown: startSplitResize,
                onDoubleClick: () => {
                  setSplitRatio(50);
                  writePref(SPLIT_RATIO_PREF_KEY, '50');
                },
              }),
            (st.mode === 'read' || st.mode === 'live' || st.mode === 'split') &&
              h(AiMarkdownBlockView, {
                markdown: st.mode === 'split' ? debouncedDraft : st.draft,
                interactive: st.interactive,
                editable: st.mode === 'live',
                coalesceProse: st.mode === 'read' && perfSettings.coalesceReadProse,
                docPath: activeDocPath,
                resourceAddress,
                useResource,
                sessionId: targetSessionId,
                useTabInfo,
                addResource,
                revision,
                t,
                sharedStandardProps,
                previewRef: bindPreviewRef,
                onPreviewScroll: syncPreviewToEditor,
                onUpdateDraft: handleUpdateDraft,
                onBlockCommitted: scheduleBlockCommitSave,
                onQuoteExcerpt: quoteExcerptToChat,
                onQuoteTool: quoteToolToChat,
                onEnablePlugins: handleEnablePlugins,
                onSave: handleSaveDocument,
              }),
          ),
          h(
            'div',
            { className: 'dms-status-foot' },
            h(
              'div',
              { className: 'dms-edit-group' },
              h('span', { className: 'dms-foot-stat' }, t('linesWords', { lines: lineCount, chars: charCount })),
              st.mode === 'live' && h('span', { className: 'dms-header-sep', 'aria-hidden': 'true' }),
              st.mode === 'live' &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-fmt-btn',
                    disabled: !st.undoStack || st.undoStack.length === 0,
                    title: `${t('undo')} (Ctrl/Cmd+Z)`,
                    'aria-label': t('undo'),
                    onClick: () => { if (store.undo(tabKey)) scheduleBlockCommitSave(); },
                  },
                  h(IconUndo, null),
                ),
              st.mode === 'live' &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-fmt-btn',
                    disabled: !st.redoStack || st.redoStack.length === 0,
                    title: `${t('redo')} (Ctrl/Cmd+Shift+Z)`,
                    'aria-label': t('redo'),
                    onClick: () => { if (store.redo(tabKey)) scheduleBlockCommitSave(); },
                  },
                  h(IconRedo, null),
                ),
            ),
            h(
              'div',
              { className: 'dms-edit-group' },
              st.mode === 'live' && hasLargeInlineTool &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-fmt-btn',
                    disabled: extracting,
                    onClick: () => { void extractLargeInlineBlocks(); },
                  },
                  extracting ? t('extracting') : t('extractLarge'),
                ),
              (st.mode === 'read' || st.mode === 'live') &&
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dms-fmt-btn',
                    onClick: sendSelectionToChat,
                  },
                  h(IconQuote, null),
                  h('span', null, chatSentFlash ? t('quotedToChat') : t('quoteToChat')),
                ),
              h('span', { className: 'dms-header-sep', 'aria-hidden': 'true' }),
              h(
                'span',
                { className: 'dms-foot-stat' },
                h('span', { className: 'dms-dot', 'data-saved': !isDirty && !st.saving ? 'true' : 'false' }),
                h('span', null, st.saving ? t('saving') : isDirty ? t('unsaved') : t('saved')),
              ),
            ),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Component: Tab Title Hover Wrapper (shows full file path on tab hover!)
      // ---------------------------------------------------------------------
      function TabTitleWithPathTooltip(props) {
        const { useTabInfo, useResource } = props;
        const { tab } = useTabInfo();
        const meta = useResource(tab.contentId);
        const parsed = React.useMemo(() => parseSessionFileAddress(tab.contentId), [tab.contentId]);
        const fullPath = meta?.value?.absolutePath || parsed?.path || tab.title;
        const anchorRef = React.useRef(null);

        // Attach hover listeners to the enclosing tab button without adding any layout box
        React.useEffect(() => {
          const anchor = anchorRef.current;
          if (!anchor || !fullPath) return undefined;
          const hostEl = anchor.parentElement?.closest?.('[role="tab"], button') || anchor.parentElement;
          if (!hostEl) return undefined;

          let dwellTimer = null;
          const show = () => {
            dwellTimer = setTimeout(() => {
              const rect = hostEl.getBoundingClientRect();
              const left = Math.max(12, Math.min(window.innerWidth - 320, rect.left));
              const top = Math.min(window.innerHeight - 40, rect.bottom + 6);
              overlayStore.set((prev) => ({ ...prev, tabTooltip: { path: fullPath, left, top } }));
            }, 180);
          };
          const hide = () => {
            if (dwellTimer) {
              clearTimeout(dwellTimer);
              dwellTimer = null;
            }
            overlayStore.set((prev) => (prev.tabTooltip ? { ...prev, tabTooltip: null } : prev));
          };

          hostEl.addEventListener('mouseenter', show);
          hostEl.addEventListener('mouseleave', hide);
          hostEl.addEventListener('mousedown', hide);
          hostEl.addEventListener('dragstart', hide);
          return () => {
            hide();
            hostEl.removeEventListener('mouseenter', show);
            hostEl.removeEventListener('mouseleave', hide);
            hostEl.removeEventListener('mousedown', hide);
            hostEl.removeEventListener('dragstart', hide);
          };
        }, [fullPath]);

        // Delegate rendering to the original built-in TextTitle so icon & layout stay 100% native
        const origEntry = React.useMemo(() => {
          const entries = ctx.slots.entries ? ctx.slots.entries('sidebar.right.pane.tab.title') : [];
          return entries.find(
            (e) => e && e.options?.key === DOC_PREVIEW_TAB_ID && !ownTitleComponents.has(e.component),
          ) || null;
        }, []);

        const inner = origEntry && typeof origEntry.component === 'function'
          ? h(origEntry.component, props)
          : tab.title;

        return h('span', { ref: anchorRef, style: { display: 'contents' } }, inner);
      }
      ownTitleComponents.add(TabTitleWithPathTooltip);

      // ---------------------------------------------------------------------
      // Component: Chat Assistant Action Button (opens Turn Picker Modal)
      // ---------------------------------------------------------------------
      function SaveTurnToNoteAction({ messageId, sessionId, t }) {
        return h(
          'button',
          {
            type: 'button',
            className: 'dms-chat-save-btn',
            'aria-label': t('saveToNote'),
            title: t('saveToNote'),
            onClick: () => {
              if (!sessionId) return;
              overlayStore.set((prev) => ({
                ...prev,
                tabTooltip: null,
                exportModal: { sessionId, messageId },
              }));
            },
          },
          h(
            'svg',
            {
              width: 16,
              height: 16,
              viewBox: '0 0 16 16',
              fill: 'none',
              'aria-hidden': 'true',
            },
            h('path', {
              d: 'M3.5 2.5H9.8L12.5 5.2V13.5H3.5V2.5Z',
              stroke: 'currentColor',
              'stroke-width': 1.25,
              'stroke-linejoin': 'round',
            }),
            h('path', {
              d: 'M5.6 8.6H10.4M8 6.2V11',
              stroke: 'currentColor',
              'stroke-width': 1.25,
              'stroke-linecap': 'round',
            }),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Component: Global Overlay Host (`shell.overlay`): Tab Tooltip + Export Turn Picker Modal
      // ---------------------------------------------------------------------
      function StudioOverlayHost({ t }) {
        const overlay = useSimpleStore(overlayStore);
        const modalReq = overlay.exportModal;
        const tooltip = overlay.tabTooltip;

        const [loading, setLoading] = React.useState(false);
        const [error, setError] = React.useState(null);
        const [outline, setOutline] = React.useState(null);
        const [selectedIds, setSelectedIds] = React.useState(() => new Set());
        const [collapsedTurns, setCollapsedTurns] = React.useState(() => new Set());
        const [destMode, setDestMode] = React.useState('create'); // create | append
        const [targetPath, setTargetPath] = React.useState('');
        const [noteTitle, setNoteTitle] = React.useState('');
        const [externalizeLarge, setExternalizeLarge] = React.useState(true);
        const [exporting, setExporting] = React.useState(false);
        const dialogRef = React.useRef(null);
        const focusedTurnRef = React.useRef(null);

        const closeModal = React.useCallback(() => {
          overlayStore.set((prev) => ({ ...prev, exportModal: null }));
        }, []);

        // Focus modal on open, restore focus on close, and close on Escape
        React.useEffect(() => {
          if (!modalReq) return undefined;
          const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          dialogRef.current?.focus?.({ preventScroll: true });
          const onKey = (ev) => {
            if (ev.key === 'Escape') {
              ev.preventDefault();
              ev.stopPropagation();
              closeModal();
            }
          };
          window.addEventListener('keydown', onKey, true);
          return () => {
            window.removeEventListener('keydown', onKey, true);
            prevFocus?.focus?.({ preventScroll: true });
          };
        }, [modalReq, closeModal]);

        // Load turns whenever modal opens
        React.useEffect(() => {
          if (!modalReq) {
            setOutline(null);
            setError(null);
            setCollapsedTurns(new Set());
            return undefined;
          }
          const ac = new AbortController();
          setLoading(true);
          setError(null);
          setDestMode('create');
          setCollapsedTurns(new Set());
          const qs = new URLSearchParams();
          qs.set('sessionId', modalReq.sessionId);
          if (modalReq.messageId) qs.set('messageId', modalReq.messageId);
          const customTools = getInstalledCustomToolViewNames();
          if (customTools.length > 0) qs.set('tools', customTools.join(','));
          apiFetch(`/turns?${qs.toString()}`, { method: 'GET', signal: ac.signal })
            .then((data) => {
              if (ac.signal.aborted) return;
              setOutline(data);
              setNoteTitle(data.title || '');
              setTargetPath(data.defaultTargetPath || '');
              // Pre-select the clicked turn's AI replies & tool cards
              const initial = new Set();
              const focused = (data.turns || []).find((x) => x.turn === data.focusedTurn) || (data.turns || []).at(-1);
              if (focused) {
                for (const item of focused.items) {
                  if (item.kind !== 'user') initial.add(item.id);
                }
              }
              setSelectedIds(initial);
              setLoading(false);
              requestAnimationFrame(() => {
                focusedTurnRef.current?.scrollIntoView?.({ block: 'nearest' });
              });
            })
            .catch((err) => {
              if (ac.signal.aborted) return;
              setError(err?.message || 'Failed to load turns');
              setLoading(false);
            });
          return () => ac.abort();
        }, [modalReq]);

        const getPresetIds = React.useCallback((kind) => {
          const next = new Set();
          if (!outline) return next;
          const turns = outline.turns || [];
          const focused = turns.find((x) => x.turn === outline.focusedTurn) || turns.at(-1);
          if (kind === 'current-ai' && focused) {
            for (const it of focused.items) if (it.kind !== 'user') next.add(it.id);
          } else if (kind === 'current-all' && focused) {
            for (const it of focused.items) next.add(it.id);
          } else if (kind === 'all-ai') {
            for (const tr of turns) for (const it of tr.items) if (it.kind !== 'user') next.add(it.id);
          } else if (kind === 'all-both') {
            for (const tr of turns) for (const it of tr.items) next.add(it.id);
          }
          return next;
        }, [outline]);

        const activePreset = React.useMemo(() => {
          if (!outline || selectedIds.size === 0) return null;
          for (const kind of ['current-ai', 'current-all', 'all-ai', 'all-both']) {
            const ids = getPresetIds(kind);
            if (ids.size === selectedIds.size && [...ids].every((id) => selectedIds.has(id))) {
              return kind;
            }
          }
          return null;
        }, [outline, selectedIds, getPresetIds]);

        const applyPreset = (kind) => {
          if (!outline) return;
          setSelectedIds(getPresetIds(kind));
        };

        const toggleTurnCollapsed = (turnNum) => {
          setCollapsedTurns((prev) => {
            const next = new Set(prev);
            if (next.has(turnNum)) next.delete(turnNum);
            else next.add(turnNum);
            return next;
          });
        };

        const toggleTurn = (turnObj) => {
          const allSelected = turnObj.items.every((it) => selectedIds.has(it.id));
          const next = new Set(selectedIds);
          for (const it of turnObj.items) {
            if (allSelected) next.delete(it.id);
            else next.add(it.id);
          }
          setSelectedIds(next);
        };

        const toggleItem = (id) => {
          const next = new Set(selectedIds);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          setSelectedIds(next);
        };

        const switchDestMode = (nextMode) => {
          setDestMode(nextMode);
          if (nextMode === 'append') {
            const activePath = store.getLastActiveNotePath(modalReq?.sessionId);
            if (activePath) setTargetPath(activePath);
          } else if (outline?.defaultTargetPath) {
            setTargetPath(outline.defaultTargetPath);
          }
        };

        const submitExport = async () => {
          if (!modalReq || selectedIds.size === 0 || exporting) return;
          setExporting(true);
          setError(null);
          try {
            const localeId = ctx.locale?.getLocale?.()?.id || 'zh';
            const customTools = getInstalledCustomToolViewNames();
            const res = await apiFetch('/export-turn', {
              method: 'POST',
              body: JSON.stringify({
                sessionId: modalReq.sessionId,
                selectedItemIds: [...selectedIds],
                allowedTools: customTools.length > 0 ? customTools : undefined,
                mode: destMode,
                targetPath: targetPath.trim() || undefined,
                title: noteTitle.trim() || undefined,
                externalThresholdChars: externalizeLarge ? EXTERNAL_THRESHOLD_CHARS : 10_000_000,
                locale: localeId,
              }),
            });
            setExporting(false);
            closeModal();
            // P2-4: prefer workspace-relative path so right sidebar deduplicates with file tree tabs!
            const openTarget = res.relPath || res.path;
            if (openTarget) {
              ctx.sidebarRight?.openResource?.(buildSessionFileAddress(modalReq.sessionId, openTarget));
            }
          } catch (err) {
            setExporting(false);
            setError(err?.message || 'Export failed');
          }
        };

        const tooltipParts = tooltip ? splitDisplayPath(tooltip.path) : null;

        return h(
          React.Fragment,
          null,
          tooltip && tooltipParts &&
            h(
              'div',
              {
                className: 'dms-tab-tooltip',
                role: 'tooltip',
                style: { left: `${tooltip.left}px`, top: `${tooltip.top}px` },
              },
              tooltipParts.dir && h('span', { className: 'dms-tab-tooltip-dir' }, tooltipParts.dir),
              h('span', { className: 'dms-tab-tooltip-name' }, tooltipParts.name),
            ),
          modalReq &&
            h(
              'div',
              {
                className: 'dms-modal-mask',
                role: 'presentation',
              },
              h('div', {
                className: 'dms-modal-backdrop',
                'aria-hidden': 'true',
                onClick: closeModal,
              }),
              h(
                'div',
                {
                  ref: dialogRef,
                  tabIndex: -1,
                  className: 'dms-modal',
                  role: 'dialog',
                  'aria-modal': 'true',
                  'aria-label': t('modalTitle'),
                },
                h(
                  'div',
                  { className: 'dms-modal-head' },
                  h(
                    'div',
                    null,
                    h('h2', { className: 'dms-modal-title' }, t('modalTitle')),
                    h('p', { className: 'dms-modal-sub' }, t('modalSubtitle')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dms-modal-close',
                      'aria-label': t('close'),
                      onClick: closeModal,
                    },
                    h(
                      'svg',
                      { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
                      h('path', {
                        d: 'M3.25 3.25L10.75 10.75M10.75 3.25L3.25 10.75',
                        stroke: 'currentColor',
                        strokeWidth: 1.5,
                        strokeLinecap: 'round',
                      }),
                    ),
                  ),
                ),
                h(
                  'div',
                  { className: 'dms-modal-presets' },
                  [
                    ['current-ai', t('presetCurrentAi')],
                    ['current-all', t('presetCurrentAll')],
                    ['all-ai', t('presetAllAi')],
                    ['all-both', t('presetAllBoth')],
                    ['clear', t('presetClear')],
                  ].map(([id, label]) =>
                    h(
                      'button',
                      {
                        key: id,
                        type: 'button',
                        className: 'dms-modal-preset-btn',
                        'data-active': activePreset === id ? 'true' : 'false',
                        onClick: () => applyPreset(id),
                      },
                      label,
                    ),
                  ),
                ),
                error &&
                  h('div', { className: 'dms-banner', 'data-tone': 'error' }, h('span', null, error)),
                h(
                  'div',
                  { className: 'dms-modal-list' },
                  loading
                    ? h('div', { className: 'dms-center-state' }, t('modalLoading'))
                    : !outline || (outline.turns || []).length === 0
                      ? h('div', { className: 'dms-center-state' }, t('modalEmpty'))
                      : outline.turns.map((turnObj) => {
                          const isFocused = turnObj.turn === outline.focusedTurn;
                          const isCollapsed = collapsedTurns.has(turnObj.turn);
                          const selectedCount = turnObj.items.filter((it) => selectedIds.has(it.id)).length;
                          const allChecked = selectedCount > 0 && selectedCount === turnObj.items.length;
                          const someChecked = selectedCount > 0 && selectedCount < turnObj.items.length;
                          return h(
                            'div',
                            {
                              key: turnObj.turn,
                              ref: isFocused ? focusedTurnRef : undefined,
                              className: 'dms-turn-card',
                              'data-focused': isFocused ? 'true' : 'false',
                              'data-collapsed': isCollapsed ? 'true' : 'false',
                            },
                            h(
                              'div',
                              { className: 'dms-turn-head' },
                              h(
                                'label',
                                null,
                                h('input', {
                                  type: 'checkbox',
                                  checked: allChecked,
                                  ref: (el) => { if (el) el.indeterminate = someChecked; },
                                  onChange: () => toggleTurn(turnObj),
                                }),
                                h('span', null, t('turnLabel', { turn: turnObj.turn })),
                                isFocused && h('span', { className: 'dms-role-tag', 'data-kind': 'user' }, t('currentTurnBadge')),
                              ),
                              h(
                                'div',
                                { className: 'dms-turn-head-right' },
                                h('span', { className: 'dms-turn-count' }, `${selectedCount}/${turnObj.items.length}`),
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'dms-turn-collapse-btn',
                                    'aria-expanded': isCollapsed ? 'false' : 'true',
                                    'aria-label': isCollapsed ? t('expandCard') : t('collapseCard'),
                                    onClick: () => toggleTurnCollapsed(turnObj.turn),
                                  },
                                  h(
                                    'svg',
                                    { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
                                    h('path', {
                                      d: 'M3.5 5.25L7 8.75L10.5 5.25',
                                      stroke: 'currentColor',
                                      strokeWidth: 1.4,
                                      strokeLinecap: 'round',
                                      strokeLinejoin: 'round',
                                    }),
                                  ),
                                ),
                              ),
                            ),
                            !isCollapsed &&
                              h(
                                'div',
                                { className: 'dms-turn-items' },
                                turnObj.items.map((item) => {
                                  const checked = selectedIds.has(item.id);
                                  const roleLabel =
                                    item.kind === 'user'
                                      ? t('badgeUser')
                                      : item.kind === 'tool-card'
                                        ? t('badgeTool')
                                        : t('badgeAssistant');
                                  const willExt = item.kind === 'tool-card' && externalizeLarge && item.charCount > EXTERNAL_THRESHOLD_CHARS;
                                  return h(
                                    'label',
                                    { key: item.id, className: 'dms-turn-item' },
                                    h('input', {
                                      type: 'checkbox',
                                      checked,
                                      onChange: () => toggleItem(item.id),
                                    }),
                                    h(
                                      'div',
                                      { className: 'dms-turn-item-body' },
                                      h(
                                        'div',
                                        { className: 'dms-turn-item-meta' },
                                        h('span', { className: 'dms-role-tag', 'data-kind': item.kind }, roleLabel),
                                        item.toolName && h('span', { className: 'dms-tool-badge' }, `dsh-tool:${item.toolName}`),
                                        item.kind === 'tool-card' &&
                                          h('span', { className: 'dms-turn-item-hint' }, willExt ? t('willExternalize') : t('inlineCardHint')),
                                        h('span', { className: 'dms-turn-item-chars' }, t('charsShort', { count: item.charCount })),
                                      ),
                                      h(
                                        'div',
                                        { className: 'dms-turn-item-preview' },
                                        item.kind === 'tool-card' ? (item.title || item.toolName) : item.preview,
                                      ),
                                    ),
                                  );
                                }),
                              ),
                          );
                        }),
                ),
                h(
                  'div',
                  { className: 'dms-modal-foot' },
                  h(
                    'div',
                    { className: 'dms-modal-form-grid' },
                    h(
                      'label',
                      { className: 'dms-field' },
                      h('span', null, t('destPathLabel')),
                      h('input', {
                        type: 'text',
                        className: 'dms-input',
                        value: targetPath,
                        onChange: (ev) => setTargetPath(ev.target.value),
                      }),
                    ),
                    h(
                      'label',
                      { className: 'dms-field' },
                      h('span', null, t('destTitleLabel')),
                      h('input', {
                        type: 'text',
                        className: 'dms-input',
                        value: noteTitle,
                        disabled: destMode === 'append',
                        onChange: (ev) => setNoteTitle(ev.target.value),
                      }),
                    ),
                  ),
                  h(
                    'label',
                    { className: 'dms-check-row' },
                    h('input', {
                      type: 'checkbox',
                      checked: externalizeLarge,
                      onChange: (ev) => setExternalizeLarge(ev.target.checked),
                    }),
                    h('span', null, t('externalizeLabel')),
                  ),
                  h(
                    'div',
                    { className: 'dms-modal-actions' },
                    h(
                      'div',
                      {
                        className: 'dms-modal-seg',
                        style: { '--dms-seg-count': 2, '--dms-seg-index': destMode === 'append' ? 1 : 0 },
                      },
                      h('span', { className: 'dms-modal-seg-indicator', 'aria-hidden': 'true' }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-modal-seg-tab',
                          'aria-pressed': destMode === 'create' ? 'true' : 'false',
                          onClick: () => switchDestMode('create'),
                        },
                        t('destModeCreate'),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-modal-seg-tab',
                          'aria-pressed': destMode === 'append' ? 'true' : 'false',
                          onClick: () => switchDestMode('append'),
                        },
                        t('destModeAppend'),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'dms-modal-btn-group' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-modal-btn',
                          'data-variant': 'outline',
                          onClick: closeModal,
                        },
                        t('cancel'),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dms-modal-btn',
                          'data-variant': 'primary',
                          disabled: exporting || selectedIds.size === 0,
                          onClick: () => { void submitExport(); },
                        },
                        exporting ? t('exporting') : t('exportConfirm', { count: selectedIds.size }),
                      ),
                    ),
                  ),
                ),
              ),
            ),
        );
      }

      // ---------------------------------------------------------------------
      // Component: Plugin Settings Card (`plugins.bundle.config`)
      // ---------------------------------------------------------------------
      function NumericSettingInput({ id, value, min, max, step, disabled, onCommit }) {
        const [draft, setDraft] = React.useState(String(value));
        const focusedRef = React.useRef(false);

        React.useEffect(() => {
          if (!focusedRef.current) setDraft(String(value));
        }, [value]);

        const commitDraft = (raw) => {
          const n = Number(raw);
          if (raw.trim() !== '' && Number.isFinite(n)) {
            const clamped = clampSettingInt(n, min, max, value);
            setDraft(String(clamped));
            if (clamped !== value) onCommit(clamped);
          } else {
            setDraft(String(value));
          }
        };

        return h('input', {
          id,
          type: 'number',
          className: 'dms-cfg-num',
          min,
          max,
          step,
          disabled,
          value: draft,
          onFocus: () => { focusedRef.current = true; },
          onChange: (ev) => {
            const raw = ev.target.value;
            setDraft(raw);
            if (raw.trim() === '') return;
            const n = Number(raw);
            if (Number.isFinite(n) && n >= min && n <= max) {
              onCommit(Math.round(n));
            }
          },
          onBlur: (ev) => {
            focusedRef.current = false;
            commitDraft(ev.target.value);
          },
          onKeyDown: (ev) => {
            if (ev.key === 'Enter') {
              commitDraft(ev.currentTarget.value);
              ev.currentTarget.blur();
            } else if (ev.key === 'Escape') {
              setDraft(String(value));
              ev.currentTarget.blur();
            }
          },
        });
      }

      function StudioSettingsPanel({ t }) {
        const snap = useSimpleStore(settingsStore);
        const vals = snap.values;

        const isDefault = Object.keys(DEFAULT_STUDIO_SETTINGS).every(
          (k) => vals[k] === DEFAULT_STUDIO_SETTINGS[k],
        );

        const activePreset = React.useMemo(() => {
          for (const [id, preset] of Object.entries(STUDIO_SETTING_PRESETS)) {
            if (Object.keys(preset).every((k) => vals[k] === preset[k])) return id;
          }
          return null;
        }, [vals]);

        const statusText =
          snap.syncState === 'saving'
            ? t('cfgStatusSaving')
            : snap.syncState === 'saved'
              ? t('cfgStatusSaved')
              : snap.syncState === 'error'
                ? t('cfgStatusError')
                : snap.syncState === 'local'
                  ? t('cfgStatusLocal')
                  : '';
        const statusTone =
          snap.syncState === 'saved'
            ? 'ok'
            : snap.syncState === 'error'
              ? 'error'
              : 'muted';

        const renderNumberRow = ({ key, label, desc, min, max, step = 1, unit, disabled = false }) =>
          h(
            'div',
            { key, className: 'dms-cfg-row', 'data-disabled': disabled ? 'true' : undefined },
            h(
              'div',
              { className: 'dms-cfg-row-info' },
              h('label', { className: 'dms-cfg-row-label', htmlFor: `dms-cfg-${key}` }, label),
              h('span', { className: 'dms-cfg-row-desc' }, desc),
            ),
            h(
              'div',
              { className: 'dms-cfg-row-ctrl' },
              h('input', {
                type: 'range',
                className: 'dms-cfg-range',
                min,
                max,
                step,
                disabled,
                value: vals[key],
                'aria-label': label,
                onChange: (ev) => updateStudioSettings({ [key]: Number(ev.target.value) }),
              }),
              h(NumericSettingInput, {
                id: `dms-cfg-${key}`,
                value: vals[key],
                min,
                max,
                step,
                disabled,
                onCommit: (nextVal) => updateStudioSettings({ [key]: nextVal }),
              }),
              h('span', { className: 'dms-cfg-unit' }, unit),
            ),
          );

        const renderSwitchRow = ({ key, label, desc, disabled = false }) => {
          const checked = Boolean(vals[key]);
          return h(
            'div',
            { key, className: 'dms-cfg-row', 'data-disabled': disabled ? 'true' : undefined },
            h(
              'div',
              { className: 'dms-cfg-row-info' },
              h('span', { className: 'dms-cfg-row-label', id: `dms-cfg-lbl-${key}` }, label),
              h('span', { className: 'dms-cfg-row-desc' }, desc),
            ),
            h(
              'div',
              { className: 'dms-cfg-row-ctrl' },
              h(
                'button',
                {
                  type: 'button',
                  role: 'switch',
                  className: 'dms-cfg-switch',
                  disabled,
                  'aria-checked': checked ? 'true' : 'false',
                  'aria-labelledby': `dms-cfg-lbl-${key}`,
                  onClick: () => updateStudioSettings({ [key]: !checked }),
                },
                h('span', { className: 'dms-cfg-switch-thumb', 'aria-hidden': 'true' }),
              ),
            ),
          );
        };

        const virtOff = !vals.virtualizeEnabled;

        return h(
          'div',
          { className: 'dms-cfg-card', 'data-dms-settings': '' },
          h(
            'div',
            { className: 'dms-cfg-head' },
            h(
              'div',
              null,
              h('h3', { className: 'dms-cfg-title' }, t('cfgTitle')),
              h('p', { className: 'dms-cfg-desc' }, t('cfgDesc')),
            ),
            h(
              'div',
              { className: 'dms-cfg-head-actions' },
              statusText && h('span', { className: 'dms-cfg-status', 'data-tone': statusTone }, statusText),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dms-chip-btn',
                  disabled: isDefault,
                  onClick: resetStudioSettings,
                },
                t('cfgReset'),
              ),
            ),
          ),
          h(
            'div',
            { className: 'dms-cfg-presets' },
            h('span', { className: 'dms-cfg-preset-label' }, t('cfgPresetLabel')),
            [
              ['eco', t('cfgPresetEco')],
              ['balanced', t('cfgPresetBalanced')],
              ['smooth', t('cfgPresetSmooth')],
            ].map(([id, label]) =>
              h(
                'button',
                {
                  key: id,
                  type: 'button',
                  className: 'dms-cfg-preset-btn',
                  'data-active': activePreset === id ? 'true' : 'false',
                  onClick: () => updateStudioSettings(STUDIO_SETTING_PRESETS[id]),
                },
                label,
              ),
            ),
          ),
          h(
            'div',
            { className: 'dms-cfg-section' },
            h('div', { className: 'dms-cfg-section-title' }, t('cfgGroupPrerender')),
            renderNumberRow({
              key: 'overscanBlocks',
              label: t('cfgOverscanBlocks'),
              desc: t('cfgOverscanBlocksDesc'),
              min: 2,
              max: 80,
              step: 2,
              unit: t('cfgUnitBlocks'),
              disabled: virtOff,
            }),
            renderNumberRow({
              key: 'initialLiveBlocks',
              label: t('cfgInitialLiveBlocks'),
              desc: t('cfgInitialLiveBlocksDesc'),
              min: 8,
              max: 200,
              step: 4,
              unit: t('cfgUnitBlocks'),
              disabled: virtOff,
            }),
            renderNumberRow({
              key: 'initialReadGroups',
              label: t('cfgInitialReadGroups'),
              desc: t('cfgInitialReadGroupsDesc'),
              min: 4,
              max: 100,
              step: 2,
              unit: t('cfgUnitGroups'),
              disabled: virtOff,
            }),
            renderNumberRow({
              key: 'overscanPx',
              label: t('cfgOverscanPx'),
              desc: t('cfgOverscanPxDesc'),
              min: 200,
              max: 4000,
              step: 100,
              unit: t('cfgUnitPx'),
              disabled: virtOff,
            }),
            renderSwitchRow({
              key: 'keepMounted',
              label: t('cfgKeepMounted'),
              desc: t('cfgKeepMountedDesc'),
              disabled: virtOff,
            }),
          ),
          h(
            'div',
            { className: 'dms-cfg-section' },
            h('div', { className: 'dms-cfg-section-title' }, t('cfgGroupVirtualize')),
            renderSwitchRow({
              key: 'virtualizeEnabled',
              label: t('cfgVirtualizeEnabled'),
              desc: t('cfgVirtualizeEnabledDesc'),
            }),
            renderNumberRow({
              key: 'virtualizeThreshold',
              label: t('cfgVirtualizeThreshold'),
              desc: t('cfgVirtualizeThresholdDesc'),
              min: 16,
              max: 500,
              step: 8,
              unit: t('cfgUnitBlocks'),
              disabled: virtOff,
            }),
            renderSwitchRow({
              key: 'coalesceReadProse',
              label: t('cfgCoalesceReadProse'),
              desc: t('cfgCoalesceReadProseDesc'),
            }),
            renderNumberRow({
              key: 'readGroupMaxBlocks',
              label: t('cfgReadGroupMaxBlocks'),
              desc: t('cfgReadGroupMaxBlocksDesc'),
              min: 2,
              max: 40,
              step: 1,
              unit: t('cfgUnitBlocks'),
              disabled: !vals.coalesceReadProse,
            }),
            renderNumberRow({
              key: 'splitDebounceMs',
              label: t('cfgSplitDebounceMs'),
              desc: t('cfgSplitDebounceMsDesc'),
              min: 100,
              max: 1500,
              step: 50,
              unit: t('cfgUnitMs'),
            }),
          ),
        );
      }

      // ---------------------------------------------------------------------
      // Register into DSH native extension points (all with `locale: LOCALE_NS`!)
      // ---------------------------------------------------------------------
      ctx.effect(() => {
        const boundT = ctx.locale.bind(LOCALE_NS);
        return ctx.documentPreviews.register({
          id: STUDIO_VIEWER_ID,
          extensions: ['md', 'markdown'],
          priority: 'extension',
          title: () => boundT('viewerLabel'),
          loading: 'renderer',
          wrap: false,
        });
      }, 'dsh-markdown-craft: documentPreview metadata');

      ctx.effect(() => {
        return ctx.slots.inject('sidebar.right.tab.document', () =>
          ctx.slots.register(
            {
              name: 'sidebar.right.tab.document',
              key: STUDIO_VIEWER_ID,
              locale: LOCALE_NS,
            },
            MarkdownStudioBody,
          ),
        );
      }, 'dsh-markdown-craft: documentPreview body');

      ctx.effect(() => {
        return ctx.slots.inject('sidebar.right.tab.document.action', () =>
          ctx.slots.register(
            {
              name: 'sidebar.right.tab.document.action',
              key: STUDIO_VIEWER_ID,
              locale: LOCALE_NS,
            },
            StudioToolbarAction,
          ),
        );
      }, 'dsh-markdown-craft: documentPreview toolbar action');

      ctx.effect(() => {
        return ctx.slots.inject('sidebar.right.pane.tab.title', () =>
          ctx.slots.register(
            {
              name: 'sidebar.right.pane.tab.title',
              key: DOC_PREVIEW_TAB_ID,
              priority: -5,
            },
            TabTitleWithPathTooltip,
          ),
        );
      }, 'dsh-markdown-craft: tab title path hover');

      ctx.effect(() => {
        return ctx.slots.inject('conversation.chat.assistant-actions', () =>
          ctx.slots.register(
            {
              name: 'conversation.chat.assistant-actions',
              id: 'markdown-craft-save-note',
              order: 25,
              locale: LOCALE_NS,
            },
            SaveTurnToNoteAction,
          ),
        );
      }, 'dsh-markdown-craft: chat save-to-note action');

      ctx.effect(() => {
        return ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'markdown-craft-overlay',
              order: 80,
              locale: LOCALE_NS,
            },
            StudioOverlayHost,
          ),
        );
      }, 'dsh-markdown-craft: shell overlay');

      ctx.effect(() => {
        return ctx.slots.inject('plugins.bundle.config', () =>
          ctx.slots.register(
            {
              name: 'plugins.bundle.config',
              key: PLUGIN_ID,
              locale: LOCALE_NS,
            },
            StudioSettingsPanel,
          ),
        );
      }, 'dsh-markdown-craft: plugin settings panel');
    }

    return {
      name: PLUGIN_ID,
      inject: ['slots', 'locale', 'documentPreviews', 'sidebarRight'],
      apply,
    };
  },
});
