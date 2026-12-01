<p align="center">
  <img src="./icon.svg" width="72" alt="dsh-markdown-craft 图标">
</p>

<h1 align="center">dsh-markdown-craft</h1>

<p align="center">
  为 <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness (DSH)</a> 打造的零依赖、原生 <strong>类 Notion 阅读 / 实时 / 源码 / 分屏</strong> Markdown 笔记工坊插件。
</p>

<p align="center">
  简体中文 · <a href="./README.en.md">English</a> · <a href="./CHANGELOG.md">更新日志</a>
</p>

---

界面展示

![整体界面预览](./docs/assets/overview.png)

---

## 为什么做 `dsh-markdown-craft`？

DSH 原生右侧栏文档只支持预览，但 `.md` 文件默认仅支持只读分页查看。`dsh-markdown-craft` 在不引入 iframe、不依赖构建打包、不依赖第三方插件的前提下，把右侧栏 `.md` / `.markdown` 视图升级为本地优先（Local-first）的 Markdown 笔记与 AI 协创工作台。

## 核心特性

### 1. 四种原生模式（阅读 · 实时 · 源码 · 分屏）
- **阅读**：纯净无干扰阅读视图，保留划词 **「引用到对话」** 与完整插件内容渲染。
- **实时（Notion / Obsidian 风格）**：
  - 点击任意段落、标题、列表、引用或代码块即可就地编辑（编辑态保持标题字号与引用竖线排版），其余块继续实时渲染；
  - 悬停块左侧浮现 **`+` 新增块** 与 **`⋮⋮` 拖拽重排 / 块菜单**（转换为、上下插入、复制、引用此块、源码编辑、删除）；
  - 空块输入 `/` 呼出支持中文/拼音/英文过滤的 **斜杠命令菜单**；
  - 编辑态划词浮出 **快捷格式条**（`B` / `I` / `S` / `</>` / `$x$` / `🔗` / `引用`）；
  - 直接勾选 `- [ ]` 待办复选框；块编辑完成自动静默保存；支持跨块文档级 `Ctrl/Cmd+Z` 撤销/重做栈。
- **源码**：完整纯文本 Markdown 编辑，保留撤销栈与 `FsVersion` 乐观锁保护。
- **分屏（VSCode 风格内容级双向同步滚动）**：
  - 通过离屏同宽软换行镜像精确测量左栏逻辑行真实像素，与右栏逐块锚点双向插值同步；窄栏（`< 640px`）自动切换为上下分屏。

---

实时编辑：

![实时就地编辑](./docs/assets/live-editing.png)

功能：

![块菜单与块类型转换](./docs/assets/block-menu.png)

---

### 2. 高频块可视化编辑
- **可视化 GFM 表格编辑器**：点击单元格直接编辑（支持 `Tab` / `Shift+Tab` / `Enter` 跳转与自动加行），右/底边缘一键加列加行，列头/行首菜单支持左/中/右对齐、插删与移动，无损往返转义 `\|` 与行内代码 `` `a|b` ``。
- **数学公式块 `$$...$$` 实时对照编辑**：上方实时 KaTeX 渲染，下方编写 LaTeX 源码。
- **YAML Frontmatter 文档属性卡**：像 Notion 顶部属性区一样可视化编辑键值与 `tags` 标签胶囊（复杂嵌套 YAML 自动安全降级为源码编辑）。

### 3. README 安全 HTML 与表格公式渲染
- 通过 `DOMParser` 解析为严格白名单纯 React 节点树，安全渲染 `<p align="center">`、`<h1 align="center">`、本地/远程 `<img>`、相对文件与 `#标题` 锚点 `<a>`、`<details><summary>`、`<table>`、`<kbd>`、`<sub>`/`<sup>` 等常见 README / OCR HTML，并支持白名单 `text-align`（`left` / `center` / `right`）与规范隐藏 HTML 注释（实时模式下以低调可编辑胶囊呈现）。
- HTML 表格单元格与安全 HTML 容器内的文本自动支持行内 KaTeX 公式（`$...$`、`$$...$$`、`\(...\)`、`\[...\]`）与行内 Markdown（粗体、斜体、删除线、行内代码、链接）。
- 本地相对路径图片自动经 DSH 认证文件接口加载；相对链接（如 `README.en.md`、`LICENSE`、`file.md#L38`）点击直接在右侧栏打开并支持行号定位；`#锚点` 平滑滚动到对应标题；彻底剥离 `<script>`、`<iframe>`、`<style>` 及所有 `on*` 事件属性。

---

HTML 渲染：

![README 安全 HTML 渲染效果](./docs/assets/html-rendering.png)

---

