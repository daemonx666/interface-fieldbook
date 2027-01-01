// Original end-to-end scenarios. Bilingual text is ordered [Chinese, English].
const scenarios = [
  {
    id: 'mobile-dashboard', kind: ['移动应用', 'MOBILE APP'],
    name: ['随身运营看板', 'Operations, on the move'],
    summary: ['从一眼掌握今天，到处理一条异常。', 'From a daily pulse check to resolving one exception.'],
    goal: ['为外勤运营人员构建移动优先的运营看板：先判断是否需要干预，再进入异常明细并记录处理结果。', 'Build a mobile-first dashboard for field operators: assess whether intervention is needed, open an exception, and record its resolution.'],
    flow: [
      [['掌握现状', 'Read the situation'], ['打开今日视图，看到指标单位、统计时区和最后更新时间；切换日期后保留旧数据直到新数据就绪。', 'Open today’s view with metric units, reporting timezone, and last update. Retain the previous data while a new date loads.']],
      [['定位异常', 'Investigate an exception'], ['点开异常清单中的一项；详情保留时间范围，展示影响、负责人和最近变更，返回后恢复原列表位置。', 'Open an exception with its time range intact. Show impact, owner, and recent changes; restore list position on return.']],
      [['完成跟进', 'Close the loop'], ['在底部操作区分派负责人或提交处理记录；提交中防重复，成功后更新该项与看板摘要。', 'Assign an owner or submit a resolution from the bottom action area. Prevent duplicate submission and update the item and dashboard summary on success.']],
    ],
    layout: ['首屏按「时间范围 → 三个关键指标 → 趋势摘要 → 待处理」排序；每块数据独立加载与重试。图表同时给出文字结论和精确数值表。', 'Order the first view as time range → three key metrics → trend summary → action queue. Load and retry regions independently. Pair charts with a written finding and exact-value table.'],
    responsive: ['390px 使用单列和底部主操作，保留安全区；768px 起指标并排，1120px 起趋势与异常清单双列。键盘展开后操作区回到文档流。', 'Use one column and a safe-area-aware bottom action at 390px. Place metrics side by side from 768px and the trend and queue in two columns from 1120px. Return bottom actions to flow when the keyboard opens.'],
    keyboard: ['日期范围有显式标签；Tab 顺序跟随阅读顺序，异常使用真实链接。详情关闭后恢复焦点，图表无需悬停也能读数。', 'Label the date range. Keep Tab order aligned with reading order and use real links for exceptions. Restore focus after closing details and expose chart values without hover.'],
    motion: ['指标直接更新数值，避免数字翻滚；减少动态时取消骨架闪动和面板位移，保留文字同步状态。', 'Update metric values without rolling digits. Remove skeleton shimmer and panel movement for reduced motion while retaining written sync status.'],
    states: [
      [['今日概况已更新', 'Today’s snapshot is ready'], ['显示统计时间和单位；异常按影响排序，已处理项保留在活动记录中。', 'Show reporting time and units. Sort exceptions by impact and retain resolved items in the activity record.']],
      [['正在获取今日概况', 'Fetching today’s snapshot'], ['保持卡片尺寸与日期控件；每块显示加载文字。刷新时保留旧值并标注「更新中」。', 'Keep card dimensions and date controls stable. Label each busy region. Retain old values during refresh and mark them as updating.']],
      [['这个时间段没有记录', 'No records for this period'], ['明确这是所选时间范围无数据，而不是零异常；提供「查看最近 7 天」，保留当前筛选。', 'Explain that this period has no data, rather than implying zero exceptions. Offer “View the last 7 days” and retain filters.']],
      [['部分指标未能更新', 'Some metrics could not refresh'], ['保留已成功的数据和最后成功时间；仅重试失败区域，提供可复制的请求编号。', 'Retain successful regions and their last successful update time. Retry only failed regions and offer a copyable request ID.']],
    ],
    patterns: [['dashboard-layout', ['信息排序', 'Information order']], ['bottom-navigation', ['稳定导航', 'Stable navigation']], ['single-hand-action-zone', ['底部操作', 'Reachable actions']], ['chart-text-alternative', ['数据替代', 'Data alternative']], ['skeleton-loader', ['加载占位', 'Loading structure']], ['live-status', ['异步反馈', 'Async feedback']]],
    acceptance: ['慢网切换日期不会显示错期数据；一块指标失败不阻塞其他区；返回列表保留位置；重复提交只创建一次处理记录。', 'A slow date change never shows data for the wrong period; one failed metric does not block other regions; list position survives return; duplicate submission creates one resolution.'],
  },
  {
    id: 'management-console', kind: ['管理后台', 'MANAGEMENT CONSOLE'],
    name: ['可追溯的管理操作', 'A console with a clear trail'],
    summary: ['筛选、核对、批量处理，每一步有交代。', 'Filter, verify, and apply a bulk action with a clear outcome.'],
    goal: ['为管理员构建任务管理台，在大量任务中定位目标、查看详情并安全执行批量操作，始终能追溯每项结果。', 'Build an administrative task console to locate records, inspect details, and perform bulk actions with a traceable outcome for every item.'],
    flow: [
      [['收窄范围', 'Narrow the scope'], ['用状态、负责人和关键词筛选表格，将筛选与页码写入 URL；清楚显示当前结果数。', 'Filter by status, owner, and keyword. Store filters and page in the URL and show the current result count.']],
      [['核对目标', 'Verify the targets'], ['打开详情侧栏，核对变更历史；返回列表后保留筛选。选择框区分本页选择与全部结果，默认只选本页。', 'Open details and inspect change history, then return with filters intact. Distinguish page selection from all results; default to the current page.']],
      [['执行并核验', 'Apply and verify'], ['确认框列出目标数量与操作影响；执行后显示逐项成功或失败，仅对失败项提供重试，活动记录可检索。', 'Confirm the count and impact before execution. Show success or failure per item, retry failures only, and keep a searchable activity record.']],
    ],
    layout: ['使用常驻导航、页面标题、筛选栏、表格和分页；批量操作紧邻选择计数。详情侧栏显示明确标题与关闭入口。', 'Use persistent navigation, a page heading, filters, a table, and pagination. Place bulk actions beside the selection count. Give the details panel a clear heading and close control.'],
    responsive: ['1120px 使用侧栏与表格，768px 收起低频列；390px 改为摘要列表和独立详情页。必要二维表格只在自身容器横滚，行操作始终可见。', 'Use a sidebar and table at 1120px, hiding infrequent columns from 768px. At 390px show summary rows and a dedicated detail page. Contain any essential table scrolling and keep row actions reachable.'],
    keyboard: ['原生复选框有包含任务名的标签；批量确认使用可关闭对话框，Escape 返回触发点。提交失败聚焦结果摘要，错误通过文字表达。', 'Give native checkboxes labels containing task names. Use a dismissible confirmation dialog and restore trigger focus after Escape. Focus the result summary on failure and describe errors in text.'],
    motion: ['排序和筛选不播放大幅重排动画；减少动态时详情立即切换，焦点与加载状态照常更新。', 'Avoid large reorder animations for sorting and filtering. Under reduced motion, switch details instantly while preserving focus and loading feedback.'],
    states: [
      [['目标与范围清晰可见', 'Targets and scope are visible'], ['显示结果总数、当前页与已选数量，权限不足的操作说明具体原因。', 'Show total results, current page, and selection count. Explain why an action is unavailable for the user’s permissions.']],
      [['正在读取任务', 'Loading tasks'], ['筛选保持可用，表格标记忙碌；取消过期查询，响应只更新对应的筛选状态。', 'Keep filters available and mark the table busy. Cancel obsolete queries and apply responses only to their matching filter state.']],
      [['没有符合条件的任务', 'No tasks match these filters'], ['保留筛选条件，提供「清除筛选」；首次使用单独展示创建入口。', 'Retain the filters and offer “Clear filters.” For first use, show a separate creation action.']],
      [['部分任务处理失败', 'Some tasks could not be updated'], ['列出失败任务与原因，成功项不回滚显示；仅重试失败项，保留操作编号与审计记录。', 'List failed tasks and reasons without visually rolling back successful items. Retry failures only and retain the operation ID and audit record.']],
    ],
    patterns: [['persistent-sidebar', ['应用骨架', 'Application shell']], ['data-table', ['任务清单', 'Task records']], ['master-detail', ['详情上下文', 'Detail context']], ['interaction-bulk-selection', ['范围选择', 'Selection scope']], ['modal-dialog', ['操作确认', 'Action confirmation']], ['empty-state', ['无结果恢复', 'Empty recovery']]],
    acceptance: ['筛选后旧响应不会覆盖新结果；跨页选择范围有说明；部分失败后重试不重复执行成功项；返回和刷新可还原筛选。', 'An old response cannot overwrite newly filtered results; cross-page selection scope is explicit; retries do not repeat successes; back navigation and refresh restore filters.'],
  },
  {
    id: 'saas-landing', kind: ['公开网站', 'PUBLIC / SAAS'],
    name: ['从了解产品到开始试用', 'From first look to first trial'],
    summary: ['让价值、证据和下一步形成一条阅读路径。', 'Connect value, evidence, and a useful next step.'],
    goal: ['为团队协作 SaaS 构建公开发布页，让首次访问者理解解决的问题、比较方案并完成试用登记，不使用虚构客户或未经验证的成效。', 'Build a public launch page for a team collaboration SaaS. Help first-time visitors understand the problem, compare plans, and register for a trial without fabricated customers or unverified results.'],
    flow: [
      [['理解价值', 'Understand the value'], ['首屏用一句话说明服务对象和核心收益，提供「开始试用」与可访问的产品演示入口。', 'State the audience and core benefit in one sentence. Offer “Start a trial” and an accessible product demonstration.']],
      [['判断是否适合', 'Check the fit'], ['通过三个能力区块、真实产品界面和明确计费口径比较方案；常见问题补充数据处理与取消方式。', 'Compare plans through three capabilities, actual product screens, and explicit billing terms. Explain data handling and cancellation in the FAQ.']],
      [['完成登记', 'Register for a trial'], ['试用表单只收集必要信息，展示字段错误与成功下一步；服务端确认后再显示登记完成。', 'Collect only necessary details in the trial form. Provide field errors and next steps, and show completion only after server confirmation.']],
    ],
    layout: ['以编辑式标题开场，接三块能力、产品演示、价格、常见问题和登记区。每段只突出一个主动作，价格同时标出币种、周期与限制。', 'Start with an editorial headline, followed by three capabilities, a product demo, pricing, FAQs, and registration. Emphasize one main action per section. State currency, billing period, and limits together.'],
    responsive: ['390px 标题自然换行、方案纵向排列，演示图保留完整关键信息；768px 起能力并列，1120px 首屏双列。页内锚点不被吸附导航遮住。', 'At 390px wrap the headline naturally, stack plans, and retain essential demo details. Place capabilities side by side from 768px and use a two-column hero at 1120px. Keep anchors clear of sticky navigation.'],
    keyboard: ['导航与 CTA 使用真实链接；FAQ 使用原生 details；表单标签持久可见。错误汇总链接到字段，成功信息可被辅助技术感知。', 'Use real links for navigation and CTAs and native details for FAQs. Keep form labels visible. Link the error summary to fields and announce completion accessibly.'],
    motion: ['内容默认可见，滚动动画仅作增强；减少动态时取消视差、文字逐字出现与自动播放，演示保留静态替代。', 'Content is visible by default and scroll effects are enhancements. Remove parallax, word-by-word reveals, and autoplay under reduced motion; retain a static demo alternative.'],
    states: [
      [['试用入口已经就绪', 'Ready to begin a trial'], ['展示真实方案信息与登记条件；主按钮准确说明提交后会发生什么。', 'Show actual plan information and registration terms. The main button explains what submission will do.']],
      [['正在提交登记', 'Submitting your registration'], ['保留输入并显示「正在提交」；仅防止再次提交，导航与帮助仍可用。', 'Retain inputs and show “Submitting.” Prevent a second submission while keeping navigation and help available.']],
      [['演示暂未提供', 'A demo is not available yet'], ['用产品工作流程图和文字替代，提供预约演示；不显示失效播放器或伪造评价。', 'Provide a product workflow diagram and written explanation with a demo booking action, rather than a broken player or invented testimonials.']],
      [['登记未能完成', 'Registration did not complete'], ['保留全部字段；区分输入错误、限流和服务暂不可用，给出具体修正或重试方式。', 'Retain all fields. Distinguish invalid input, rate limits, and temporary unavailability, with specific correction or retry guidance.']],
    ],
    patterns: [['editorial-design', ['阅读节奏', 'Reading rhythm']], ['split-screen', ['价值与演示', 'Value and demo']], ['bento-grid', ['能力分组', 'Capability grouping']], ['button-hierarchy', ['行动层级', 'Action hierarchy']], ['single-column-form', ['试用登记', 'Trial registration']], ['error-summary', ['提交恢复', 'Submission recovery']]],
    acceptance: ['关闭 JavaScript 后价值说明仍可读；所有价格标明周期；键盘可完成登记；请求失败保留输入；不加载媒体也能理解产品。', 'The value proposition remains readable without JavaScript; every price names its period; registration works by keyboard; failed requests retain input; the product is understandable without media.'],
  },
  {
    id: 'commerce-checkout', kind: ['电商交易', 'COMMERCE'],
    name: ['一笔清楚、可恢复的订单', 'A clear, recoverable checkout'],
    summary: ['从核对购物袋，到确认唯一一笔订单。', 'Review the bag and place exactly one order.'],
    goal: ['构建实物商品结算流程，让顾客在确认地址、配送和总价后下单，并在库存变化或支付中断时恢复进度。', 'Build a physical-goods checkout where shoppers confirm address, delivery, and total price, then recover progress after stock changes or interrupted payment.'],
    flow: [
      [['核对购物袋', 'Review the bag'], ['展示规格、数量、库存与商品小计；改数量后更新合计，移除商品支持撤销。', 'Show variants, quantities, stock, and line subtotals. Update totals after quantity changes and offer undo for item removal.']],
      [['确认配送与费用', 'Confirm delivery and cost'], ['按地址、配送、支付分组输入；在提交前列明税费、运费、预计送达和最终币种总价，返回修改保留信息。', 'Group address, delivery, and payment fields. State taxes, shipping, estimated arrival, and final currency total before submission; retain details when editing earlier steps.']],
      [['提交并确认', 'Place and confirm'], ['使用幂等提交创建唯一订单；支付处理中展示查询入口，只有服务端确认后才展示订单号与后续步骤。', 'Use idempotent submission to create one order. Offer a status check while payment is pending, and display an order number and next steps only after server confirmation.']],
    ],
    layout: ['宽屏使用输入区与订单摘要双列；商品、费用明细和主按钮语义清晰。步骤指示可返回已完成步骤，支付信息使用经过集成验证的支付服务组件。', 'Use a form and order-summary column on wide screens with clear line items, cost breakdown, and main action. Allow return to completed steps and use an integration-verified payment service component.'],
    responsive: ['390px 使用单列表单，提交按钮前重复最终总价；摘要折叠仍显示商品数和总额。软键盘出现时不固定遮挡字段，安全区保留足够间距。', 'Use a single-column form at 390px and repeat the final total beside submission. A collapsed summary still shows item count and total. Keep fixed controls clear of the keyboard and allow for safe areas.'],
    keyboard: ['字段有 label、autocomplete 和合适 inputmode；校验失败聚焦可链接的错误汇总，输入不被清空；支付弹层关闭后恢复焦点。', 'Provide labels, autocomplete, and appropriate inputmode. Focus a linked error summary after failed validation without clearing values. Restore focus after payment overlays close.'],
    motion: ['总价更新使用文字状态，不以购物车飞入动画作唯一确认；减少动态时即时展开步骤并取消成功粒子。', 'Confirm price changes in text rather than relying on flying-cart effects. Under reduced motion, expand steps instantly and omit success particles.'],
    states: [
      [['准备确认订单', 'Ready to place the order'], ['总价已包含税费和运费；按钮写明「确认并支付」与金额，库存校验有最新结果。', 'The total includes taxes and shipping. Label the action “Confirm and pay” with the amount and show the latest stock check.']],
      [['正在确认支付结果', 'Confirming payment status'], ['显示处理中并防重复扣款；中断后根据同一订单编号恢复查询，不盲目再次创建订单。', 'Show pending status and prevent duplicate charging. Resume checks with the same order ID after interruption instead of creating another order.']],
      [['购物袋是空的', 'Your bag is empty'], ['显示清楚的空袋状态，提供返回商品列表；恢复有效购物袋后继续原流程。', 'Explain that the bag is empty and offer the product list. Resume the flow when a valid bag is restored.']],
      [['库存或支付需要处理', 'Stock or payment needs attention'], ['指出受影响商品或支付原因，保留地址和未失效商品；价格变化必须重新确认，未知支付结果先查询。', 'Identify affected items or payment issues. Retain the address and valid items, reconfirm price changes, and check uncertain payment outcomes first.']],
    ],
    patterns: [['stepper', ['流程进度', 'Progress']], ['single-column-form', ['表单路径', 'Form flow']], ['sticky-context', ['订单摘要', 'Order context']], ['error-summary', ['错误定位', 'Error location']], ['keyboard-aware-form', ['软键盘适配', 'Keyboard adaptation']], ['button-loading-morph', ['提交反馈', 'Submission feedback']]],
    acceptance: ['双击支付只生成一笔订单；支付超时不会误报失败或成功；更改配送方式重新计算并确认总价；返回上一步保留表单。', 'Double activation creates one order; a payment timeout never falsely reports success or failure; delivery changes recalculate and reconfirm the total; returning to a previous step retains fields.'],
  },
  {
    id: 'account-settings', kind: ['账户与设置', 'ACCOUNT / SETTINGS'],
    name: ['改动有去处，草稿不丢失', 'Settings that keep your work'],
    summary: ['编辑、校验、保存，始终知道保存到了哪里。', 'Edit, validate, and always know what has been saved.'],
    goal: ['构建包含个人资料与通知偏好的账户设置页，让用户明确区分未保存、本地草稿和服务器已保存状态，并能处理版本冲突。', 'Build account settings for profile and notification preferences. Distinguish unsaved changes, local drafts, and server-saved state, and provide a version-conflict resolution path.'],
    flow: [
      [['找到设置分组', 'Find the right group'], ['通过分组导航进入资料或通知，当前分组有独立 URL；显示最近一次服务器保存时间。', 'Navigate to profile or notifications using grouped links with dedicated URLs. Show the last server save time.']],
      [['编辑并核对', 'Edit and review'], ['字段旁解释必要格式，选择通知范围时给出具体示例；脏数据状态明显，可一键放弃本次编辑。', 'Explain required formats beside fields and give concrete examples for notification scope. Make unsaved state clear and offer a way to discard current edits.']],
      [['保存与恢复', 'Save and recover'], ['显式保存后展示服务端结果；离线时只有允许本地存储的非敏感字段可存草稿，冲突时比较版本后由用户选择。', 'Use explicit save and report the server result. Offline drafts may include only approved nonsensitive fields. On conflict, compare versions and let the user choose.']],
    ],
    layout: ['分组导航与单列表单并列；每组独立保存，状态紧邻保存按钮，危险操作单独分组。不要把安全凭据写入浏览器草稿。', 'Pair grouped navigation with a single-column form. Save each group independently, keep save status beside the button, and separate dangerous actions. Never include security credentials in browser drafts.'],
    responsive: ['390px 分组导航自然换行并置于表单上方；字段全宽，保存操作跟随正文。宽屏约束输入行长，放大后保持单向滚动。', 'At 390px wrap the group navigation above full-width fields and keep saving in document flow. Constrain field width on large screens and retain single-direction scrolling when zoomed.'],
    keyboard: ['切换使用原生 checkbox 或正确的 switch 语义；输入和提示显式关联。离开脏表单的确认框支持 Escape，取消后返回刚才的字段。', 'Use native checkboxes or correct switch semantics and associate hints with inputs. Allow Escape in the unsaved-change dialog and restore the field on cancellation.'],
    motion: ['保存状态使用静态文字与图标；减少动态时取消开关滑动和确认动画，状态切换仍即时可感知。', 'Express save state with persistent text and an icon. Remove switch travel and confirmation animation under reduced motion while keeping changes immediately perceivable.'],
    states: [
      [['所有改动已保存', 'All changes are saved'], ['显示服务器确认时间；再次编辑后立即变为「有未保存的改动」。', 'Show the server-confirmed save time and switch to “Unsaved changes” as soon as editing resumes.']],
      [['正在保存当前分组', 'Saving this group'], ['保留字段值与焦点，防止重复提交；保存中的版本不覆盖随后继续输入的新内容。', 'Retain values and focus and prevent duplicate submission. A save response must not overwrite edits made after that request.']],
      [['尚未配置通知偏好', 'Notification preferences are not set'], ['解释默认行为，提供明确的启用或配置入口，不把缺失配置当作请求失败。', 'Explain the default behavior and provide an explicit enable or configure action. Do not mistake missing preferences for a failed request.']],
      [['更改尚未保存到服务器', 'Changes have not reached the server'], ['保留编辑；区分断网、校验失败和版本冲突。仅允许的非敏感字段写入本地草稿，恢复时明确询问采用哪一版。', 'Retain edits and distinguish offline, validation, and version-conflict failures. Draft only approved nonsensitive fields locally and explicitly resolve which version to use.']],
    ],
    patterns: [['single-column-form', ['字段分组', 'Field groups']], ['inline-validation', ['就地纠错', 'Inline correction']], ['interaction-toggle-thumb', ['通知切换', 'Notification toggle']], ['offline-draft-indicator', ['草稿边界', 'Draft state']], ['dialog-focus-management', ['离开确认', 'Leave confirmation']], ['live-status', ['保存状态', 'Save feedback']]],
    acceptance: ['保存请求后的继续输入不被覆盖；刷新恢复草稿时有清楚说明；冲突不静默覆盖；键盘能取消离开并回到原字段；草稿不包含敏感数据。', 'Edits made during saving are not overwritten; draft recovery is explicit; conflicts never overwrite silently; keyboard users can cancel leaving and return to their field; drafts exclude sensitive data.'],
  },
  {
    id: 'knowledge-search', kind: ['搜索与发现', 'SEARCH / DISCOVERY'],
    name: ['找到答案，也找得回路径', 'Find the answer, keep the trail'],
    summary: ['从一个问题出发，保留查询与阅读上下文。', 'Start with a question and keep the search context intact.'],
    goal: ['为内部知识库构建可恢复的搜索体验，支持关键词、类型筛选和详情阅读，让用户区分无结果、无权限与服务失败。', 'Build a recoverable search experience for an internal knowledge base with keywords, type filters, and detail reading. Distinguish no results, restricted access, and service failure.'],
    flow: [
      [['表达问题', 'Ask a question'], ['提供持久搜索标签、清空按钮与最近查询；输入稳定后检索，也保留明确的提交入口。', 'Provide a persistent search label, clear action, and recent queries. Search after input settles and retain an explicit submit action.']],
      [['收窄并比较', 'Refine and compare'], ['结果展示标题、摘要、类型和更新时间；筛选计数跟随查询，查询与筛选写入 URL，可复制当前结果链接。', 'Show title, excerpt, type, and update time. Keep filter counts in sync and store query and filters in the URL so results can be shared.']],
      [['阅读再返回', 'Read and return'], ['通过真实链接打开详情，保留搜索上下文；返回后恢复查询、已选结果与滚动位置，深链接仍提供搜索入口。', 'Open a real detail link with search context retained. Restore query, selected result, and scroll on return; keep a search destination for direct deep links.']],
    ],
    layout: ['搜索输入位于结果之前，桌面类型筛选放左侧，摘要列表保持清楚标题层级；结果数、排序与已选筛选集中呈现。', 'Place the search input before results, with desktop type filters on the left. Use clearly headed excerpts and keep result count, sorting, and selected filters together.'],
    responsive: ['390px 搜索占满宽度，筛选使用可展开区域，详情单独导航；宽屏允许列表与预览并排。长查询和文件标题自然换行，软键盘不遮住取消入口。', 'At 390px give search the full width, disclose filters on demand, and navigate separately to details. Allow a side preview on wider screens. Wrap long queries and titles and keep cancel clear of the keyboard.'],
    keyboard: ['Enter 提交，清空有具体名称；结果使用普通链接，不强制自定义方向键。结果更新只播报数量而不移动焦点，返回阅读点清晰可见。', 'Submit with Enter and name the clear button. Use ordinary result links without forcing custom arrow-key navigation. Announce result counts without moving focus and make the return reading point visible.'],
    motion: ['结果替换不使用飞入或自动滚动；减少动态时取消筛选重排与详情位移，保留加载文字和返回定位。', 'Avoid flying results or automatic scrolling. Remove filter reflow and detail movement under reduced motion while retaining loading text and return position.'],
    states: [
      [['相关结果已经就绪', 'Relevant results are ready'], ['显示结果总数、当前筛选和排序；摘要不泄露无权访问文档的内容。', 'Show total count, active filters, and ordering. Excerpts must not disclose content the user cannot access.']],
      [['正在查找相关内容', 'Searching for relevant content'], ['保留查询与旧结果并标注更新中；取消过期请求，忙碌结束再播报最新结果数量。', 'Retain the query and mark old results as updating. Cancel stale requests and announce only the latest count after loading ends.']],
      [['没有匹配的结果', 'No matching results'], ['重复当前查询，建议减少关键词或清除筛选；尚未输入时展示最近查询，权限受限单独解释。', 'Repeat the query and suggest fewer keywords or clearing filters. Before input, show recent queries; explain access restrictions separately.']],
      [['搜索暂时不可用', 'Search is temporarily unavailable'], ['保留查询与筛选，提供重试；有缓存时注明缓存时间，不把失败显示为零条结果。', 'Retain query and filters and offer retry. Label cached results with their time and never represent a failed request as zero results.']],
    ],
    patterns: [['mobile-search-overlay', ['窄屏搜索', 'Mobile search']], ['master-detail', ['阅读上下文', 'Reading context']], ['empty-state', ['无结果建议', 'Empty guidance']], ['pagination', ['结果分页', 'Result pages']], ['visible-focus', ['键盘定位', 'Keyboard focus']], ['live-status', ['结果播报', 'Result announcement']]],
    acceptance: ['快速输入后只展示最新查询结果；浏览器返回还原查询和位置；空结果与请求失败分开；受限文档不泄漏摘要；键盘可完成筛选与阅读。', 'Fast typing shows only the latest query; browser back restores query and position; empty results differ from request failures; restricted excerpts never leak; filtering and reading work by keyboard.'],
  },
];

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const stateKeys = ['ready', 'loading', 'empty', 'error'];
const publicSite = 'https://daemonx666.github.io/interface-fieldbook/';

