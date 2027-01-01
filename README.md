# Interface Fieldbook · 界面手册

中英文 UI 模式图鉴和界面组合工作台。查找设计术语，运行交互示例，将实现提示词复制到你的项目，或搭建并导出一份界面草图。

An open, bilingual guide to UI patterns. Explore interaction specimens, copy implementation prompts, and assemble a layout in the studio.

[打开界面手册 · Open the fieldbook](https://daemonx666.github.io/interface-fieldbook/)

## 使用 · Explore

- **图鉴 / Catalog** — 304 条双语词条，覆盖 17 个分类。按名称、别名或关键词搜索，切换网格和列表，或直接分享词条链接。按 `/` 聚焦搜索框。
- **演示 / Specimens** — 静态图示和可操作的示例组件，用来观察一个模式的主要行为。详情页的实现提示补充了使用场景和边界条件。
- **收藏 / Saved** — 收藏、语言和主题保存在当前浏览器。
- **工作台 / Studio** — 从模板或空白画布开始，调整图层、颜色、文字和画布尺寸。支持撤销与重做、JSON 项目导入导出、SVG 草图和提示词导出。

## 在本地运行 · Run locally

需要 Python 3 或任意静态文件服务器。项目不需要安装前端依赖。GitHub Pages 从 `main` 分支的 `/docs` 目录发布。

Requires Python 3 or any static file server. GitHub Pages serves `/docs` from `main`.

```bash
git clone https://github.com/daemonx666/interface-fieldbook.git
cd interface-fieldbook
python3 -m http.server 8000 --directory docs
```

打开 <http://localhost:8000/>。

## 贡献词条 · Contribute a pattern

基础、组件、无障碍、图表和移动端条目在 [visual-catalog.js](docs/visual-catalog.js)；动效条目在 [motion-catalog.js](docs/motion-catalog.js)；扩展模式在 [field-notes.js](docs/field-notes.js)。

为新词条提供唯一的短横线分隔英文 ID、已有分类键、中文和英文名称、简短解释以及可执行的实现提示。提示尽可能明确触发条件、反馈、响应式行为与适用的无障碍约束。选一个支持该模式的演示类型，或在 [demos.js](docs/demos.js) 和 [demos.css](docs/demos.css) 新增原型。提交前请检查搜索、词条深链接和窄屏预览。

Use a unique kebab-case ID, an existing category, and Chinese-first bilingual pairs for the name, summary, and implementation prompt. Choose a specimen that illustrates the behavior or add one alongside the new entry. Check the search result, deep link, and small-screen preview before opening a pull request.

## 参考与许可 · Credits and license

[UI Atlas](https://ui-atlas-914.pages.dev/) 启发了项目的 UI 术语图鉴、提示词和组合工作台。界面手册的站点、词条文案和示例独立实现。

[MIT License](LICENSE)
