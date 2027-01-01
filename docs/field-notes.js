export const fieldNotes = [
  {
    id: 'locale-direction-switch', category: 'accessibility', demo: 'tiles', tone: 'sky',
    name: ['界面方向切换', 'Bidirectional layout'],
    summary: ['在从右向左的语言里，以阅读起点为基准调整页面结构。', 'Reflow the interface around the reading start in right-to-left locales.'],
    recipe: ['把语言和 dir 写入根元素，用 margin-inline、padding-inline 为布局定位。只镜像方向性图标，品牌图形和图表轴保留语义方向。用阿拉伯语长标题和 LTR 邮箱混排做验收。', 'Set the root language and dir. Align using logical properties, mirror directional icons, and preserve the meaning of chart axes and brand marks. Test an expanded Arabic title mixed with a left-to-right email address.'],
    tags: ['RTL', 'i18n', '阿拉伯语'],
  },
  {
    id: 'windowed-keyboard-list', category: 'accessibility', demo: 'list', tone: 'sand',
    name: ['虚拟列表焦点保留', 'Focus in a virtual list'],
    summary: ['只渲染可见范围时，维持从键盘访问列表的连续性。', 'Keep keyboard navigation coherent when the DOM only holds the visible range.'],
    recipe: ['将焦点绑定到数据 ID。移动到尚未挂载的条目时，先滚动并渲染，再聚焦目标。显示总条目数，删除当前项后转移到相邻项。验证搜索导致列表变短的情况。', 'Track focus by data ID. Scroll and mount an offscreen target before moving focus. Expose item counts and move focus to a neighbor after deletion. Test when search shrinks the list.'],
  },
  {
    id: 'inset-reference-line', category: 'data', demo: 'target', tone: 'mint',
    name: ['数据基准线', 'Reference line'],
    summary: ['在图表中明确区分目标、历史基准和实际值。', 'Distinguish a target or historical baseline from measured values.'],
    recipe: ['用虚线标出目标或基准，把单位和阈值放在线边；横轴范围变化时保留标注。用不同形状表达超标和达标，备选表格显示实际值与目标差。', 'Draw the reference as a dashed line with a label and units. Keep the label anchored as the axis changes. Encode above-target values with a second cue and include the difference in a table.'],
  },
  {
    id: 'annotated-uncertainty', category: 'data', demo: 'forecast', tone: 'sky',
    name: ['数据不确定性区间', 'Uncertainty interval'],
    summary: ['用区间表达预测的不确定性，保留中心估计供读者定位。', 'Show uncertainty around a forecast while retaining a clear central estimate.'],
    recipe: ['在预测线两侧绘制半透明区间，并标明区间口径。实测与预测之间使用标注和不同线型；缩小到手机尺寸时保留预测起点与区间的文本说明。', 'Draw a translucent band around the projected line, and name the interval definition. Mark the start of forecasting and use a distinct stroke. Retain a text alternative on small screens.'],
  },
  {
    id: 'single-hand-action-zone', category: 'mobile', demo: 'form', tone: 'amber',
    name: ['单手可达操作区', 'One-handed action zone'],
    summary: ['将移动任务的主操作放在拇指容易触及的位置。', 'Place the primary action for a mobile task within comfortable thumb reach.'],
    recipe: ['把主要动作放在正文后的底部区，保留系统安全边距。键盘弹出时滚动到在填字段，并允许底部区回到文档流。横屏与放大字体下保留清楚的操作顺序。', 'Place the action below content with safe-area padding. When the keyboard opens, reveal the active field and let the action bar return to document flow. Preserve the order in landscape and large text.'],
  },
  {
    id: 'offline-draft-indicator', category: 'mobile', demo: 'toast', tone: 'mint',
    name: ['离线草稿同步状态', 'Offline draft sync status'],
    summary: ['让用户理解草稿已保存在本机，以及什么时候会再次同步。', 'Make it clear when a draft is saved locally and when sync resumes.'],
    recipe: ['将本地保存、等待联网、同步成功和冲突设为明确状态。恢复网络后逐步重试，同一草稿保持稳定 ID。发生冲突时并排展示版本，由用户选择。', 'Expose local save, queued, synced, and conflict states. Retry after reconnecting while retaining the same draft ID. Show both versions and let the user resolve conflicts.'],
  },
  {
    id: 'anchored-dismiss-control', category: 'component', demo: 'dialog', tone: 'petal',
    name: ['可达的关闭按钮', 'Reachable dismiss control'],
    summary: ['使内容较长的弹层始终可以通过鼠标、触控和键盘关闭。', 'Keep long overlays dismissible with mouse, touch, and keyboard.'],
    recipe: ['将关闭按钮布置在弹层固定标题区，把正文作为独立滚动区。提供 Escape 和清楚的按钮名称；关闭后把焦点交回打开它的控件。', 'Keep the close button in a persistent header and scroll the body independently. Provide Escape and a clear button name. Restore focus to the control that opened the dialog.'],
  },
];
