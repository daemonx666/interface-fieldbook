# Interface Fieldbook · 界面手册

**界面手册（Interface Fieldbook）是开源中英双语 UI 设计提示词库。** 当你看见一个效果却说不出名字，或需要把「让加载状态更清楚」变成具体需求时，可以在这里查找模式、试用演示，并复制包含交互状态、响应式或无障碍要求的实现提示。

图鉴目前有 **304 条词条、17 个分类、19 个可调演示和 6 套场景方案**。设计师可以用它快速比较不同模式，开发者可以借助示例验证实现细节，也可以让 AI 编程助手检索词条并走查现有页面。

**Interface Fieldbook is an open-source UI design prompt library** with 304 Chinese and English prompts across 17 categories, nineteen adjustable demos, and six scenario recipes. Identify a UI pattern, try its behavior, and adapt the implementation guidance to your own project. The optional Agent Skill also supports evidence-based UI reviews.

- [在线图鉴和演示 · Interactive catalog](https://daemonx666.github.io/interface-fieldbook/)
- [完整提示词索引 · All prompts in plain HTML](https://daemonx666.github.io/interface-fieldbook/prompts.html)
- [场景方案 · UI recipes](https://daemonx666.github.io/interface-fieldbook/#recipes)
- [界面组合工作台 · Composition studio](https://daemonx666.github.io/interface-fieldbook/#studio)
- [Agent Skill · 给 AI 编程助手的模式检索工具](skills/interface-fieldbook/SKILL.md)

## 使用 · Explore

| 你要完成的事 | 从这里开始 |
| --- | --- |
| 找到效果名称和实现提示 | 在图鉴用中英文名称、平时的叫法或一句描述搜索，例如「加载时的灰色占位」。按 `/` 聚焦搜索框。需要引用时，完整索引提供无需运行 JavaScript 的提示词原文和词条链接。 |
| 试试参数变化会带来什么效果 | 打开支持参数调整的演示。可以改变玻璃卡片的模糊度、便当网格的间距或按钮的回弹时长，再复制与预览一致的独立 HTML。 |
| 把多个模式组合成一条完整流程 | 在场景方案里选移动运营看板、管理后台、SaaS 落地页、电商结算、账户设置或知识搜索。每个方案含任务流程、加载、空状态、失败恢复与验收条件，可复制完整简报。 |
| 搭建并保存界面草图 | 将参考模式加入工作台，调整图层、颜色、文字和画布尺寸。支持撤销、重做、JSON 导入导出，以及 SVG 草图和提示词导出。 |
| 让 AI 给出实现建议或走查结果 | 安装 Agent Skill 后，让助手检索相关词条、按现有技术栈调整实现建议，或记录键盘、触控和减少动效的实际表现。 |

收藏、语言、主题和工作台草稿保存在当前浏览器。相近词条会共享部分示例组件，每条仍有独立的实现提示。

## UI 设计提示词示例 · UI design prompt examples

| 需求 | 对应 UI 模式 | 可以直接使用的提示词摘录 |
| --- | --- | --- |
| 磨砂玻璃卡片、透明背景 | [玻璃拟态 · Glassmorphism](https://daemonx666.github.io/interface-fieldbook/prompts.html#glassmorphism) | 正文区域保持足够不透明度，为不支持模糊的浏览器提供纯色回退。 |
| 用大小不同的卡片搭建仪表盘 | [便当网格 · Bento grid](https://daemonx666.github.io/interface-fieldbook/prompts.html#bento-grid) | 显式设置移动端单列顺序，避免视觉位置和 DOM 阅读顺序分离。 |
| 按钮按下回弹、点击反馈 | [弹簧按压 · Spring press](https://daemonx666.github.io/interface-fieldbook/prompts.html#button-spring-press) | Scale to .96 on pointerdown and return with a restrained spring on release. |
| 加载占位、避免内容跳动 | [骨架屏 · Skeleton loader](https://daemonx666.github.io/interface-fieldbook/prompts.html#skeleton-loader) | Match placeholders to final dimensions and hide them from assistive technology. Mark the region busy, provide status text, disable shimmer for reduced motion, and show retry after a timeout. |
| 为视差和转场提供无障碍回退 | [减少动态 · Reduced motion](https://daemonx666.github.io/interface-fieldbook/prompts.html#reduced-motion) | 用即时状态或轻微淡入保留反馈，不让动画成为理解流程的唯一方式。 |

提示词也覆盖移动端底部面板、图标动效、画廊轮播、滚动反馈、渐变与排版、图表基准线和预测区间。完整索引标记了每条提示词的中英文及分类，浏览器搜索和只读取正文的工具都可以使用。

### 实战示例 · Mobile dashboard walkthrough

> 需求：在手机上查看今日指标，数据加载时保持布局稳定，部分数据失败时可以单独重试。

1. 打开 [随身运营看板](https://daemonx666.github.io/interface-fieldbook/#recipes/mobile-dashboard)，对比就绪、加载、空状态和失败四种状态，再复制简报。
2. 打开 [骨架屏演示](https://daemonx666.github.io/interface-fieldbook/#entry/skeleton-loader)，调节加载时长和占位参数，复制独立 HTML。把示例中的加载反馈与自己的数据请求和重试逻辑对应起来。
3. 将场景的参考模式加入工作台，先确认窄屏上指标、趋势和待处理事项的阅读顺序。实现后，用 Agent Skill 检查键盘焦点、触碰区域和减少动效。

Start from the mobile dashboard brief, tune the skeleton loading demo, and check the resulting page against the scenario's acceptance criteria.

### 引用与复用 · Cite and reuse

引用时使用项目名 **Interface Fieldbook** 和对应词条的[提示词原文链接](https://daemonx666.github.io/interface-fieldbook/prompts.html)。需要展示效果时使用同一词条的交互演示链接，例如 [Bento grid 演示](https://daemonx666.github.io/interface-fieldbook/#entry/bento-grid)。

For citations, use **Interface Fieldbook** and the [prompt index](https://daemonx666.github.io/interface-fieldbook/prompts.html) with the pattern’s fragment, such as [`#bento-grid`](https://daemonx666.github.io/interface-fieldbook/prompts.html#bento-grid). The catalog data is also available in [visual-catalog.js](docs/visual-catalog.js), [motion-catalog.js](docs/motion-catalog.js), and [field-notes.js](docs/field-notes.js). Each entry has a stable `id`, a `category`, and Chinese-first `name`, `summary`, and `recipe` pairs.

## Agent Skill

[`interface-fieldbook`](skills/interface-fieldbook/SKILL.md) 帮助编程助手检索 UI 模式，按当前项目的组件和技术栈改写实现提示，并保留词条出处。安装后可用 Python 3 离线查询随附的双语词条。运行命令的位置是要安装 Skill 的项目目录，GitHub CLI 需支持 `gh skill`。

The skill finds patterns and adapts their recipes to your project's frontend conventions. Its bilingual catalog can be queried offline after installation.

```bash
gh skill install daemonx666/interface-fieldbook interface-fieldbook --agent codex --scope project
```

也可以用 skills CLI 安装到当前项目。下方的免费目录均提供 Skill 预览和安装入口。

```bash
npx skills add daemonx666/interface-fieldbook --skill interface-fieldbook --agent codex
```

在 Codex 里试用：

- `$interface-fieldbook 为移动端运营看板找 Bento 布局和加载状态，输出实现提示`
- `$interface-fieldbook 走查这个页面，检查键盘焦点、弹窗关闭与焦点返回、手机触控和减少动效，给出可复现的问题与修改建议`

[界面走查手册](skills/interface-fieldbook/references/page-audit.md) 记录测试范围、实际行为、修复和复测条件。

## 免费目录与版本 · Distribution

以下目录均已收录 Interface Fieldbook，并指向同一个公开 GitHub 仓库。

- [skills.sh](https://www.skills.sh/daemonx666/interface-fieldbook/interface-fieldbook) · 浏览 Skill 说明和安装命令。
- [Agent-Skills.md](https://agent-skills.md/skills/daemonx666/interface-fieldbook/interface-fieldbook) · 查看原始说明、仓库来源、MIT 许可证和安装方式。
- [agentskill.sh](https://agentskill.sh/@daemonx666/interface-fieldbook) · 展开 Skill 的参考文件和检索脚本，查看完整使用说明。

[GitHub Releases](https://github.com/daemonx666/interface-fieldbook/releases) 提供固定版本和插件 ZIP。需要重新打包时，可以从仓库根目录执行：

```bash
node scripts/package-plugin.mjs
```

[隐私说明](https://daemonx666.github.io/interface-fieldbook/privacy.html) · [问题反馈](https://github.com/daemonx666/interface-fieldbook/issues)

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

为新词条提供唯一的短横线分隔英文 ID、已有分类键、中文和英文名称、简短解释以及可执行的实现提示。提示尽可能明确触发条件、反馈、响应式行为与适用的无障碍约束。选一个支持该模式的演示类型，或在 [demos.js](docs/demos.js) 和 [demos.css](docs/demos.css) 新增原型，图表画在 [chart-specimens.js](docs/chart-specimens.js)。

在 [aliases.js](docs/aliases.js) 写上大家平时怎么叫它，中英文都要有，名称里已有的词不必重复。网站和 Skill 共用这份别名。

Use a unique kebab-case ID, an existing category, and Chinese-first bilingual pairs for the name, summary, and implementation prompt. Choose a specimen that illustrates the behavior or add one alongside the new entry. List what people call the pattern in both languages in [aliases.js](docs/aliases.js), which the site and the Skill share. Check the search result, deep link, and small-screen preview before opening a pull request.

更新词条或别名后，使用 Node.js 22.7 或更新版本重新生成纯 HTML 索引和 Skill 的离线数据，和源数据一起提交。最后一条命令用 [search-cases.json](scripts/search-cases.json) 里的日常说法测试检索，并确认网站和 Skill 的结果一致，需要 Python 3。

```bash
node scripts/export-prompts.mjs
node scripts/export-prompts.mjs --check
node scripts/check-search.mjs
```

## 参考与许可 · Credits and license

[UI Atlas](https://ui-atlas-914.pages.dev/) 启发了项目的 UI 术语图鉴、提示词和组合工作台。界面手册的站点、词条文案和示例独立实现。

[MIT License](LICENSE)