/** Render a scenario route. Event handlers belong to the replaced content only. */
export function mountRecipes(root, options = {}) {
  const { entries = [], lang = 0, recipeId, copy = async () => false, notify = () => {}, onStudio = () => {} } = options;
  const language = lang === 1 ? 1 : 0;
  const t = (zh, en) => language ? en : zh;
  const local = pair => Array.isArray(pair) ? pair[language] ?? pair[0] : pair || '';
  const recipe = scenarios.find(item => item.id === recipeId) || scenarios[0];
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const patterns = recipe.patterns.map(([id, role]) => ({ id, role: local(role), entry: byId.get(id) })).filter(item => item.entry);
  const stateNames = [t('就绪', 'Ready'), t('加载', 'Loading'), t('空状态', 'Empty'), t('失败', 'Error')];
  let disposed = false;
  let selectedState = 0;

  function brief() {
    const lines = [
      `${t('实现简报', 'Implementation brief')} — ${local(recipe.name)}`,
      local(recipe.goal), '',
      `${t('页面结构', 'Page structure')}: ${local(recipe.layout)}`,
      '', `${t('端到端任务流程', 'End-to-end task flow')}:`,
      ...recipe.flow.map(([title, body], index) => `${index + 1}. ${local(title)}: ${local(body)}`),
      '', `${t('状态与恢复', 'States and recovery')}:`,
      ...recipe.states.map(([title, body], index) => `- ${stateNames[index]} / ${local(title)}: ${local(body)}`),
      '', `${t('响应式布局', 'Responsive behavior')}: ${local(recipe.responsive)}`,
      `${t('键盘与可访问性', 'Keyboard and accessibility')}: ${local(recipe.keyboard)}`,
      `${t('动态偏好', 'Motion preferences')}: ${local(recipe.motion)}`,
      '', `${t('模式参考与实现要点', 'Patterns and implementation notes')}:`,
      ...patterns.map(({ id, entry, role }) => `- ${local(entry.name)} [${id}] / ${role}\n  ${local(entry.recipe)}\n  ${publicSite}prompts.html#${id}`),
      '', `${t('验收条件', 'Acceptance criteria')}: ${local(recipe.acceptance)}`,
      t('通用验收：检查 390px、768px、1120px、200% 文字缩放及深浅主题；仅用键盘完成主流程。正文、链接、错误与焦点保持清晰对比，状态不得仅靠颜色表达。', 'Shared checks: verify 390px, 768px, 1120px, 200% text zoom, and light/dark themes; complete the main flow by keyboard. Keep body text, links, errors, and focus visibly contrasted, and never encode state with color alone.'),
      t('可运维性：为关键请求保留请求编号、耗时与明确失败分类；记录开始、成功、失败和重试事件，避免记录凭据、支付信息和个人输入。验收只使用明确标注的演示数据，真实服务接入后再验证持久化与权限。', 'Operations: retain request IDs, latency, and explicit failure categories for key requests. Record start, success, failure, and retry events without credentials, payment details, or personal input. Use clearly marked demo data for acceptance and verify persistence and authorization after real service integration.'),
      '', `${t('场景链接', 'Scenario link')}: ${publicSite}#recipes/${recipe.id}`,
    ];
    return lines.join('\n');
  }

  function stateMarkup(index) {
    const [title, body] = recipe.states[index];
    return `<div class="ifr-state-heading"><span class="ifr-state-marker" aria-hidden="true">${['✓', '…', '○', '!'][index]}</span><h4>${esc(local(title))}</h4></div><p>${esc(local(body))}</p>${index === 0 ? `<ol class="ifr-mini-flow" aria-label="${esc(t('任务路径', 'Task path'))}">${recipe.flow.map(([heading], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(local(heading))}</li>`).join('')}</ol>` : `<div class="ifr-state-sketch" aria-hidden="true"><i></i><i></i><i></i></div>`}`;
  }

  const briefText = brief();
  root.innerHTML = `<div class="ifr-recipes">
    <header class="ifr-page-heading"><h1>${t('场景方案', 'Scenario recipes')}</h1><p class="ifr-intro">${t('选一个场景，查看任务流程、界面状态和可复制的实现简报。', 'Choose a scenario to explore its task flow, UI states, and implementation brief.')}</p></header>
    <div class="ifr-layout">
      <nav class="ifr-navigation" aria-label="${t('选择场景配方', 'Choose a scenario recipe')}"><ol>${scenarios.map(item => `<li><a href="#recipes/${item.id}" ${item.id === recipe.id ? 'aria-current="page"' : ''}><span><strong>${esc(local(item.name))}</strong><small>${esc(local(item.kind))}</small></span><span class="ifr-nav-arrow" aria-hidden="true">↗</span></a></li>`).join('')}</ol></nav>
      <article class="ifr-recipe" aria-labelledby="ifr-recipe-title">
        <header class="ifr-recipe-heading"><p class="ifr-eyebrow">${esc(local(recipe.kind))}</p><h2 id="ifr-recipe-title">${esc(local(recipe.name))}</h2><p class="ifr-deck">${esc(local(recipe.summary))}</p><p class="ifr-goal">${esc(local(recipe.goal))}</p><div class="ifr-actions"><button type="button" class="ifr-primary" data-recipe-copy>${t('复制完整实现简报', 'Copy implementation brief')} <span aria-hidden="true">↗</span></button><button type="button" class="ifr-secondary" data-recipe-studio ${patterns.length ? '' : 'disabled'}>${t('将参考模式加入工作台', 'Add patterns to studio')} <span aria-hidden="true">＋</span></button><a class="ifr-permalink" href="#recipes/${recipe.id}" aria-label="${esc(t('此场景的永久链接', 'Permanent link to this scenario'))}">${t('固定链接', 'Permalink')} ↗</a></div></header>
        <section class="ifr-section" aria-labelledby="ifr-flow-title"><div class="ifr-section-title"><h3 id="ifr-flow-title">${t('先走通一条路径', 'One complete task flow')}</h3></div><ol class="ifr-flow">${recipe.flow.map(([title, body], index) => `<li><span class="ifr-flow-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h4>${esc(local(title))}</h4><p>${esc(local(body))}</p></div></li>`).join('')}</ol></section>
        <section class="ifr-section" aria-labelledby="ifr-states-title"><div class="ifr-section-title"><h3 id="ifr-states-title">${t('每一种状态，都有下一步', 'Give every state a way forward')}</h3></div><div class="ifr-state-controls" role="group" aria-label="${t('查看场景状态', 'Inspect a scenario state')}">${stateNames.map((name, index) => `<button type="button" data-recipe-state="${index}" aria-pressed="${index === selectedState}" aria-controls="ifr-state-panel"><span aria-hidden="true">${['✓', '…', '○', '!'][index]}</span>${name}</button>`).join('')}</div><div class="ifr-state-panel" id="ifr-state-panel" data-state="ready" aria-live="polite" aria-atomic="true">${stateMarkup(0)}</div></section>
        <section class="ifr-section" aria-labelledby="ifr-build-title"><div class="ifr-section-title"><h3 id="ifr-build-title">${t('把细节落到实现', 'Make the details buildable')}</h3></div><dl class="ifr-requirements">${[[t('页面结构', 'Structure'), recipe.layout], [t('屏幕与重排', 'Screens & reflow'), recipe.responsive], [t('键盘与焦点', 'Keyboard & focus'), recipe.keyboard], [t('减少动态', 'Reduced motion'), recipe.motion]].map(([title, body]) => `<div><dt>${esc(title)}</dt><dd>${esc(local(body))}</dd></div>`).join('')}</dl></section>
        <section class="ifr-section" aria-labelledby="ifr-patterns-title"><div class="ifr-section-title"><h3 id="ifr-patterns-title">${t('这条路径用到的模式', 'The patterns behind this flow')}</h3></div><ul class="ifr-patterns">${patterns.map(({ id, entry, role }) => `<li><a href="#entry/${esc(id)}"><span><strong>${esc(local(entry.name))}</strong><small>${esc(role)}</small></span><span aria-hidden="true">↗</span></a></li>`).join('') || `<li class="ifr-pattern-empty">${t('模式目录尚未加载。', 'The pattern catalog is not available yet.')}</li>`}</ul></section>
        <section class="ifr-acceptance" aria-labelledby="ifr-acceptance-title"><span aria-hidden="true">✓</span><div><h3 id="ifr-acceptance-title">${t('完成的标准', 'The definition of done')}</h3><p>${esc(local(recipe.acceptance))}</p></div></section>
        <details class="ifr-brief"><summary>${t('阅读将要复制的完整简报', 'Read the complete implementation brief')}<span aria-hidden="true">＋</span></summary><pre>${esc(briefText)}</pre></details>
        <footer class="ifr-next"><span>${t('下一条路径', 'NEXT SCENARIO')}</span><a href="#recipes/${scenarios[(scenarios.indexOf(recipe) + 1) % scenarios.length].id}">${esc(local(scenarios[(scenarios.indexOf(recipe) + 1) % scenarios.length].name))}<span aria-hidden="true">→</span></a></footer>
      </article>
    </div>
  </div>`;

  root.querySelectorAll('[data-recipe-state]').forEach(button => {
    button.addEventListener('click', () => {
      selectedState = Number(button.dataset.recipeState);
      root.querySelectorAll('[data-recipe-state]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const panel = root.querySelector('#ifr-state-panel');
      panel.dataset.state = stateKeys[selectedState];
      panel.innerHTML = stateMarkup(selectedState);
    });
  });
  root.querySelector('[data-recipe-copy]').addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    let success = false;
    try { success = await copy(briefText); } catch { /* The readable brief remains available for manual copy. */ }
    if (disposed || !button.isConnected) return;
    button.disabled = false;
    notify(success ? t('已复制完整实现简报', 'Implementation brief copied') : t('复制未完成，可展开完整简报手动复制', 'Copy did not complete. Open the full brief to copy it manually.'));
  });
  root.querySelector('[data-recipe-studio]').addEventListener('click', () => onStudio(patterns.map(item => item.id)));
  return () => { disposed = true; };
}