### 4. DSH 原生「插件支持」
- 复用了 DSH 原生 `MarkdownBody` 渲染器，并通过原生槽位协议动态桥接你已安装的任意插件：
  - 镜像渲染 `conversation.chat.markdown.fence` 激活的围栏插件（如 `math`、`diff`、`patch` 及任意自定义围栏插件）；
  - 通过通用 ```` ```dsh-tool:<工具名> ```` 围栏桥接任意 `tool.call.toolview` 插件，同时支持内联 JSON 与 `src="./assets/dsh-tools/*.json"` 外部资源引用（避免超长 JSON 淹没 Markdown 正文）。
- 关闭顶栏星芒 **「插件支持」** 按钮时，对应块会在原位展示占位提示卡。

---

插件支持：支持任何增强对话输出的插件（下图来自插件 `deepseek-harness-intelligent-ui`）

<p align="center">
  <img src="./docs/assets/plugin-support.png" width="680" alt="DSH 原生插件支持与交互式 WebGL 卡片渲染">
</p>

---

### 5. 与 AI 对话联动（引用到对话 & 按轮次存为笔记）
- **引用到对话**：
  - 阅读/实时态划词自动浮出 **「引用到对话」**（选中的 KaTeX 公式会自动还原为纯净 `$...$` / `$$...$$` TeX 源码）；
  - 支持从块菜单、编辑态划词条、表格顶条或 `dsh-tool:*` 卡片一键以 DSH 原生原子引用卡片插入输入框，并携带 `@路径 L起-L止` 精准行号定位（点击对话中的行号引用也可在四种模式下精准跳转高亮）。
- **按轮次「存为笔记」**：
  - 点击每条已完成 AI 回复底部的存笔记图标，弹出对话轮选择器——可按轮次、单条 AI 回复、插件工具视图或你自己的提问自由勾选，新建或追加到指定 `.md` 笔记（超长工具数据自动外置为 `./assets/dsh-tools/*.json`）；
  - 同时暴露同源 Agent 工具 `md_craft_export_note`。

---

对话联动：

![划词引用到对话与原子引用卡片](./docs/assets/ai-integration.png)

---

### 6. 长文档虚拟化与可调预渲染设置
- 针对包含数百个段落、密集 KaTeX 公式与多张图片的超长文档（如 PDF/OCR 导出笔记）：
  - 启用基于单个共享 `IntersectionObserver` 的视口懒挂载 + CSS `content-visibility: auto` 隔离、Read 模式连续正文合并、`React.memo` 块行与按需挂载 gutter SVG、内容稳定 key、以及 Split 同步滚动锚点缓存 + `rAF` 节流。
- 在 **设置 → 插件 → 已安装 → Markdown 工坊** 详情页内提供「**渲染与预渲染性能**」设置卡片：
  - 支持一键切换 **省内存极速 / 均衡 / 多预渲染丝滑** 预设，并实时调节滚动前后预渲染块数、首屏预渲染数、提前预加载像素距离、滚过保持渲染（不回收）、懒挂载阈值、阅读合并上限与分屏防抖延迟（修改实时生效并通过 `.volatile()` 配置持久化，无需重启插件）。

## 环境要求

- **DeepSeek Harness**：`>= 0.2.2-rc.3`
- **Node.js**：`>= 22.13.0`

## 安装方式

### 通过 GitHub 安装
在 DeepSeek Harness 中打开 **设置 → 插件 → 添加插件**，输入仓库地址或 Release 预构建包地址即可安装启用：
```text
git+https://github.com/Bao-qing/dsh-markdown-craft.git
```

### 通过本地目录安装
```bash
git clone https://github.com/Bao-qing/dsh-markdown-craft.git dsh-markdown-craft
```
在 DeepSeek Harness 中打开 **设置 → 插件 → 添加插件**，选择克隆下来的 `dsh-markdown-craft` 本地目录。

## 通用 `dsh-tool:<工具名>` 语法

内联 JSON（适合轻量数据）：
````markdown
```dsh-tool:my_tool title="摘要卡片"
{"title": "摘要卡片", "value": 42}
```
````

外部 JSON 资源引用（推荐用于长数据，正文保持清爽）：
````markdown
```dsh-tool:my_tool src="./assets/dsh-tools/my-tool-card.json" title="摘要卡片"
```
````

## 开发与测试

全程零第三方依赖、零编译构建：

```bash
npm run lint:syntax   # 校验 index.js 与 client.js 语法
npm test              # 运行原生 node:test 自动化测试（客户端解析 + 宿主路由与工具）
npm run check         # 语法检查 + 单元测试 + npm pack --dry-run 发包预检
```

## 开源协议

[MIT](./LICENSE)
