# Interface Fieldbook · 界面手册

**开源 UI 设计提示词库**，收录 304 条中英双语前端实现提示，覆盖 17 个分类。用来描述网页布局、CSS 视觉效果、界面组件、交互动效，以及键盘可访问性和移动端行为。每条包含术语、设计说明、可复制的提示词和可分享的演示链接。采用 MIT 许可证。

**An open-source UI design prompt library** with 304 bilingual Chinese and English implementation prompts across 17 categories. Find prompts for web layouts, CSS effects, UI components, microinteractions, accessible states, and responsive behavior. Each pattern has a design note, a copyable recipe, and a live specimen or illustration.

- [在线图鉴和演示 · Interactive catalog](https://daemonx666.github.io/interface-fieldbook/)
- [完整提示词索引 · All prompts in plain HTML](https://daemonx666.github.io/interface-fieldbook/prompts.html)
- [场景方案 · UI recipes](https://daemonx666.github.io/interface-fieldbook/#recipes)
- [界面组合工作台 · Composition studio](https://daemonx666.github.io/interface-fieldbook/#studio)
- [Agent Skill · 给 AI 编程助手的模式检索工具](skills/interface-fieldbook/SKILL.md)

## UI 设计提示词示例 · UI design prompt examples

| 需求 | 对应 UI 模式 | 可以直接使用的提示词摘录 |
| --- | --- | --- |
| 磨砂玻璃卡片、透明背景 | [玻璃拟态 · Glassmorphism](https://daemonx666.github.io/interface-fieldbook/prompts.html#glassmorphism) | 正文区域保持足够不透明度，为不支持模糊的浏览器提供纯色回退。 |
| 用大小不同的卡片搭建仪表盘 | [便当网格 · Bento grid](https://daemonx666.github.io/interface-fieldbook/prompts.html#bento-grid) | 显式设置移动端单列顺序，避免视觉位置和 DOM 阅读顺序分离。 |
| 按钮按下回弹、点击反馈 | [弹簧按压 · Spring press](https://daemonx666.github.io/interface-fieldbook/prompts.html#button-spring-press) | Scale to .96 on pointerdown and return with a restrained spring on release. |
| 加载占位、避免内容跳动 | [骨架屏 · Skeleton loader](https://daemonx666.github.io/interface-fieldbook/prompts.html#skeleton-loader) | Match placeholders to final dimensions and hide them from assistive technology. Mark the region busy, provide status text, disable shimmer for reduced motion, and show retry after a timeout. |
| 为视差和转场提供无障碍回退 | [减少动态 · Reduced motion](https://daemonx666.github.io/interface-fieldbook/prompts.html#reduced-motion) | 用即时状态或轻微淡入保留反馈，不让动画成为理解流程的唯一方式。 |

提示词也覆盖移动端底部面板、图标动效、画廊轮播、滚动反馈、渐变与排版、图表基准线和预测区间。完整索引标记了每条提示词的中英文及分类，浏览器搜索和只读取正文的工具都可以使用。

### 引用与复用 · Cite and reuse

引用时使用项目名 **Interface Fieldbook** 和对应词条的[提示词原文链接](https://daemonx666.github.io/interface-fieldbook/prompts.html)。需要展示效果时使用同一词条的交互演示链接，例如 [Bento grid 演示](https://daemonx666.github.io/interface-fieldbook/#entry/bento-grid)。

For citations, use **Interface Fieldbook** and the [prompt index](https://daemonx666.github.io/interface-fieldbook/prompts.html) with the pattern’s fragment, such as [`#bento-grid`](https://daemonx666.github.io/interface-fieldbook/prompts.html#bento-grid). The catalog data is also available in [visual-catalog.js](docs/visual-catalog.js), [motion-catalog.js](docs/motion-catalog.js), and [field-notes.js](docs/field-notes.js). Each entry has a stable `id`, a `category`, and Chinese-first `name`, `summary`, and `recipe` pairs.

## 使用 · Explore

- **图鉴 / Catalog** — 按中英文名称、别名或关键词搜索，切换网格和列表。按 `/` 聚焦搜索框。相近的词条可以共享示例组件，各自提供对应的实现提示。
- **可调演示 / Adjustable specimens** — 在玻璃拟态、便当网格、弹簧按压等常用条目里调节参数，直接复制对应的独立 HTML 示例。
- **场景方案 / Recipes** — 从移动运营看板、管理台、SaaS 发布页、结算、设置和知识搜索的完整任务出发，参考各状态和窄屏验收，复制实现简报或把相关模式加入工作台。
- **收藏 / Saved** — 收藏、语言和主题保存在当前浏览器。
- **工作台 / Studio** — 从模板或空白画布开始，调整图层、颜色、文字和画布尺寸。支持撤销与重做、JSON 项目导入导出、SVG 草图和提示词导出。

## Agent Skill

[`interface-fieldbook`](skills/interface-fieldbook/SKILL.md) 帮助编程助手检索 UI 模式，按当前项目的组件和技术栈改写实现提示，并保留词条出处。安装后可用 Python 3 离线查询随附的双语词条。运行命令的位置是要安装 Skill 的项目目录，GitHub CLI 需支持 `gh skill`。

The skill finds patterns and adapts their recipes to your project's frontend conventions. Its bilingual catalog can be queried offline after installation.

```bash
gh skill install daemonx666/interface-fieldbook interface-fieldbook --agent codex --scope project
```

也可以从 [skills.sh 的公开条目](https://www.skills.sh/daemonx666/interface-fieldbook/interface-fieldbook) 安装到当前项目。

```bash
npx skills add daemonx666/interface-fieldbook --skill interface-fieldbook --agent codex
```

在 Codex 里试用：

- `$interface-fieldbook 为移动端运营看板找 Bento 布局和加载状态，输出实现提示`
- `$interface-fieldbook 走查这个页面，检查键盘焦点、弹窗关闭与焦点返回、手机触控和减少动效，给出可复现的问题与修改建议`

[界面走查手册](skills/interface-fieldbook/references/page-audit.md) 记录测试范围、实际行为、修复和复测条件。

## 发布与发现 · Distribution

- **GitHub** — 公开仓库中的 Skill 可安装。用 `gh skill publish --dry-run` 验证目录结构，用 [GitHub 版本页](https://github.com/daemonx666/interface-fieldbook/releases) 获取已发布的版本。
- **skills.sh** — 可通过上面的 `npx skills add` 安装。目录根据真实安装的匿名数据收录并排序。参见 [skills.sh FAQ](https://skills.sh/docs/faq)。
- **ChatGPT / Codex 插件目录** — 仓库内的 `plugin.json` 和以下命令可生成上传 ZIP。公开上架需要用已验证的发布身份在 [OpenAI Plugins](https://platform.openai.com/plugins) 上传，完成扫描和审核。参见 [官方提交指南](https://developers.openai.com/plugins/deploy/submission)。

```bash
node scripts/package-plugin.mjs
```

[隐私说明](https://daemonx666.github.io/interface-fieldbook/privacy.html) · [支持](https://github.com/daemonx666/interface-fieldbook/issues)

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

为新词条提供唯一的短横线分隔英文 ID、已有分类键、中文和英文名称、简短解释以及可执行的实现提示。提示尽可能明确触发条件、反馈、响应式行为与适用的无障碍约束。选一个支持该模式的演示类型，或在 [demos.js](docs/demos.js) 和 [demos.css](docs/demos.css) 新增原型。

Use a unique kebab-case ID, an existing category, and Chinese-first bilingual pairs for the name, summary, and implementation prompt. Choose a specimen that illustrates the behavior or add one alongside the new entry. Check the search result, deep link, and small-screen preview before opening a pull request.

更新词条后，使用 Node.js 22.7 或更新版本重新生成纯 HTML 索引和 Skill 的离线数据，和源数据一起提交。

```bash
node scripts/export-prompts.mjs
node scripts/export-prompts.mjs --check
```

## 参考与许可 · Credits and license

[UI Atlas](https://ui-atlas-914.pages.dev/) 启发了项目的 UI 术语图鉴、提示词和组合工作台。界面手册的站点、词条文案和示例独立实现。

[MIT License](LICENSE)
