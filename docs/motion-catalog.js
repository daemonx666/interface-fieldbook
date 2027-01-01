// Original motion patterns for Interface Fieldbook.
// Bilingual fields are ordered [Chinese, English].
export const motionEntries = [
  // icon-motion
  {
    "id": "icon-check-draw",
    "category": "icon-motion",
    "name": [
      "路径勾选",
      "Drawn checkmark"
    ],
    "summary": [
      "沿描边绘出成功状态，清楚交代一次操作的完成。",
      "Draw a success mark to clearly acknowledge a completed action."
    ],
    "recipe": [
      "用 SVG 路径和 stroke-dashoffset 在 260 毫秒内绘出勾号；仅在状态变为成功时播放，并保留文字状态。",
      "Draw an SVG check with stroke-dashoffset over 260 ms; play only on a success transition and retain a text status."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "icon-bell-ring",
    "category": "icon-motion",
    "name": [
      "铃铛轻响",
      "Bell nudge"
    ],
    "summary": [
      "围绕顶部支点摆动的通知图标。",
      "A notification bell rocks around its top pivot."
    ],
    "recipe": [
      "将 transform-origin 设在铃柄，按 0、12、-9、5、0 度衰减摆动；只为新通知触发一次，勿循环催促。",
      "Pivot at the bell handle through 0, 12, -9, 5, and 0 degrees; run once for a new notification instead of looping."
    ],
    "demo": "wave",
    "tone": "amber"
  },
  {
    "id": "icon-heart-pop",
    "category": "icon-motion",
    "name": [
      "心形弹跳",
      "Heart pop"
    ],
    "summary": [
      "以短促缩放确认收藏，避免遮挡内容。",
      "Confirm a favorite with a compact scale pulse."
    ],
    "recipe": [
      "点击后将心形从 0.85 弹到 1.16 再回到 1；同时更新 aria-pressed，取消收藏使用更轻的回缩。",
      "Scale the heart from .85 to 1.16 and back to 1; update aria-pressed and use a gentler contraction when unfavoriting."
    ],
    "demo": "spring",
    "tone": "petal"
  },
  {
    "id": "icon-menu-cross",
    "category": "icon-motion",
    "name": [
      "菜单交叉",
      "Menu cross"
    ],
    "summary": [
      "三条线平滑变为关闭图标。",
      "Three menu strokes become a close icon."
    ],
    "recipe": [
      "把三条 SVG 线分组，中线淡出，上下线移至中心并旋转 45 度；动画绑定菜单真实展开状态。",
      "Group three SVG strokes, fade the middle stroke, and rotate the others 45 degrees at center; bind motion to the actual open state."
    ],
    "demo": "menu",
    "tone": "iris"
  },
  {
    "id": "icon-search-scan",
    "category": "icon-motion",
    "name": [
      "搜索扫描",
      "Search scan"
    ],
    "summary": [
      "放大镜出现一次短暂扫描，表示检索进行中。",
      "A magnifier makes a brief scan while a search runs."
    ],
    "recipe": [
      "让镜片内的细线往返移动并裁切在圆内；请求结束后停止，用结果数量或错误文本接替动效。",
      "Move a scan line inside a clipped lens; stop when the request settles and show the result count or error text."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "icon-upload-arrow",
    "category": "icon-motion",
    "name": [
      "上传箭头",
      "Upload arrow"
    ],
    "summary": [
      "向上位移与容器提示组成上传反馈。",
      "An upward arrow and a tray communicate upload activity."
    ],
    "recipe": [
      "将箭头上移 6 像素后复位，上传期间保持低频；真实进度用独立数值表示，完成后切换为勾号。",
      "Move the arrow up 6 px and reset at a low frequency during upload; show real progress separately and switch to a check on completion."
    ],
    "demo": "slide",
    "tone": "mint"
  },
  {
    "id": "icon-download-land",
    "category": "icon-motion",
    "name": [
      "下载落位",
      "Download landing"
    ],
    "summary": [
      "箭头落入托盘，交代文件已经准备好。",
      "An arrow lands in a tray to indicate that a file is ready."
    ],
    "recipe": [
      "下载可用时让箭头下移并轻触托盘，托盘只压缩 2 像素；失败时保留重试标签，避免播放成功落位。",
      "When the file is ready, lower the arrow into a tray that compresses by 2 px; keep a retry label on failure instead of playing success motion."
    ],
    "demo": "spring",
    "tone": "sky"
  },
  {
    "id": "icon-refresh-turn",
    "category": "icon-motion",
    "name": [
      "刷新半圈",
      "Refresh turn"
    ],
    "summary": [
      "保留上下文的刷新旋转提示。",
      "A refresh turn preserves the surrounding context."
    ],
    "recipe": [
      "请求期间每 900 毫秒匀速旋转，结束时在当前角度平滑停住；按钮保持尺寸，并说明最后更新时间。",
      "Rotate linearly every 900 ms while loading and ease to a stop at the current angle; preserve button size and show the last updated time."
    ],
    "demo": "spin",
    "tone": "iris"
  },
  {
    "id": "icon-trash-lid",
    "category": "icon-motion",
    "name": [
      "垃圾桶掀盖",
      "Trash lid"
    ],
    "summary": [
      "掀起桶盖提示删除动作的含义。",
      "A lifted bin lid previews the meaning of a delete action."
    ],
    "recipe": [
      "悬停和键盘聚焦时仅把桶盖旋转 -14 度；点击仍遵循产品删除确认流程，图标动画不代表已删除。",
      "On hover and keyboard focus rotate only the lid by -14 degrees; keep the product confirmation flow, since motion alone does not imply deletion."
    ],
    "demo": "flip",
    "tone": "petal"
  },
  {
    "id": "icon-lock-shackle",
    "category": "icon-motion",
    "name": [
      "锁扣开合",
      "Lock shackle"
    ],
    "summary": [
      "锁梁的位移显示锁定与解锁。",
      "A moving shackle communicates locked and unlocked states."
    ],
    "recipe": [
      "固定锁体，让锁梁沿铰点转动并抬起 3 像素；只有授权请求成功后才切换图形和可访问名称。",
      "Keep the body fixed while the shackle pivots and rises 3 px; change the graphic and accessible name only after authorization succeeds."
    ],
    "demo": "morph",
    "tone": "amber"
  },
  {
    "id": "icon-eye-reveal",
    "category": "icon-motion",
    "name": [
      "眼睛睁合",
      "Eye reveal"
    ],
    "summary": [
      "通过眼睑变化提示内容可见性。",
      "An eyelid movement indicates content visibility."
    ],
    "recipe": [
      "用 SVG 遮罩表现眼睑闭合再张开，时长 180 毫秒；可见状态由按钮文本和 aria-pressed 同步表达。",
      "Use an SVG mask for a 180 ms eyelid close and open; express visibility with button text and aria-pressed as well."
    ],
    "demo": "reveal",
    "tone": "sky"
  },
  {
    "id": "icon-bookmark-fold",
    "category": "icon-motion",
    "name": [
      "书签折入",
      "Bookmark fold"
    ],
    "summary": [
      "书签从纸张边缘折入已保存状态。",
      "A bookmark folds into its saved state."
    ],
    "recipe": [
      "以顶部为变换原点做小角度 rotateX，并将填充色过渡到选中色；保存失败时恢复原状态并保留提示。",
      "Apply a small rotateX from the top edge and transition the fill to its selected color; restore the original state with feedback if saving fails."
    ],
    "demo": "flip",
    "tone": "iris"
  },
  {
    "id": "icon-volume-bars",
    "category": "icon-motion",
    "name": [
      "音量跳条",
      "Volume bars"
    ],
    "summary": [
      "少量竖条反映播放中的声音活动。",
      "A few vertical bars convey active audio playback."
    ],
    "recipe": [
      "用不同相位缩放 4 根竖条，高度变化从底部发起；暂停或静音时停在静态状态，不把装饰条当作音量仪表。",
      "Scale four bottom-anchored bars at staggered phases; freeze when paused or muted and do not present decorative bars as measured audio levels."
    ],
    "demo": "wave",
    "tone": "mint"
  },
  {
    "id": "icon-pin-bounce",
    "category": "icon-motion",
    "name": [
      "地图针落点",
      "Pin landing"
    ],
    "summary": [
      "地图标记落定后轻弹一次。",
      "A map pin settles with one small bounce."
    ],
    "recipe": [
      "标记从上方 12 像素进入，阴影同步缩小并加深；仅对新选择播放，密集标记避免同时跳动。",
      "Drop the pin by 12 px as its shadow tightens and darkens; animate only the new selection and avoid bouncing a dense map of pins."
    ],
    "demo": "spring",
    "tone": "petal"
  },
  {
    "id": "icon-copy-stack",
    "category": "icon-motion",
    "name": [
      "复制叠页",
      "Copy stack"
    ],
    "summary": [
      "纸张错位后回齐，随后展示复制结果。",
      "Offset sheets settle into a stack before copy feedback appears."
    ],
    "recipe": [
      "点击时将前景纸张平移 3 像素再收回；等待剪贴板写入成功才显示勾号，并用 live region 宣告结果。",
      "Shift the front sheet by 3 px and return it on click; show a check only after clipboard success and announce the result through a live region."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "icon-weather-cloud",
    "category": "icon-motion",
    "name": [
      "云层飘移",
      "Cloud drift"
    ],
    "summary": [
      "云朵掠过太阳形成温和状态图标。",
      "A cloud passes over a sun in a calm weather icon."
    ],
    "recipe": [
      "让云层在 4 像素范围内缓慢往返，太阳保持不动；天气描述提供文本，减少动态偏好下显示静帧。",
      "Drift the cloud within 4 px while keeping the sun still; provide a textual forecast and show a still frame for reduced motion."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "icon-sparkle-sequence",
    "category": "icon-motion",
    "name": [
      "星芒点亮",
      "Sparkle sequence"
    ],
    "summary": [
      "星形按节奏点亮，提示新能力或一次完成。",
      "Stars illuminate in sequence to mark a new capability or completion."
    ],
    "recipe": [
      "错开三颗星的透明度和缩放，每颗间隔 70 毫秒，总时长不超过 500 毫秒；避免持续闪烁。",
      "Stagger opacity and scale across three stars by 70 ms, keeping the sequence under 500 ms; avoid continuous flashing."
    ],
    "demo": "glow",
    "tone": "amber"
  },
  // button-motion
  {
    "id": "button-ink-ripple",
    "category": "button-motion",
    "name": [
      "触点涟漪",
      "Touch ripple"
    ],
    "summary": [
      "涟漪从真实触点扩散，保留清晰标签。",
      "A ripple expands from the actual contact point while the label stays clear."
    ],
    "recipe": [
      "读取点击相对坐标，在按钮内裁切一个扩张圆，420 毫秒后移除；键盘触发时从中心发起，保持文字对比度。",
      "Read the click coordinates and expand a clipped circle inside the button for 420 ms; start at center for keyboard activation and preserve text contrast."
    ],
    "demo": "ripple",
    "tone": "iris"
  },
  {
    "id": "button-spring-press",
    "category": "button-motion",
    "name": [
      "弹簧按压",
      "Spring press"
    ],
    "summary": [
      "紧凑的按下回弹反馈。",
      "Compact press and release feedback."
    ],
    "recipe": [
      "pointerdown 时缩小到 0.96，释放时用低弹性弹簧回到 1；支持 pointercancel 和键盘空格，禁用时无动效。",
      "Scale to .96 on pointerdown and return with a restrained spring on release; support pointercancel and Space, with no motion when disabled."
    ],
    "demo": "spring",
    "tone": "mint"
  },
  {
    "id": "button-fill-sweep",
    "category": "button-motion",
    "name": [
      "填色扫入",
      "Fill sweep"
    ],
    "summary": [
      "背景从一侧铺满按钮。",
      "A background fills the button from one side."
    ],
    "recipe": [
      "用绝对定位伪元素从左向右缩放填色，文字放在上层；悬停与聚焦一致，切勿只靠颜色表达可用性。",
      "Scale an absolute pseudo-element left to right beneath the label; give focus the same response as hover and do not communicate availability by color alone."
    ],
    "demo": "slide",
    "tone": "amber"
  },
  {
    "id": "button-arrow-travel",
    "category": "button-motion",
    "name": [
      "箭头前行",
      "Traveling arrow"
    ],
    "summary": [
      "箭头轻移，强调进入下一步。",
      "A small arrow movement reinforces forward navigation."
    ],
    "recipe": [
      "悬停或聚焦时箭头右移 5 像素，标签保持固定；离开时缓动返回，在 RTL 排版中反转方向。",
      "Move the arrow 5 px on hover or focus while keeping the label fixed; ease it back on exit and reverse direction for RTL layouts."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "button-border-trace",
    "category": "button-motion",
    "name": [
      "边框描绘",
      "Border trace"
    ],
    "summary": [
      "细线沿按钮轮廓闭合。",
      "A fine line traces the button perimeter."
    ],
    "recipe": [
      "用 SVG 圆角矩形的描边偏移绘制 350 毫秒轮廓；保证焦点环始终独立可见，描边不改变布局尺寸。",
      "Animate the dash offset of an SVG rounded rectangle over 350 ms; keep a separate visible focus ring and avoid changing layout dimensions."
    ],
    "demo": "progress",
    "tone": "iris"
  },
  {
    "id": "button-glint-pass",
    "category": "button-motion",
    "name": [
      "高光掠过",
      "Glint pass"
    ],
    "summary": [
      "一次高光掠过突出主要操作。",
      "One passing highlight emphasizes a primary action."
    ],
    "recipe": [
      "在伪元素上绘制低透明斜向渐变，交互时横移一次；限制于一个主按钮，降低动态时直接显示稳定底色。",
      "Move a translucent angled gradient across a pseudo-element once on interaction; reserve it for one primary button and use a steady fill for reduced motion."
    ],
    "demo": "glow",
    "tone": "amber"
  },
  {
    "id": "button-magnetic-soft",
    "category": "button-motion",
    "name": [
      "柔和磁吸",
      "Soft magnet"
    ],
    "summary": [
      "按钮内部内容略向指针偏移。",
      "The inner button content shifts subtly toward the pointer."
    ],
    "recipe": [
      "保持点击容器固定，仅让内部标签和图标偏移至多 4 像素；pointerleave 复位，只为精确指针启用。",
      "Keep the hit area fixed and offset only its inner label and icon by at most 4 px; reset on pointerleave and enable only for fine pointers."
    ],
    "demo": "mouse",
    "tone": "petal"
  },
  {
    "id": "button-loading-morph",
    "category": "button-motion",
    "name": [
      "提交变进度",
      "Submit to progress"
    ],
    "summary": [
      "提交按钮平滑进入忙碌和完成状态。",
      "A submit button moves smoothly through busy and complete states."
    ],
    "recipe": [
      "保留按钮宽度，用透明度交叉切换标签和进度图标；阻止重复提交，设置 aria-busy，错误时恢复可重试标签。",
      "Preserve button width and crossfade the label with a progress icon; block repeat submissions, set aria-busy, and restore a retryable label on error."
    ],
    "demo": "morph",
    "tone": "mint"
  },
  {
    "id": "button-success-burst",
    "category": "button-motion",
    "name": [
      "完成散点",
      "Completion burst"
    ],
    "summary": [
      "小范围粒子为一次成功操作收尾。",
      "A compact burst closes a successful action."
    ],
    "recipe": [
      "只在确认成功后从按钮中心释放 8 个短寿命圆点，使用 transform 和 opacity；粒子不接收事件且不遮挡下一步操作。",
      "After confirmed success, release eight short-lived dots using transform and opacity; make particles ignore pointer events and keep the next action unobscured."
    ],
    "demo": "particles",
    "tone": "petal"
  },
  {
    "id": "button-depth-press",
    "category": "button-motion",
    "name": [
      "厚底按键",
      "Raised key press"
    ],
    "summary": [
      "通过底边压缩呈现实体按键手感。",
      "A compressed lower edge gives a raised key a tactile feel."
    ],
    "recipe": [
      "按钮底层固定，前景按下时下移 3 像素并减小阴影；保持触达区域和外部排版不动，释放后回到原位。",
      "Keep the base fixed while the face moves down 3 px and reduces its shadow; retain the hit area and layout, returning on release."
    ],
    "demo": "spring",
    "tone": "sand"
  },
  {
    "id": "button-text-roll",
    "category": "button-motion",
    "name": [
      "标签滚替",
      "Rolling label"
    ],
    "summary": [
      "同一标签以滚动方式切换层次。",
      "A rolling label adds depth without changing its meaning."
    ],
    "recipe": [
      "用上下两份相同文字在固定高度内位移，副本设置 aria-hidden；为焦点提供同样反馈，不在动画中修改按钮名称。",
      "Translate two identical labels inside a fixed-height clip and mark the duplicate aria-hidden; mirror the effect on focus without changing the button name."
    ],
    "demo": "slide",
    "tone": "iris"
  },
  {
    "id": "button-corner-peel",
    "category": "button-motion",
    "name": [
      "按钮翘角",
      "Corner peel"
    ],
    "summary": [
      "右上角轻微翻折，适合次级操作。",
      "A slight upper-corner fold suits a secondary action."
    ],
    "recipe": [
      "用裁切三角形和阴影模拟 6 像素翻角，悬停时展开、离开时收起；保持完整点击区域和清楚边界。",
      "Use a clipped triangle and shadow to suggest a 6 px fold that opens on hover; preserve the full hit area and clear button boundary."
    ],
    "demo": "flip",
    "tone": "sand"
  },
  {
    "id": "button-outline-expand",
    "category": "button-motion",
    "name": [
      "轮廓扩张",
      "Outline expansion"
    ],
    "summary": [
      "外轮廓轻轻向外扩展一次。",
      "An outline expands gently outward once."
    ],
    "recipe": [
      "使用独立伪元素从原边界扩到外侧 4 像素并淡出；不替代焦点环，不让多个按钮自动同时呼吸。",
      "Expand a separate pseudo-element 4 px beyond the edge and fade it out; preserve the focus ring and avoid automatically pulsing several buttons."
    ],
    "demo": "ripple",
    "tone": "sky"
  },
  {
    "id": "button-gradient-follow",
    "category": "button-motion",
    "name": [
      "光斑跟随",
      "Following glow"
    ],
    "summary": [
      "按钮内柔光跟随鼠标位置。",
      "A soft light inside the button follows the pointer."
    ],
    "recipe": [
      "通过 CSS 变量更新径向渐变中心，用 requestAnimationFrame 合并事件；键盘聚焦时固定在中心，文字对比度需覆盖最亮区域。",
      "Update a radial gradient center through CSS variables and coalesce events with requestAnimationFrame; center it on focus and check text contrast at its brightest point."
    ],
    "demo": "mouse",
    "tone": "night"
  },
  {
    "id": "button-hold-confirm",
    "category": "button-motion",
    "name": [
      "长按确认",
      "Hold confirmation"
    ],
    "summary": [
      "按住时逐渐填满的明确确认反馈。",
      "A progressive fill makes a hold action explicit."
    ],
    "recipe": [
      "按住 800 毫秒填满进度，提前释放立即复位；提供可键盘操作的替代确认，完成阈值后只触发一次动作。",
      "Fill progress over an 800 ms hold and reset on early release; provide a keyboard-operable confirmation alternative and trigger the action only once at completion."
    ],
    "demo": "progress",
    "tone": "amber"
  },
  {
    "id": "button-segment-indicator",
    "category": "button-motion",
    "name": [
      "分段滑块",
      "Segment indicator"
    ],
    "summary": [
      "背景滑块连接分段选项的状态变化。",
      "A sliding background connects changes between segmented options."
    ],
    "recipe": [
      "测量选中项的位置与宽度后移动底层滑块，时长 220 毫秒；用 radiogroup 或 tabs 语义实现方向键操作。",
      "Measure the selected option and animate the underlay position and width over 220 ms; use radiogroup or tabs semantics with arrow-key navigation."
    ],
    "demo": "switch",
    "tone": "mint"
  },
  {
    "id": "button-focus-halo",
    "category": "button-motion",
    "name": [
      "聚焦光环",
      "Focus halo"
    ],
    "summary": [
      "键盘焦点出现时柔和展开边缘光环。",
      "A soft halo expands when keyboard focus arrives."
    ],
    "recipe": [
      "仅对 focus-visible 将外环从 2 像素扩到 5 像素并稳定停留；确保外环与背景对比度达标，不做持续呼吸。",
      "For focus-visible, expand the outer ring from 2 px to 5 px and leave it steady; ensure sufficient contrast against the background and avoid continuous pulsing."
    ],
    "demo": "glow",
    "tone": "iris"
  },
  // animated-bg
  {
    "id": "bg-mesh-drift",
    "category": "animated-bg",
    "name": [
      "网格渐变漂移",
      "Drifting mesh gradient"
    ],
    "summary": [
      "大范围色团缓慢漂移，作为安静的页面底色。",
      "Broad color fields drift slowly as a calm page backdrop."
    ],
    "recipe": [
      "用 3 个大径向渐变叠层，每层在 18 秒内平移少量距离；文字区域增加稳定遮罩，减少动态时显示静态合成。",
      "Layer three large radial gradients with small 18-second translations; add a stable overlay behind text and use a static composite for reduced motion."
    ],
    "demo": "drift",
    "tone": "iris"
  },
  {
    "id": "bg-aurora-ribbons",
    "category": "animated-bg",
    "name": [
      "极光色带",
      "Aurora ribbons"
    ],
    "summary": [
      "柔和色带在暗色底部缓缓流动。",
      "Soft ribbons flow slowly across a dark backdrop."
    ],
    "recipe": [
      "将 2 层模糊渐变色带放在内容之后，以不同周期移动；限制模糊面积和图层数量，低性能设备显示静态图层。",
      "Move two blurred gradient ribbons behind content at different periods; cap blur area and layer count, falling back to still layers on constrained devices."
    ],
    "demo": "wave",
    "tone": "night"
  },
  {
    "id": "bg-dot-current",
    "category": "animated-bg",
    "name": [
      "点阵流向",
      "Dot current"
    ],
    "summary": [
      "稀疏点阵形成轻量的方向感。",
      "Sparse dots establish a light directional flow."
    ],
    "recipe": [
      "用单个 Canvas 绘制低密度点阵，按稳定向量缓慢漂移并在边缘重生；离屏和标签页隐藏时暂停渲染。",
      "Draw a sparse point field on one canvas, drift along a stable vector, and respawn at edges; pause rendering offscreen and in hidden tabs."
    ],
    "demo": "particles",
    "tone": "sky"
  },
  {
    "id": "bg-orbital-circles",
    "category": "animated-bg",
    "name": [
      "轨道圆环",
      "Orbital circles"
    ],
    "summary": [
      "几个偏心圆环构成缓慢运转的背景。",
      "A few offset rings create a slow orbital backdrop."
    ],
    "recipe": [
      "使用 3 个描边圆环，以不同原点进行 30 秒以上旋转；圈线透明度保持低，内容区用独立不透明底色。",
      "Rotate three outlined rings around different origins with periods over 30 seconds; keep strokes faint and give content a separate opaque surface."
    ],
    "demo": "spin",
    "tone": "amber"
  },
  {
    "id": "bg-liquid-blobs",
    "category": "animated-bg",
    "name": [
      "液态色团",
      "Liquid blobs"
    ],
    "summary": [
      "有机轮廓缓慢变化，适合展示页。",
      "Slow organic shapes suit a presentation surface."
    ],
    "recipe": [
      "用有限的 border-radius 关键帧改变 2 个色团轮廓，同时只平移数十像素；避免逐帧路径运算和大面积滤镜堆叠。",
      "Morph two blobs using a small set of border-radius keyframes with modest translations; avoid per-frame path computation and stacked full-screen filters."
    ],
    "demo": "morph",
    "tone": "petal"
  },
  {
    "id": "bg-horizon-wave",
    "category": "animated-bg",
    "name": [
      "地平线波纹",
      "Horizon waves"
    ],
    "summary": [
      "多层平缓曲线勾勒远近层次。",
      "Layered gentle curves suggest depth near a horizon."
    ],
    "recipe": [
      "用 3 层可平铺 SVG 曲线做水平循环，周期各不相同；曲线放在内容下方，接缝必须匹配并提供静态替代。",
      "Loop three tileable SVG wave layers horizontally at different speeds; keep them beneath content, align the seams, and provide a still alternative."
    ],
    "demo": "wave",
    "tone": "sky"
  },
  {
    "id": "bg-grid-travel",
    "category": "animated-bg",
    "name": [
      "透视网格",
      "Perspective grid"
    ],
    "summary": [
      "向地平线延伸的线网传达空间深度。",
      "A grid extending toward a horizon conveys spatial depth."
    ],
    "recipe": [
      "将线性渐变网格置于透视平面，缓慢移动背景位置；使用遮罩淡出远端，避免高对比密集线条造成闪烁。",
      "Place a linear-gradient grid on a perspective plane and move its background slowly; fade the far edge with a mask and avoid dense high-contrast lines."
    ],
    "demo": "scroll",
    "tone": "night"
  },
  {
    "id": "bg-floating-grain",
    "category": "animated-bg",
    "name": [
      "微粒浮游",
      "Floating flecks"
    ],
    "summary": [
      "少量细小粒子在留白处漂浮。",
      "A few fine flecks float through open space."
    ],
    "recipe": [
      "用固定上限 24 个粒子在背景中低速移动，大小与透明度保持柔和；粒子层设置 pointer-events: none 并暂停离屏更新。",
      "Move at most 24 soft particles slowly through the backdrop; set pointer-events to none and pause updates when offscreen."
    ],
    "demo": "particles",
    "tone": "sand"
  },
  {
    "id": "bg-conic-orbit",
    "category": "animated-bg",
    "name": [
      "锥形光轮",
      "Conic light orbit"
    ],
    "summary": [
      "模糊的锥形渐变形成转动光晕。",
      "A blurred conic gradient produces an orbiting halo."
    ],
    "recipe": [
      "在局部容器内旋转一个 conic-gradient 圆盘，并用内层遮罩留空；周期至少 20 秒，勿在正文整屏铺设。",
      "Rotate a conic-gradient disc inside a local container and mask its center; use a period of at least 20 seconds and avoid covering full reading surfaces."
    ],
    "demo": "spin",
    "tone": "iris"
  },
  {
    "id": "bg-prism-shift",
    "category": "animated-bg",
    "name": [
      "棱镜移色",
      "Prismatic shift"
    ],
    "summary": [
      "缓慢变化的渐变为大块留白添加色彩。",
      "A slowly changing gradient adds color to open space."
    ],
    "recipe": [
      "用两层预先定义的渐变交叉淡入淡出，避免动画注册大量色值；固定内容承载层，测试整个周期的文字对比度。",
      "Crossfade two predefined gradient layers instead of animating many color stops; keep content surfaces stable and check text contrast throughout the cycle."
    ],
    "demo": "prism",
    "tone": "petal"
  },
  {
    "id": "bg-spotlight-roam",
    "category": "animated-bg",
    "name": [
      "漫游聚光",
      "Roaming spotlight"
    ],
    "summary": [
      "暗面上缓慢游走的局部柔光。",
      "A localized soft spotlight drifts across a dark surface."
    ],
    "recipe": [
      "让一个径向渐变伪元素沿 3 个关键位置移动，周期约 16 秒；文字用稳定背景，聚光不得表现为交互提示。",
      "Move one radial-gradient pseudo-element among three positions over about 16 seconds; keep text on a stable surface and avoid implying the light is interactive."
    ],
    "demo": "glow",
    "tone": "night"
  },
  {
    "id": "bg-paper-shadows",
    "category": "animated-bg",
    "name": [
      "纸层浮影",
      "Paper layer shadows"
    ],
    "summary": [
      "叠放纸片的轻微浮动营造空间感。",
      "Gently floating paper layers create a sense of depth."
    ],
    "recipe": [
      "用 3 个大面板改变不超过 6 像素的位移与阴影，错开周期；保持边缘数量有限，阅读区域不随背景移动。",
      "Offset three large panels by no more than 6 px while subtly changing shadows at staggered periods; limit edges and keep the reading region still."
    ],
    "demo": "papers",
    "tone": "sand"
  },
  {
    "id": "bg-radial-rings",
    "category": "animated-bg",
    "name": [
      "同心扩散",
      "Expanding rings"
    ],
    "summary": [
      "低频扩散的同心线条突出中心构图。",
      "Low-frequency rings support a centered composition."
    ],
    "recipe": [
      "让 3 个绝对定位圆环依次缩放并淡出，完整周期至少 6 秒；避免强明暗脉冲，将内容置于稳定中央面板。",
      "Scale and fade three staggered rings over a cycle of at least six seconds; avoid strong luminance pulses and place content on a stable central panel."
    ],
    "demo": "ripple",
    "tone": "mint"
  },
  {
    "id": "bg-star-parallax",
    "category": "animated-bg",
    "name": [
      "星点层差",
      "Starfield depth"
    ],
    "summary": [
      "不同速度的稀疏星点产生远近关系。",
      "Sparse stars moving at different speeds suggest depth."
    ],
    "recipe": [
      "将 2 层星点纹理低速平移，保持移动方向一致；禁用镜头加速与缩放，背景静止时仍保留完整视觉构图。",
      "Translate two sparse star layers slowly in one direction; avoid camera acceleration and zoom, preserving the full composition when motion is disabled."
    ],
    "demo": "particles",
    "tone": "night"
  },
  {
    "id": "bg-dashed-paths",
    "category": "animated-bg",
    "name": [
      "虚线流动",
      "Flowing dashed paths"
    ],
    "summary": [
      "沿固定连线移动的虚线呈现系统流向。",
      "Moving dashes along fixed connections show a system flow."
    ],
    "recipe": [
      "用 SVG 路径和 stroke-dashoffset 表现方向，数据端点保持静止；仅为活动连线运转，状态同时以文字或线型表达。",
      "Use SVG stroke-dashoffset to convey direction on fixed paths; keep endpoints still and animate only active connections, also expressing status in text or line style."
    ],
    "demo": "progress",
    "tone": "sky"
  },
  {
    "id": "bg-rotating-tiles",
    "category": "animated-bg",
    "name": [
      "翻转色砖",
      "Turning tiles"
    ],
    "summary": [
      "少量背景色砖依次翻转换色。",
      "A few background tiles turn sequentially to change color."
    ],
    "recipe": [
      "在稀疏网格内每次只翻转一个色砖，使用 backface-visibility；相邻色差保持温和，暂停时保留完整网格。",
      "Flip only one tile at a time in a sparse grid using backface-visibility; keep adjacent colors gentle and preserve the complete grid while paused."
    ],
    "demo": "flip",
    "tone": "amber"
  },
  {
    "id": "bg-vertical-beams",
    "category": "animated-bg",
    "name": [
      "垂落光束",
      "Falling beams"
    ],
    "summary": [
      "细长柔光以稀疏节奏穿过背景。",
      "Slim soft beams pass through the backdrop at sparse intervals."
    ],
    "recipe": [
      "用 6 条窄渐变线做 translateY 循环，分别延迟且限制可见数量；隐藏装饰语义，正文区加稳定底色。",
      "Loop six narrow gradient beams with translateY at staggered delays and cap simultaneous visibility; hide decorative semantics and give text a stable surface."
    ],
    "demo": "slide",
    "tone": "iris"
  },
  // transition
  {
    "id": "transition-route-fade",
    "category": "transition",
    "name": [
      "路由淡入",
      "Route crossfade"
    ],
    "summary": [
      "新旧页面温和交接，适合内容型应用。",
      "A gentle handoff between routes suits content-heavy apps."
    ],
    "recipe": [
      "将离开页面淡出、新页面淡入，各 160 毫秒；更新标题并在完成后将焦点移到新页面主标题，保留返回时的滚动位置。",
      "Fade the old route out and the new route in over 160 ms each; update the title, focus the new heading, and restore scroll position on back navigation."
    ],
    "demo": "reveal",
    "tone": "sky"
  },
  {
    "id": "transition-shared-card",
    "category": "transition",
    "name": [
      "卡片共享转场",
      "Shared card transition"
    ],
    "summary": [
      "卡片在详情页中延续位置与尺寸。",
      "A card retains visual continuity as it opens into a detail page."
    ],
    "recipe": [
      "对列表卡片与详情封面配置稳定共享标识，过渡位置、圆角与尺寸；不要复制可交互控件，完成后焦点进入详情标题。",
      "Give the list card and detail cover a stable shared identifier; transition bounds and radius without duplicating interactive controls, then focus the detail heading."
    ],
    "demo": "shared",
    "tone": "iris"
  },
  {
    "id": "transition-step-slide",
    "category": "transition",
    "name": [
      "步骤横移",
      "Step slide"
    ],
    "summary": [
      "水平位移表达前进与返回。",
      "Horizontal movement communicates forward and backward steps."
    ],
    "recipe": [
      "前进时新面板从右侧 24 像素进入，返回方向相反；表单值保留在状态层，错误字段优先获得焦点，RTL 中反转方向。",
      "Bring the next panel in from 24 px to the right and reverse for back navigation; retain form state, prioritize invalid fields, and reverse directions in RTL."
    ],
    "demo": "slide",
    "tone": "mint"
  },
  {
    "id": "transition-dialog-rise",
    "category": "transition",
    "name": [
      "对话框浮起",
      "Dialog rise"
    ],
    "summary": [
      "对话框从页面上方层次轻轻浮起。",
      "A dialog lifts gently above its page."
    ],
    "recipe": [
      "遮罩先淡入，对话框同时从下方 12 像素上移并淡入；打开即管理焦点、禁用背景交互，退出结束后恢复触发器焦点。",
      "Fade in the scrim while the dialog rises 12 px; manage focus and inert background content on open, then restore trigger focus after the exit completes."
    ],
    "demo": "reveal",
    "tone": "petal"
  },
  {
    "id": "transition-bottom-sheet",
    "category": "transition",
    "name": [
      "底部面板",
      "Bottom sheet"
    ],
    "summary": [
      "移动面板自底部进入，保持清晰层级。",
      "A mobile sheet enters from the bottom with clear hierarchy."
    ],
    "recipe": [
      "以 translateY 将面板从容器底部移入，圆角固定；提供关闭按钮与 Escape，手势关闭需有阈值且不能抢占内部滚动。",
      "Translate the sheet up from its container edge with fixed corner radii; support a close button and Escape, and threshold drag dismissal without stealing inner scrolling."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "transition-panel-push",
    "category": "transition",
    "name": [
      "侧栏推入",
      "Pushing panel"
    ],
    "summary": [
      "侧栏展开时内容平稳让出空间。",
      "Main content yields smoothly as a side panel opens."
    ],
    "recipe": [
      "用网格列宽或独立布局状态展开侧栏，动效中避免正文逐字重排；窄屏切为覆盖层，展开状态同步 aria-expanded。",
      "Expand a side panel through grid sizing or a dedicated layout state while limiting text reflow; use an overlay on narrow screens and synchronize aria-expanded."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "transition-clip-circle",
    "category": "transition",
    "name": [
      "圆形揭幕",
      "Circular reveal"
    ],
    "summary": [
      "从选中入口展开圆形裁切。",
      "A circular clip opens from the selected entry point."
    ],
    "recipe": [
      "记录触发器中心，用 clip-path 圆形揭开新面板；底层页面在切换完成前保持静止，减少动态时直接交叉淡入。",
      "Record the trigger center and reveal the new panel with a circular clip-path; keep the underlying page still until completion and crossfade for reduced motion."
    ],
    "demo": "ripple",
    "tone": "iris"
  },
  {
    "id": "transition-curtain-wipe",
    "category": "transition",
    "name": [
      "幕布划开",
      "Curtain wipe"
    ],
    "summary": [
      "单一方向的遮罩连接两组内容。",
      "A one-direction mask connects two content states."
    ],
    "recipe": [
      "使用一层纯色遮罩先覆盖旧内容再移出露出新内容，总时长 420 毫秒内；加载未就绪时保留明确进度提示。",
      "Move one solid mask over the old content and off the new content within 420 ms; retain a clear loading indicator if the next state is not ready."
    ],
    "demo": "slide",
    "tone": "amber"
  },
  {
    "id": "transition-zoom-context",
    "category": "transition",
    "name": [
      "上下文放大",
      "Context zoom"
    ],
    "summary": [
      "轻微缩放显示从概览进入局部。",
      "A subtle zoom connects an overview to a focused view."
    ],
    "recipe": [
      "把选中区域作为变换原点，仅在 0.97 到 1 范围缩放并淡入；返回时恢复原列表位置，避免大幅相机式缩放。",
      "Use the selected region as the origin and fade with scale from .97 to 1; restore the list position on return and avoid large camera-like zooms."
    ],
    "demo": "spring",
    "tone": "mint"
  },
  {
    "id": "transition-tab-underline",
    "category": "transition",
    "name": [
      "页签下划线",
      "Tab underline"
    ],
    "summary": [
      "下划线移动交代当前面板来源。",
      "A moving underline identifies the active panel."
    ],
    "recipe": [
      "测量页签文字边界并在 200 毫秒内移动下划线，面板做轻微交叉淡入；使用 roving tabindex 和标准 tabs 键盘行为。",
      "Measure label bounds and move the underline over 200 ms while panels crossfade gently; use roving tabindex and standard tab keyboard behavior."
    ],
    "demo": "switch",
    "tone": "sky"
  },
  {
    "id": "transition-stack-depth",
    "category": "transition",
    "name": [
      "堆叠层级",
      "Stack depth"
    ],
    "summary": [
      "新面板入栈，上一层轻微后退。",
      "A new panel stacks above a gently receding previous layer."
    ],
    "recipe": [
      "新面板从下方进入，上一层缩至 0.98 并降低亮度；仅活动层接受交互，返回后恢复准确焦点和滚动位置。",
      "Bring the new panel up while the previous layer scales to .98 and dims; make only the active layer interactive and restore focus and scroll when returning."
    ],
    "demo": "stack",
    "tone": "night"
  },
  {
    "id": "transition-toast-arrive",
    "category": "transition",
    "name": [
      "消息轻落",
      "Toast arrival"
    ],
    "summary": [
      "短消息进入固定通知区，避免遮挡操作。",
      "A short message enters a reserved notification region."
    ],
    "recipe": [
      "在固定区域中将消息从上方 8 像素淡入，队列变化平滑重排；根据重要性使用 status 或 alert，悬停与聚焦时暂停关闭计时。",
      "Fade a message down 8 px into a fixed region and animate queue reordering; use status or alert appropriately and pause dismissal on hover or focus."
    ],
    "demo": "slide",
    "tone": "mint"
  },
  {
    "id": "transition-accordion-open",
    "category": "transition",
    "name": [
      "折叠区展开",
      "Accordion expansion"
    ],
    "summary": [
      "展开高度与内容透明度协调变化。",
      "Height and content opacity change together in an accordion."
    ],
    "recipe": [
      "使用 grid-template-rows 从 0fr 到 1fr，内层设 overflow hidden；按钮同步 aria-expanded，关闭前若焦点在内部则返回标题。",
      "Animate grid-template-rows from 0fr to 1fr with a clipped inner wrapper; update aria-expanded and return focus to the header before hiding focused content."
    ],
    "demo": "reveal",
    "tone": "sand"
  },
  {
    "id": "transition-filter-reflow",
    "category": "transition",
    "name": [
      "筛选重排",
      "Filtered reflow"
    ],
    "summary": [
      "筛选后保留项目顺序变化的空间线索。",
      "A filtered collection retains spatial cues as items move."
    ],
    "recipe": [
      "以稳定键计算筛选前后的项目位置，用 FLIP 平移存留项，新项淡入；报告结果数量，快速连续筛选时取消旧动画。",
      "Use stable keys and FLIP to move retained items while new items fade in; announce the result count and cancel stale animations during rapid filtering."
    ],
    "demo": "filter",
    "tone": "iris"
  },
  {
    "id": "transition-empty-content",
    "category": "transition",
    "name": [
      "空态到内容",
      "Empty to content"
    ],
    "summary": [
      "首条内容出现时平稳替换空状态。",
      "The first item gently replaces an empty state."
    ],
    "recipe": [
      "先淡出空态插画，再在相同容器内淡入列表并平滑更新高度；保留新增入口的位置，完成后宣告新增结果。",
      "Fade out the empty illustration, then fade the list into the same container as its height adjusts; preserve the add control position and announce the result."
    ],
    "demo": "reveal",
    "tone": "mint"
  },
  {
    "id": "transition-theme-fade",
    "category": "transition",
    "name": [
      "主题交接",
      "Theme handoff"
    ],
    "summary": [
      "明暗主题平稳交替，减少突变。",
      "Light and dark themes hand off smoothly."
    ],
    "recipe": [
      "用根级视图过渡交叉淡入主题快照，时长控制在 200 毫秒；原生表单配色同步切换，系统偏好与手动选择保持一致。",
      "Crossfade root theme snapshots within 200 ms using a view transition; update native form color scheme and respect both system preference and explicit choice."
    ],
    "demo": "theme",
    "tone": "night"
  },
  {
    "id": "transition-skeleton-resolve",
    "category": "transition",
    "name": [
      "骨架落定",
      "Skeleton resolution"
    ],
    "summary": [
      "骨架占位与真实内容共享尺寸后淡出。",
      "A skeleton fades away over size-matched real content."
    ],
    "recipe": [
      "为图片和正文预留最终尺寸，内容就绪后以 180 毫秒淡出覆盖骨架；避免逐行闪现，容器用 aria-busy 表示加载状态。",
      "Reserve final dimensions for images and text, then fade the skeleton overlay over 180 ms when content is ready; avoid line-by-line flicker and set aria-busy on the container."
    ],
    "demo": "skeleton",
    "tone": "sky"
  },
  // type-motion
  {
    "id": "type-word-reveal",
    "category": "type-motion",
    "name": [
      "逐词显现",
      "Word reveal"
    ],
    "summary": [
      "句子以词组节奏出现，保留完整阅读顺序。",
      "A sentence appears in word groups while preserving reading order."
    ],
    "recipe": [
      "按语义词组设置 35 毫秒错峰，以透明度和 8 像素位移显现；无障碍树保留完整一句，交互正文不要延迟阅读。",
      "Reveal semantic word groups with 35 ms staggering, opacity, and 8 px travel; expose one complete sentence to assistive technology and do not delay essential reading."
    ],
    "demo": "reveal",
    "tone": "iris"
  },
  {
    "id": "type-line-mask",
    "category": "type-motion",
    "name": [
      "行间揭幕",
      "Line mask"
    ],
    "summary": [
      "文本行从独立裁切框内上升。",
      "Text lines rise within individual clipping frames."
    ],
    "recipe": [
      "为每行设置溢出裁切并从下方 100% 移入，行间错开 60 毫秒；字体加载与容器改宽后重新分行，保持自然换行。",
      "Clip each line and translate it up from 100% with a 60 ms stagger; recalculate lines after fonts load or width changes while preserving natural wrapping."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "type-caret-write",
    "category": "type-motion",
    "name": [
      "光标打字",
      "Caret typing"
    ],
    "summary": [
      "短句逐步写入，适合非关键展示文案。",
      "A short sentence types in for nonessential display copy."
    ],
    "recipe": [
      "按字素簇逐个显示，中文标点后稍作停顿；提供完整静态可访问文本，暂停时显示整句，不对正文或错误提示使用。",
      "Reveal grapheme clusters one at a time with brief pauses after punctuation; expose a full static accessible phrase and show the whole line when paused, avoiding body or error text."
    ],
    "demo": "type",
    "tone": "mint"
  },
  {
    "id": "type-phrase-rotate",
    "category": "type-motion",
    "name": [
      "短语轮换",
      "Phrase rotation"
    ],
    "summary": [
      "同一位置切换少量相关短语。",
      "A few related phrases rotate in one reserved position."
    ],
    "recipe": [
      "预留最长短语宽度，停留至少 3 秒后上下交叉切换；提供暂停控制，屏幕阅读器读取固定概述而非每次轮换。",
      "Reserve the longest phrase width and cross-slide only after at least three seconds; provide pause and let screen readers read a fixed summary instead of every change."
    ],
    "demo": "type",
    "tone": "sky"
  },
  {
    "id": "type-odometer",
    "category": "type-motion",
    "name": [
      "里程表数字",
      "Odometer digits"
    ],
    "summary": [
      "数位滚动连接数值更新。",
      "Rolling digit columns connect numerical updates."
    ],
    "recipe": [
      "用等宽数字与逐位裁切实现滚动，进位方向一致；只为实际数据变化播放，最终数值作为唯一可访问文本并保留单位。",
      "Use tabular figures and clipped digit columns with consistent carry direction; animate actual data changes only and expose the final value with its unit as one accessible string."
    ],
    "demo": "progress",
    "tone": "amber"
  },
  {
    "id": "type-count-settle",
    "category": "type-motion",
    "name": [
      "数值落定",
      "Count to value"
    ],
    "summary": [
      "数值从上一读数平滑达到新值。",
      "A value moves smoothly from its previous reading to the next."
    ],
    "recipe": [
      "在 600 毫秒内从旧值插值到真实新值，按本地化规则格式化；不要每帧更新 live region，结束后只宣告一次最终读数。",
      "Interpolate from the previous to the real new value within 600 ms and format locally; do not update live regions per frame, announcing the final reading once."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "type-letter-wave",
    "category": "type-motion",
    "name": [
      "字母波浪",
      "Letter wave"
    ],
    "summary": [
      "文字按相位轻微起伏，形成节奏。",
      "Letters rise and fall with a gentle phase offset."
    ],
    "recipe": [
      "把展示标题拆为字素，沿基线位移最多 3 像素，各字错相 70 毫秒；保留整句副本供辅助技术读取，提供停止动态选项。",
      "Split a display heading into graphemes with at most 3 px of vertical travel and 70 ms phase offsets; expose one whole phrase and provide a way to stop motion."
    ],
    "demo": "wave",
    "tone": "sky"
  },
  {
    "id": "type-weight-breathe",
    "category": "type-motion",
    "name": [
      "字重呼吸",
      "Breathing weight"
    ],
    "summary": [
      "可变字体字重缓慢起落。",
      "Variable font weight rises and falls slowly."
    ],
    "recipe": [
      "选择支持 wght 轴的字体，在 450 到 600 之间缓慢变化；预留字宽避免跳行，正文保持固定字重，降低动态时使用中间值。",
      "Use a variable font with a wght axis and slowly vary from 450 to 600; reserve width to prevent wrapping, keep body weight fixed, and use a midpoint for reduced motion."
    ],
    "demo": "morph",
    "tone": "iris"
  },
  {
    "id": "type-width-stretch",
    "category": "type-motion",
    "name": [
      "字宽伸展",
      "Width stretch"
    ],
    "summary": [
      "标题在可变字体轴上舒展。",
      "A display title stretches along a variable font axis."
    ],
    "recipe": [
      "用支持 wdth 的字体在聚焦或悬停时从 95 过渡到 105；外层固定宽度，避免影响相邻内容，字距不与字宽重复放大。",
      "Transition a supported wdth axis from 95 to 105 on focus or hover; hold the outer width fixed, avoid moving adjacent content, and do not compound stretching with tracking."
    ],
    "demo": "morph",
    "tone": "amber"
  },
  {
    "id": "type-highlight-sweep",
    "category": "type-motion",
    "name": [
      "阅读划亮",
      "Reading highlight"
    ],
    "summary": [
      "文字后的色带平滑展开。",
      "A color band expands behind selected text."
    ],
    "recipe": [
      "把背景色带作为独立伪元素从左侧 scaleX 展开，文字始终完整可见；RTL 反向，选中语义使用 mark 或真实选择状态。",
      "Scale a separate highlight pseudo-element from the reading edge while text stays visible; reverse for RTL and use mark or a real selection state for meaning."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "type-outline-fill",
    "category": "type-motion",
    "name": [
      "描边填字",
      "Outline to fill"
    ],
    "summary": [
      "空心标题逐渐过渡为实心。",
      "An outlined display title gradually fills in."
    ],
    "recipe": [
      "叠放描边字与实心字，用遮罩揭开填色层；辅助技术仅读取一份，确保过渡前后标题均有足够对比度。",
      "Overlay outlined and filled text and reveal the fill with a mask; expose one copy to assistive technology and ensure adequate contrast before and after the transition."
    ],
    "demo": "reveal",
    "tone": "petal"
  },
  {
    "id": "type-gradient-pass",
    "category": "type-motion",
    "name": [
      "流光文字",
      "Gradient text pass"
    ],
    "summary": [
      "柔和亮带掠过大标题。",
      "A soft band of light crosses a display heading."
    ],
    "recipe": [
      "将宽渐变裁切到文本内，交互时改变背景位置完成单次扫过；保留纯色回退，最暗与最亮位置均满足文字对比度。",
      "Clip a broad gradient to text and move its position for one pass on interaction; retain a solid fallback and sufficient contrast at both extremes."
    ],
    "demo": "glow",
    "tone": "iris"
  },
  {
    "id": "type-scramble-resolve",
    "category": "type-motion",
    "name": [
      "字符归位",
      "Character resolve"
    ],
    "summary": [
      "装饰字符短暂变化后回到真实标题。",
      "Decorative characters briefly shuffle before resolving to a real title."
    ],
    "recipe": [
      "在 450 毫秒内按从左到右顺序固定字符，限定字符集与字宽；真实标题从初始就存在于可访问树，减少动态时直接显示结果。",
      "Resolve characters left to right within 450 ms using a limited character set and fixed widths; expose the real title from the start and show it directly for reduced motion."
    ],
    "demo": "type",
    "tone": "night"
  },
  {
    "id": "type-vertical-marquee",
    "category": "type-motion",
    "name": [
      "纵向词带",
      "Vertical word belt"
    ],
    "summary": [
      "一列短词缓慢向上流动。",
      "A column of short words drifts upward slowly."
    ],
    "recipe": [
      "复制视觉词带实现无缝循环，副本设置 aria-hidden；固定高度并提供暂停按钮，键盘聚焦或指针进入区域时暂停。",
      "Duplicate the visual word belt for a seamless loop and hide the duplicate from assistive technology; fix its height, provide pause, and pause on focus or pointer entry."
    ],
    "demo": "scroll",
    "tone": "mint"
  },
  {
    "id": "type-horizontal-ticker",
    "category": "type-motion",
    "name": [
      "横向字幕带",
      "Horizontal ticker"
    ],
    "summary": [
      "低速横向文字带适合辅助信息展示。",
      "A slow horizontal text belt suits secondary information."
    ],
    "recipe": [
      "用两份相同内容循环平移，速度控制在每秒 25 像素左右；提供静态可访问列表与暂停，不把唯一重要信息放进滚动带。",
      "Loop two identical content strips at around 25 px per second; provide a static accessible list and pause control, keeping essential information available elsewhere."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "type-perspective-rise",
    "category": "type-motion",
    "name": [
      "透视标题",
      "Perspective title rise"
    ],
    "summary": [
      "短标题从轻微倾斜恢复正面。",
      "A short title settles from a slight perspective tilt."
    ],
    "recipe": [
      "以文字底部为原点，将 rotateX 从 12 度过渡到 0 并淡入；只使用一次且总时长不超过 500 毫秒，结束后移除合成提示。",
      "Animate rotateX from 12 degrees to 0 around the baseline while fading in; run once within 500 ms and remove compositing hints afterward."
    ],
    "demo": "flip",
    "tone": "night"
  },
  {
    "id": "type-baseline-swap",
    "category": "type-motion",
    "name": [
      "基线换词",
      "Baseline word swap"
    ],
    "summary": [
      "新旧词围绕同一基线交接。",
      "Old and new words hand off around one baseline."
    ],
    "recipe": [
      "固定最长词的占位宽度，让旧词上移淡出、新词从下方进入；只在用户选择改变时更新，完整句子作为状态文本保留。",
      "Reserve the longest word width as the old word exits upward and the new word enters from below; update on user selection and retain the complete sentence as status text."
    ],
    "demo": "type",
    "tone": "petal"
  },
  // pointer
  {
    "id": "pointer-soft-follower",
    "category": "pointer",
    "name": [
      "柔性跟随点",
      "Soft follower"
    ],
    "summary": [
      "小圆点以轻微延迟跟随指针。",
      "A small dot follows the pointer with gentle lag."
    ],
    "recipe": [
      "保持系统光标可见，装饰点用单个 requestAnimationFrame 插值位置；仅在精确指针上启用，离开窗口或减少动态时隐藏。",
      "Keep the system cursor visible and interpolate one decorative dot in requestAnimationFrame; enable only for fine pointers and hide on window exit or reduced motion."
    ],
    "demo": "mouse",
    "tone": "iris"
  },
  {
    "id": "pointer-card-tilt",
    "category": "pointer",
    "name": [
      "卡片轻倾",
      "Card tilt"
    ],
    "summary": [
      "卡片随指针位置轻微转动。",
      "A card tilts slightly toward the pointer position."
    ],
    "recipe": [
      "把局部坐标映射到最多正负 5 度的 rotateX 与 rotateY，离开时回到零；触屏和键盘显示稳定卡片，点击区不随视觉变形缩小。",
      "Map local coordinates to at most ±5 degrees of rotateX and rotateY and reset on exit; keep a stable touch and keyboard view without shrinking the hit area."
    ],
    "demo": "tilt",
    "tone": "sky"
  },
  {
    "id": "pointer-spotlight",
    "category": "pointer",
    "name": [
      "区域聚光",
      "Pointer spotlight"
    ],
    "summary": [
      "柔光在指定容器内跟随。",
      "A soft spotlight follows inside a bounded region."
    ],
    "recipe": [
      "用 CSS 自定义属性驱动径向渐变中心，不移动内容；只监听容器内指针事件，焦点进入时把柔光放在当前控件附近。",
      "Drive a radial gradient center with CSS custom properties without moving content; listen within the region and place the glow near the focused control for keyboard use."
    ],
    "demo": "mouse",
    "tone": "night"
  },
  {
    "id": "pointer-border-light",
    "category": "pointer",
    "name": [
      "边缘追光",
      "Border light"
    ],
    "summary": [
      "光点沿卡片边界呈现局部亮边。",
      "A pointer-driven glow illuminates part of a card border."
    ],
    "recipe": [
      "在边框遮罩内显示跟随指针的径向渐变，内容层保持不透明；聚焦时改为完整稳定边框，勿将装饰亮边用作唯一焦点提示。",
      "Mask a pointer-following radial gradient to the border while keeping content opaque; use a complete stable border on focus and retain a dedicated focus indicator."
    ],
    "demo": "glow",
    "tone": "iris"
  },
  {
    "id": "pointer-parallax-layers",
    "category": "pointer",
    "name": [
      "局部景深",
      "Local parallax"
    ],
    "summary": [
      "前后景以不同幅度回应指针。",
      "Foreground and background respond at different depths."
    ],
    "recipe": [
      "把同一展示区分成 3 层，偏移上限分别为 2、4、6 像素；只用 transform，离开区域复位，避免移动阅读正文。",
      "Split one display region into three layers offset by at most 2, 4, and 6 px; use transforms, reset on exit, and keep reading text still."
    ],
    "demo": "mouse",
    "tone": "mint"
  },
  {
    "id": "pointer-preview-image",
    "category": "pointer",
    "name": [
      "链接预览",
      "Link image preview"
    ],
    "summary": [
      "悬停链接时附近出现预览图。",
      "A preview image appears beside a hovered link."
    ],
    "recipe": [
      "指针停留 150 毫秒后淡入预览，并夹紧位置避免溢出视窗；聚焦时展示固定预览区，图片不接管点击或替代链接文本。",
      "Fade a preview in after 150 ms of hover and clamp it to the viewport; show a fixed preview region on focus and keep the image noninteractive alongside descriptive link text."
    ],
    "demo": "reveal",
    "tone": "sand"
  },
  {
    "id": "pointer-drag-affordance",
    "category": "pointer",
    "name": [
      "拖拽提示环",
      "Drag affordance"
    ],
    "summary": [
      "可拖区域内出现轻量方向提示。",
      "A subtle directional hint identifies a draggable region."
    ],
    "recipe": [
      "进入拖拽区时显示带双向箭头的装饰环，真正拖动时缩小；保留系统指针并提供前后按钮和键盘操作，不能只靠提示环说明。",
      "Show a decorative bidirectional ring inside a draggable region and contract it during drag; keep the system cursor and provide previous/next buttons and keyboard controls."
    ],
    "demo": "mouse",
    "tone": "amber"
  },
  {
    "id": "pointer-particle-trail",
    "category": "pointer",
    "name": [
      "短粒子尾迹",
      "Short particle trail"
    ],
    "summary": [
      "短寿命粒子记录少量指针轨迹。",
      "Short-lived particles mark a small portion of the pointer path."
    ],
    "recipe": [
      "按移动距离而非每个事件生成粒子，上限 18 个，350 毫秒内淡出；限定在演示区域，背景标签页立即暂停。",
      "Emit by travel distance rather than every event, cap at 18 particles, and fade within 350 ms; confine the effect to its demo region and pause in hidden tabs."
    ],
    "demo": "particles",
    "tone": "petal"
  },
  {
    "id": "pointer-elastic-line",
    "category": "pointer",
    "name": [
      "弹性连线",
      "Elastic tether"
    ],
    "summary": [
      "细线在固定锚点和指针之间伸展。",
      "A fine line stretches between a fixed anchor and the pointer."
    ],
    "recipe": [
      "用 SVG 二次曲线连接锚点与局部指针坐标，控制点做轻微阻尼；离开时将线缩回锚点，装饰图层不接收事件。",
      "Connect an anchor and local pointer coordinates with an SVG quadratic curve and a damped control point; retract to the anchor on exit and disable pointer events on decoration."
    ],
    "demo": "spring",
    "tone": "mint"
  },
  {
    "id": "pointer-image-lens",
    "category": "pointer",
    "name": [
      "图片放大镜",
      "Image lens"
    ],
    "summary": [
      "局部镜片随指针揭示图片细节。",
      "A local lens reveals image detail beneath the pointer."
    ],
    "recipe": [
      "在固定尺寸镜片内显示高分辨率图像的对应区域，边缘位置夹紧；提供点击打开完整大图及键盘缩放，触屏用显式放大按钮。",
      "Show the corresponding high-resolution region in a fixed lens and clamp it at edges; provide full-image opening and keyboard zoom, plus an explicit zoom button on touch."
    ],
    "demo": "mouse",
    "tone": "sky"
  },
  {
    "id": "pointer-before-after",
    "category": "pointer",
    "name": [
      "指针擦显",
      "Pointer reveal"
    ],
    "summary": [
      "局部圆形窗口揭示图片的另一状态。",
      "A local circular window reveals another image state."
    ],
    "recipe": [
      "叠放尺寸一致的两张图片，用圆形 clip-path 随指针移动；同时提供可键盘调整的滑块和清楚标签，移动端默认使用滑块。",
      "Stack equally sized images and move a circular clip-path with the pointer; also provide a labeled keyboard-adjustable slider, using the slider by default on mobile."
    ],
    "demo": "reveal",
    "tone": "amber"
  },
  {
    "id": "pointer-grid-repulse",
    "category": "pointer",
    "name": [
      "点阵避让",
      "Repelling dots"
    ],
    "summary": [
      "小范围点阵被指针推开后归位。",
      "A small point field moves away from the pointer and settles back."
    ],
    "recipe": [
      "限制粒子到 80 个，按距离施加衰减排斥力并用弹簧回到原网格；用一个 Canvas 绘制，离屏停止，减少动态时固定网格。",
      "Limit the field to 80 points, apply distance-decayed repulsion, and spring back to the grid; draw on one canvas, pause offscreen, and fix the grid for reduced motion."
    ],
    "demo": "particles",
    "tone": "sky"
  },
  {
    "id": "pointer-dwell-ring",
    "category": "pointer",
    "name": [
      "停留进度环",
      "Dwell ring"
    ],
    "summary": [
      "指针停留时出现渐进反馈。",
      "A progressive ring acknowledges pointer dwell."
    ],
    "recipe": [
      "停留 400 毫秒后绘出预览进度环，离开即取消；仅用于可撤销预览，不自动提交动作，并支持键盘聚焦触发同样预览。",
      "Start a preview ring after 400 ms of dwell and cancel on exit; use it only for reversible previews, never automatic submission, and support the same preview on focus."
    ],
    "demo": "progress",
    "tone": "iris"
  },
  {
    "id": "pointer-velocity-stretch",
    "category": "pointer",
    "name": [
      "速度伸缩",
      "Velocity stretch"
    ],
    "summary": [
      "装饰光点按移动速度轻微拉长。",
      "A decorative dot stretches subtly with pointer speed."
    ],
    "recipe": [
      "从相邻帧计算速度并低通平滑，最大拉伸比为 1.6，停止后恢复圆形；保留系统指针并在可交互控件上降低装饰透明度。",
      "Low-pass filter velocity between frames and cap stretching at 1.6, returning to a circle at rest; keep the system cursor and dim decoration over interactive controls."
    ],
    "demo": "morph",
    "tone": "petal"
  },
  {
    "id": "pointer-tooltip-follow",
    "category": "pointer",
    "name": [
      "提示轻随",
      "Following tooltip"
    ],
    "summary": [
      "提示框在指针附近保持稳定位置。",
      "A tooltip stays near the pointer without jitter."
    ],
    "recipe": [
      "延迟 300 毫秒显示，位置用视窗边界夹紧并避开指针；内容不可交互，键盘聚焦时锚定触发器，Escape 可关闭。",
      "Show after 300 ms, clamp to the viewport, and offset from the pointer; keep content noninteractive, anchor to the trigger for keyboard focus, and dismiss with Escape."
    ],
    "demo": "mouse",
    "tone": "sand"
  },
  {
    "id": "pointer-card-foil",
    "category": "pointer",
    "name": [
      "卡片珠光",
      "Foil card sheen"
    ],
    "summary": [
      "卡片局部高光模拟表面材质变化。",
      "A localized highlight suggests a foil card surface."
    ],
    "recipe": [
      "依据指针局部坐标移动低透明渐变与细纹遮罩，卡片倾斜限制在 3 度；内容保持高对比，键盘聚焦用静态高光。",
      "Move a translucent gradient and fine texture mask using local coordinates, capping tilt at 3 degrees; keep content high contrast and use a still highlight on focus."
    ],
    "demo": "glow",
    "tone": "amber"
  },
  {
    "id": "pointer-trail-ribbon",
    "category": "pointer",
    "name": [
      "柔带尾迹",
      "Ribbon trail"
    ],
    "summary": [
      "少量历史点形成平滑的短带。",
      "A small set of recent points forms a smooth short ribbon."
    ],
    "recipe": [
      "记录最多 12 个位置点，用 Canvas 二次曲线绘制逐渐变细的带状轨迹；停止移动 250 毫秒后淡出，缩放画布适配设备像素比。",
      "Keep at most 12 positions and draw a tapering canvas ribbon with quadratic curves; fade after 250 ms without movement and scale the canvas for device pixel ratio."
    ],
    "demo": "wave",
    "tone": "iris"
  },
  // gallery
  {
    "id": "gallery-snap-track",
    "category": "gallery",
    "name": [
      "吸附画廊",
      "Snap gallery"
    ],
    "summary": [
      "可拖动横向轨道吸附到完整卡片。",
      "A draggable horizontal track settles onto complete cards."
    ],
    "recipe": [
      "使用原生横向滚动与 scroll-snap-type: x mandatory，卡片按起始边对齐；提供前后按钮、可见页码及清楚焦点，避免劫持纵向滚动。",
      "Use native horizontal scrolling with mandatory x snapping and start-aligned cards; provide previous/next buttons, page position, and visible focus without hijacking vertical scrolling."
    ],
    "demo": "carousel",
    "tone": "sky"
  },
  {
    "id": "gallery-coverflow",
    "category": "gallery",
    "name": [
      "封面扇列",
      "Cover flow"
    ],
    "summary": [
      "中央封面突出，邻项侧转呈现层次。",
      "The center cover stands forward while neighbors angle away."
    ],
    "recipe": [
      "根据当前索引计算卡片位移与最多 25 度的 rotateY，只有中央卡片可直接交互；提供按钮和方向键，减少动态时使用平面列表。",
      "Compute offsets and up to 25 degrees of rotateY from the active index; make only the center card interactive, provide buttons and arrow keys, and flatten for reduced motion."
    ],
    "demo": "carousel",
    "tone": "iris"
  },
  {
    "id": "gallery-card-stack",
    "category": "gallery",
    "name": [
      "卡片轮叠",
      "Card stack"
    ],
    "summary": [
      "下一张卡片从顶层滑出，露出后续内容。",
      "The top card slides aside to reveal the next item."
    ],
    "recipe": [
      "顶层卡片滑出后再重新排列底层尺度，最多呈现 3 层；提供撤回与前后导航，切换时更新当前位置且保留稳定焦点。",
      "Slide the top card away before resetting underlying scales, showing at most three layers; provide undo and navigation, update position, and preserve stable focus."
    ],
    "demo": "deck",
    "tone": "petal"
  },
  {
    "id": "gallery-filmstrip",
    "category": "gallery",
    "name": [
      "胶片轨道",
      "Filmstrip"
    ],
    "summary": [
      "连续小图轨道与主图选择保持同步。",
      "A thumbnail filmstrip stays synchronized with the main image."
    ],
    "recipe": [
      "主图交叉淡入 180 毫秒，缩略图轨道仅滚动到足以看见选中项；缩略图使用按钮与 aria-current，图片预留比例防止布局跳动。",
      "Crossfade the main image over 180 ms and scroll thumbnails only enough to expose the selection; use buttons with aria-current and reserve image aspect ratios."
    ],
    "demo": "carousel",
    "tone": "sand"
  },
  {
    "id": "gallery-masonry-layout",
    "category": "gallery",
    "name": [
      "瀑布流重排",
      "Masonry reflow"
    ],
    "summary": [
      "列数变化时项目平滑移动到新位置。",
      "Items move smoothly into new columns when a masonry layout changes."
    ],
    "recipe": [
      "测量布局变化前后矩形，用 FLIP 仅动画 transform；图片尺寸预先声明，阅读与键盘顺序依照 DOM，快速调整宽度时取消旧动画。",
      "Measure before and after layout rectangles and animate transforms with FLIP; declare image dimensions, preserve DOM reading order, and cancel stale animations during rapid resizing."
    ],
    "demo": "columns",
    "tone": "mint"
  },
  {
    "id": "gallery-hero-crossfade",
    "category": "gallery",
    "name": [
      "主图交叠",
      "Hero crossfade"
    ],
    "summary": [
      "大图在固定框内温和交叉切换。",
      "Large images crossfade inside a stable frame."
    ],
    "recipe": [
      "让前后图片叠放于固定比例容器，下一张解码成功后再淡入；自动轮播必须有暂停，悬停与聚焦时停止，失败时保留当前图。",
      "Layer images in a fixed-aspect frame and fade only after the next image decodes; provide pause for autoplay, stop on hover or focus, and retain the current image on failure."
    ],
    "demo": "reveal",
    "tone": "night"
  },
  {
    "id": "gallery-thumb-zoom",
    "category": "gallery",
    "name": [
      "缩略图接力",
      "Thumbnail zoom"
    ],
    "summary": [
      "缩略图与主预览通过位置变化衔接。",
      "A thumbnail connects to its main preview through a shared transition."
    ],
    "recipe": [
      "为选中缩略图与主预览设置共享视觉标识，动画只作用于图片；先加载大图，切换后保持缩略图按钮焦点，文本说明同步更新。",
      "Give the selected thumbnail and preview a shared visual identifier and animate only the image; load the large image first, retain thumbnail focus, and update the caption."
    ],
    "demo": "thumbs",
    "tone": "amber"
  },
  {
    "id": "gallery-ring-orbit",
    "category": "gallery",
    "name": [
      "环形展台",
      "Ring gallery"
    ],
    "summary": [
      "少量项目围绕中心以离散步长转动。",
      "A small set of items rotates around a center in discrete steps."
    ],
    "recipe": [
      "用 CSS 变量按索引分配环形位置，每次导航转动一个固定角度；限制项目数量，当前项置前，提供平面列表替代与方向键支持。",
      "Assign ring positions by index with CSS variables and rotate one fixed step per navigation; limit item count, bring the active item forward, and provide a flat list alternative with arrow keys."
    ],
    "demo": "spin",
    "tone": "iris"
  },
  {
    "id": "gallery-expand-panels",
    "category": "gallery",
    "name": [
      "展板扩张",
      "Expanding panels"
    ],
    "summary": [
      "选中图片扩展，邻项保留小幅预览。",
      "The selected image expands while neighbors retain small previews."
    ],
    "recipe": [
      "用 flex-grow 在 240 毫秒内调整面板比例，文字在空间足够后淡入；每个面板有可聚焦选择按钮，移动端改成纵向独立卡片。",
      "Animate flex-grow over 240 ms and fade captions in after room is available; give each panel a focusable selection button and use stacked cards on mobile."
    ],
    "demo": "reveal",
    "tone": "sky"
  },
  {
    "id": "gallery-drag-scrub",
    "category": "gallery",
    "name": [
      "拖动浏览",
      "Drag scrub"
    ],
    "summary": [
      "拖动进度条精确浏览长图集。",
      "A draggable scrubber navigates a large image set precisely."
    ],
    "recipe": [
      "把滑块位置映射到有效图片索引，拖动时节流预览并预取相邻图片；提供 range 语义、方向键及当前张数，释放后再加载高分辨率图。",
      "Map scrubber position to a valid index, throttle previews, and prefetch neighbors; expose range semantics, arrow keys, and item position, loading high resolution after release."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "gallery-lightbox-open",
    "category": "gallery",
    "name": [
      "灯箱展开",
      "Lightbox opening"
    ],
    "summary": [
      "缩略图进入可关闭的大图浏览层。",
      "A thumbnail opens into a dismissible large-image viewer."
    ],
    "recipe": [
      "从缩略图矩形过渡到居中大图，底层加遮罩并设为 inert；支持 Escape、关闭按钮和焦点恢复，放大后提供键盘平移而非只用手势。",
      "Transition from thumbnail bounds to a centered large image and make the dimmed background inert; support Escape, close, restored focus, and keyboard panning when zoomed."
    ],
    "demo": "lightbox",
    "tone": "night"
  },
  {
    "id": "gallery-vertical-reel",
    "category": "gallery",
    "name": [
      "纵向图片卷",
      "Vertical reel"
    ],
    "summary": [
      "竖向主图轨道按张吸附。",
      "A vertical image reel snaps from frame to frame."
    ],
    "recipe": [
      "在固定高度内使用原生纵向 scroll snap，图片保持完整内容与固定比例；只在轨道获得焦点时处理方向键，显示当前位置和离开轨道的路径。",
      "Use native vertical scroll snapping in a bounded region with consistent image frames; handle arrow keys only while the reel is focused and show position and a clear exit path."
    ],
    "demo": "carousel",
    "tone": "sand"
  },
  {
    "id": "gallery-grid-focus",
    "category": "gallery",
    "name": [
      "网格聚焦",
      "Grid focus"
    ],
    "summary": [
      "网格中选中项目扩大，其余项目退居次要。",
      "A selected grid item expands while its neighbors recede."
    ],
    "recipe": [
      "通过独立详情层放大选中项目，其他项目只降低透明度；避免改变 DOM 顺序，关闭后恢复原网格位置和触发器焦点。",
      "Enlarge the selected item in a separate detail layer and only dim neighbors; preserve DOM order and restore the original grid position and trigger focus on close."
    ],
    "demo": "focus",
    "tone": "petal"
  },
  {
    "id": "gallery-panorama-loop",
    "category": "gallery",
    "name": [
      "全景缓移",
      "Panorama drift"
    ],
    "summary": [
      "宽幅图片在裁切窗内缓慢横移。",
      "A wide image drifts slowly within a clipped viewing window."
    ],
    "recipe": [
      "使用单张宽图做 transform 平移，在两端停留后反向，不复制内容伪造无缝；提供暂停和手动范围滑块，减少动态时从中间静止展示。",
      "Translate one wide image, pause at each edge, and reverse without duplicating it into a false seamless scene; provide pause and a manual range slider, centering for reduced motion."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "gallery-synced-duet",
    "category": "gallery",
    "name": [
      "双轨同步",
      "Synchronized tracks"
    ],
    "summary": [
      "图片与说明轨道以同一索引切换。",
      "Image and caption tracks change from one shared index."
    ],
    "recipe": [
      "将图片轨道与说明区绑定同一状态，图片水平移动、说明轻微淡入；任一导航都只更新一次索引，读屏仅宣告当前说明和张数。",
      "Bind image and caption tracks to one state, sliding images while gently fading captions; update the index once per navigation and announce only the active caption and position."
    ],
    "demo": "carousel",
    "tone": "mint"
  },
  {
    "id": "gallery-fanned-hand",
    "category": "gallery",
    "name": [
      "扇形卡片",
      "Fanned cards"
    ],
    "summary": [
      "叠放卡片展开成清晰可选的扇面。",
      "Stacked cards open into a clearly selectable fan."
    ],
    "recipe": [
      "按索引设置小角度旋转和横向间距，聚焦某项时将其抬起 8 像素；触屏提供显式展开按钮，展开后保证每个触达区不重叠。",
      "Set a small indexed rotation and horizontal gap, lifting the focused item by 8 px; provide an explicit expand button on touch and keep hit areas from overlapping when open."
    ],
    "demo": "fan",
    "tone": "amber"
  },
  {
    "id": "gallery-timed-progress",
    "category": "gallery",
    "name": [
      "定时图集",
      "Timed image sequence"
    ],
    "summary": [
      "每张图片配进度条，明确下一次切换时机。",
      "Each image has a progress bar indicating the next automatic change."
    ],
    "recipe": [
      "用同一计时状态驱动当前进度与索引，停留至少 5 秒；提供播放暂停、上一张与下一张，切出页面或交互聚焦时暂停并保留剩余时间。",
      "Drive progress and index from the same timer with at least five seconds per image; provide play/pause and navigation, pausing on hidden tabs or focus while preserving remaining time."
    ],
    "demo": "progress",
    "tone": "iris"
  },
  // interaction
  {
    "id": "interaction-toggle-thumb",
    "category": "interaction",
    "name": [
      "开关滑钮",
      "Sliding switch"
    ],
    "summary": [
      "滑钮位置明确对应开关状态。",
      "A thumb position clearly corresponds to switch state."
    ],
    "recipe": [
      "将圆形滑钮在轨道内平移，时长约 160 毫秒；使用原生 checkbox 或 role=switch，同步 checked，等待保存时显示忙碌反馈并处理失败回退。",
      "Translate a round thumb within its track over about 160 ms; use a native checkbox or role=switch with synchronized checked state, busy feedback, and rollback on save failure."
    ],
    "demo": "switch",
    "tone": "mint"
  },
  {
    "id": "interaction-menu-unfold",
    "category": "interaction",
    "name": [
      "菜单展开",
      "Menu unfold"
    ],
    "summary": [
      "菜单从触发点轻微展开并显现选项。",
      "A menu expands gently from its trigger point."
    ],
    "recipe": [
      "将菜单变换原点设在触发边，以 0.98 到 1 的缩放和透明度进入；打开时聚焦首项，支持方向键与 Escape，关闭后恢复触发器焦点。",
      "Set the transform origin at the trigger edge and enter from scale .98 to 1 with opacity; focus the first item, support arrows and Escape, and restore trigger focus."
    ],
    "demo": "menu",
    "tone": "iris"
  },
  {
    "id": "interaction-command-palette",
    "category": "interaction",
    "name": [
      "命令面板",
      "Command palette"
    ],
    "summary": [
      "紧凑面板进入后让搜索立即可用。",
      "A compact palette enters with search immediately available."
    ],
    "recipe": [
      "将面板从上方 8 像素淡入并聚焦搜索框，结果列表单独过渡；支持组合输入、方向键选项和 Escape，异步结果用请求序号避免过期覆盖。",
      "Fade the palette down 8 px and focus its search field while results transition separately; support composition input, option arrows, Escape, and request sequencing against stale results."
    ],
    "demo": "menu",
    "tone": "night"
  },
  {
    "id": "interaction-list-reorder",
    "category": "interaction",
    "name": [
      "列表拖序",
      "List reorder"
    ],
    "summary": [
      "拖动项目时邻项让出准确位置。",
      "Neighboring items make room as a list item is reordered."
    ],
    "recipe": [
      "拖动项用独立浮层，列表保留等高占位，其余项用 FLIP 位移；提供上移下移按钮并宣告新位置，提交失败恢复原顺序。",
      "Render the dragged item on an overlay with an equal-size placeholder and FLIP neighboring items; provide move-up/down controls, announce position, and restore order on save failure."
    ],
    "demo": "slide",
    "tone": "sky"
  },
  {
    "id": "interaction-lane-transfer",
    "category": "interaction",
    "name": [
      "跨栏移动",
      "Lane transfer"
    ],
    "summary": [
      "卡片移入新列时保留来源线索。",
      "A card retains context as it moves to another lane."
    ],
    "recipe": [
      "进入可接收列时只高亮合法落点，放下后动画到最终位置；提供选择目标列的键盘菜单，持久化失败时还原卡片并说明原因。",
      "Highlight only valid targets as a card enters a lane and animate to the final slot after drop; provide a keyboard destination menu and restore the card with feedback if saving fails."
    ],
    "demo": "lanes",
    "tone": "amber"
  },
  {
    "id": "interaction-swipe-actions",
    "category": "interaction",
    "name": [
      "滑出操作",
      "Swipe actions"
    ],
    "summary": [
      "横向轻扫逐步露出行内操作。",
      "A horizontal swipe gradually reveals row actions."
    ],
    "recipe": [
      "仅在横向位移明显大于纵向后锁定手势，限制滑出距离并设置回弹；同样提供可聚焦的更多操作按钮，危险动作仍走确认流程。",
      "Lock the gesture only when horizontal movement clearly exceeds vertical movement, cap travel, and spring back; provide a focusable actions button and retain confirmation for destructive actions."
    ],
    "demo": "slide",
    "tone": "petal"
  },
  {
    "id": "interaction-slider-fill",
    "category": "interaction",
    "name": [
      "滑杆填充",
      "Slider fill"
    ],
    "summary": [
      "轨道填充随数值平滑变化。",
      "A track fill follows a changing value."
    ],
    "recipe": [
      "使用原生 range，把值映射为 CSS 填充百分比；拖动时实时更新但不做滞后动画，按钮或键盘步进可用 120 毫秒过渡，保留单位标签。",
      "Use a native range and map its value to a CSS fill percentage; update directly during drag, allow 120 ms transitions for discrete steps, and retain a labeled unit."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "interaction-rating-stars",
    "category": "interaction",
    "name": [
      "评分点亮",
      "Rating fill"
    ],
    "summary": [
      "星形按当前预览与最终评分逐个亮起。",
      "Stars illuminate for a preview and a committed rating."
    ],
    "recipe": [
      "悬停或方向键预览评分，确认后按 40 毫秒间隔点亮；用单选组表达数值与总分，移出时恢复已提交值，保存失败保留可重试状态。",
      "Preview a score on hover or arrows and illuminate with 40 ms staggering on commit; use radio semantics for score and maximum, restore the saved value on exit, and allow retry on failure."
    ],
    "demo": "glow",
    "tone": "amber"
  },
  {
    "id": "interaction-radial-menu",
    "category": "interaction",
    "name": [
      "径向操作",
      "Radial actions"
    ],
    "summary": [
      "少量操作沿固定半径展开。",
      "A few actions expand along a fixed radius."
    ],
    "recipe": [
      "将 3 到 5 个按钮从中心平移到圆弧位置，保留至少 44 像素触达区；用显式触发按钮开合，按视觉顺序管理焦点并提供常规列表替代。",
      "Translate three to five buttons onto an arc with at least 44 px hit areas; use an explicit toggle, manage focus in visual order, and provide a conventional list alternative."
    ],
    "demo": "menu",
    "tone": "iris"
  },
  {
    "id": "interaction-inline-edit",
    "category": "interaction",
    "name": [
      "就地编辑",
      "Inline edit"
    ],
    "summary": [
      "文字在原位置切换为编辑控件。",
      "Text becomes an editing control in its original location."
    ],
    "recipe": [
      "固定容器尺寸，用短淡入替换只读文本与输入框；切入即聚焦并选择合适文本，提供保存取消，验证失败时保持输入与错误说明。",
      "Preserve container dimensions and briefly crossfade read-only text into an input; focus and select appropriately, provide save/cancel, and retain input plus error feedback on validation failure."
    ],
    "demo": "morph",
    "tone": "sand"
  },
  {
    "id": "interaction-optimistic-reaction",
    "category": "interaction",
    "name": [
      "即时回应",
      "Optimistic reaction"
    ],
    "summary": [
      "回应计数先及时反馈，再确认服务端结果。",
      "A reaction count responds promptly before server confirmation."
    ],
    "recipe": [
      "点击后只对当前用户的反应图标做一次弹跳并更新临时计数，禁重复请求；服务器失败时撤回计数并显示重试，不能只靠动画表示成功。",
      "Pulse only the current user's reaction icon and update a provisional count while blocking duplicates; roll back with retry feedback on server failure rather than implying success through motion alone."
    ],
    "demo": "spring",
    "tone": "petal"
  },
  {
    "id": "interaction-number-stepper",
    "category": "interaction",
    "name": [
      "数值步进",
      "Number stepper"
    ],
    "summary": [
      "数字沿增减方向短距离切换。",
      "Digits move briefly in the direction of increase or decrease."
    ],
    "recipe": [
      "增加时新值从下方 6 像素进入，减少时方向相反；保持等宽数字，处理上下限与长按节流，读屏合并快速连续的数值公告。",
      "Bring increments in from 6 px below and reverse for decrements; use tabular figures, enforce bounds, throttle holds, and coalesce rapid value announcements."
    ],
    "demo": "type",
    "tone": "sky"
  },
  {
    "id": "interaction-pull-refresh",
    "category": "interaction",
    "name": [
      "下拉刷新",
      "Pull to refresh"
    ],
    "summary": [
      "拉动距离逐渐转换为刷新进度。",
      "Pull distance progressively communicates the refresh threshold."
    ],
    "recipe": [
      "只在滚动容器到顶时接受下拉，进度达到阈值后释放才发起请求；保留常规刷新按钮，网络结束后回收指示器并宣告结果。",
      "Accept a pull only at the scroll container top and start a request only after release beyond the threshold; retain a refresh button, retract the indicator after completion, and announce the result."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "interaction-dropzone",
    "category": "interaction",
    "name": [
      "拖入上传",
      "Dropzone response"
    ],
    "summary": [
      "合法文件进入时上传区域轻微扩张。",
      "A dropzone expands subtly when a valid file enters."
    ],
    "recipe": [
      "用 dragenter 计数避免子元素切换引起闪烁，合法文件进入后显示边框与 1.01 倍缩放；保留文件选择按钮，上传前校验类型大小并展示错误。",
      "Count dragenter depth to prevent child-boundary flicker, then show a border and scale 1.01 for valid files; retain a file picker, validate type and size, and show errors before upload."
    ],
    "demo": "reveal",
    "tone": "sky"
  },
  {
    "id": "interaction-field-error",
    "category": "interaction",
    "name": [
      "字段轻振",
      "Field error nudge"
    ],
    "summary": [
      "短暂位移把注意力带到具体错误。",
      "A brief nudge draws attention to a specific error."
    ],
    "recipe": [
      "提交校验失败后仅让首个错误字段横移正负 3 像素一次；同时显示文字错误、设置 aria-invalid 和关联描述，减少动态时只显示静态强调。",
      "After failed validation, nudge only the first invalid field by ±3 px once; show text, aria-invalid, and a linked description, using static emphasis for reduced motion."
    ],
    "demo": "wave",
    "tone": "petal"
  },
  {
    "id": "interaction-bulk-selection",
    "category": "interaction",
    "name": [
      "批量选中",
      "Bulk selection"
    ],
    "summary": [
      "选择状态与操作栏协调出现。",
      "Selection state and the bulk action bar appear together."
    ],
    "recipe": [
      "首项选中时在预留区域淡入操作栏，计数随实际选择更新；三态全选使用 indeterminate，清空后焦点留在原控件，避免操作栏推挤列表。",
      "Fade a toolbar into reserved space on the first selection and derive its count from actual state; use indeterminate for partial selection, retain focus on clear, and avoid shifting the list."
    ],
    "demo": "reveal",
    "tone": "iris"
  },
  {
    "id": "interaction-search-expand",
    "category": "interaction",
    "name": [
      "搜索舒展",
      "Expanding search"
    ],
    "summary": [
      "紧凑搜索入口平稳展开成输入框。",
      "A compact search control expands into an input."
    ],
    "recipe": [
      "在布局允许的固定槽位内扩展搜索框宽度，结束后聚焦输入；Escape 清空或收起的规则保持一致，已有输入时不因失焦自动丢失内容。",
      "Expand the search field within a reserved slot and focus it once ready; keep Escape behavior consistent and do not discard existing text merely because focus leaves."
    ],
    "demo": "morph",
    "tone": "sand"
  },
  // scroll
  {
    "id": "scroll-reading-progress",
    "category": "scroll",
    "name": [
      "阅读进度",
      "Reading progress"
    ],
    "summary": [
      "顶部细线对应真实正文阅读位置。",
      "A thin top line reflects actual progress through an article."
    ],
    "recipe": [
      "以正文起止位置计算进度并夹紧到 0 到 1，优先使用滚动驱动动画；不把整站页脚算进正文，提供静态章节结构辅助定位。",
      "Calculate clamped progress between article boundaries, preferring scroll-driven animation; exclude unrelated page footers and provide a static chapter structure for orientation."
    ],
    "demo": "progress",
    "tone": "iris"
  },
  {
    "id": "scroll-stagger-reveal",
    "category": "scroll",
    "name": [
      "分组入场",
      "Grouped entrance"
    ],
    "summary": [
      "内容组进入视窗后短距离依次显现。",
      "Content groups reveal in a short sequence upon entering view."
    ],
    "recipe": [
      "用 IntersectionObserver 在 15% 可见时触发一次，组内错开 40 毫秒、位移不超过 16 像素；无脚本和减少动态时内容默认可见。",
      "Trigger once at 15% visibility with IntersectionObserver, staggering by 40 ms and traveling no more than 16 px; show all content by default without scripts or for reduced motion."
    ],
    "demo": "reveal",
    "tone": "mint"
  },
  {
    "id": "scroll-sticky-stack",
    "category": "scroll",
    "name": [
      "粘性卡叠",
      "Sticky card stack"
    ],
    "summary": [
      "后续卡片覆盖前项，形成段落层次。",
      "Later cards cover earlier ones to create section depth."
    ],
    "recipe": [
      "每张卡片设置独立 sticky 顶距，上一项只缩至 0.97；避免卡片高于可用视窗，窄屏和减少动态时改用自然文档流。",
      "Give cards separate sticky offsets and scale previous cards no smaller than .97; avoid cards taller than the available viewport and use normal flow on narrow screens or reduced motion."
    ],
    "demo": "sticky",
    "tone": "sand"
  },
  {
    "id": "scroll-image-parallax",
    "category": "scroll",
    "name": [
      "图片缓差",
      "Image parallax"
    ],
    "summary": [
      "图片在固定裁切容器内轻微错速移动。",
      "An image moves slightly within a fixed clipped frame."
    ],
    "recipe": [
      "预留图片容器比例，图片放大到 1.1 并在正负 5% 范围平移；不移动正文，不绑定页面滚动速度，减少动态时居中静止。",
      "Reserve the frame ratio, scale the image to 1.1, and translate within ±5%; keep text still, preserve native scrolling, and center the image for reduced motion."
    ],
    "demo": "scroll",
    "tone": "sky"
  },
  {
    "id": "scroll-horizontal-chapter",
    "category": "scroll",
    "name": [
      "横向章节",
      "Horizontal chapter"
    ],
    "summary": [
      "一段纵向滚动映射到短横向展示。",
      "A vertical scroll segment maps to a short horizontal presentation."
    ],
    "recipe": [
      "只在桌面且内容适合时固定章节容器，将段内滚动映射为横向 transform；明确入口与出口，提供常规横向滚动及垂直移动端布局。",
      "Pin a chapter only on suitable desktop layouts and map its local progress to horizontal transform; provide clear boundaries, ordinary horizontal scrolling, and a vertical mobile layout."
    ],
    "demo": "carousel",
    "tone": "iris"
  },
  {
    "id": "scroll-sticky-story",
    "category": "scroll",
    "name": [
      "图文逐幕",
      "Sticky story steps"
    ],
    "summary": [
      "文字步骤滚动时切换旁侧固定图示。",
      "Scrolling text steps update an adjacent sticky illustration."
    ],
    "recipe": [
      "让图示 sticky、正文自然滚动，用观察器选择接近视窗中线的步骤；图示轻淡入，文本完整留在 DOM，图示切换不抢焦点也不反复读出。",
      "Keep the illustration sticky while text flows and select the step nearest the viewport midpoint; gently fade visuals, retain full text in DOM, and avoid focus moves or repeated announcements."
    ],
    "demo": "reveal",
    "tone": "amber"
  },
  {
    "id": "scroll-header-retreat",
    "category": "scroll",
    "name": [
      "导航收放",
      "Retreating header"
    ],
    "summary": [
      "向下阅读时导航收起，向上时出现。",
      "The header retreats while reading down and returns on upward intent."
    ],
    "recipe": [
      "累积至少 24 像素方向位移再隐藏或显示导航，页面顶部始终显示；导航内有焦点或菜单展开时保持可见，使用 transform 避免正文跳动。",
      "Require at least 24 px of directional travel before toggling the header and keep it visible at the top; retain it during focus or open menus and use transforms to avoid layout shifts."
    ],
    "demo": "slide",
    "tone": "night"
  },
  {
    "id": "scroll-anchor-travel",
    "category": "scroll",
    "name": [
      "锚点平移",
      "Anchor travel"
    ],
    "summary": [
      "章节链接平滑定位到真实标题。",
      "Chapter links travel smoothly to real headings."
    ],
    "recipe": [
      "使用原生锚点与 scroll-margin-top 避开固定导航，仅在允许动态时启用平滑滚动；更新 URL，滚动结束后将焦点移到目标标题。",
      "Use native anchors and scroll-margin-top to clear the fixed header, enabling smooth scrolling only when appropriate; update the URL and focus the target heading after navigation."
    ],
    "demo": "scroll",
    "tone": "sky"
  },
  {
    "id": "scroll-snap-sections",
    "category": "scroll",
    "name": [
      "分屏吸附",
      "Section snapping"
    ],
    "summary": [
      "独立展示段落在合适位置轻吸附。",
      "Presentation sections settle at suitable scroll positions."
    ],
    "recipe": [
      "使用 scroll-snap-type: y proximity，段落高度由内容决定而非强制 100vh；允许长段自然阅读，保留滚动条与键盘导航，触屏可关闭吸附。",
      "Use y proximity snapping with content-driven section heights instead of forcing 100vh; allow long sections to read normally, retain scrollbars and keyboard navigation, and permit touch opt-out."
    ],
    "demo": "scroll",
    "tone": "mint"
  },
  {
    "id": "scroll-svg-path",
    "category": "scroll",
    "name": [
      "路径描行",
      "Scroll-drawn path"
    ],
    "summary": [
      "连接章节的线条随阅读进度绘出。",
      "A connecting path draws as reading advances."
    ],
    "recipe": [
      "测量 SVG 路径长度，把段落局部进度映射到 stroke-dashoffset；节点与说明保持静态可见，减少动态时直接显示整条路径。",
      "Measure the SVG path and map local section progress to stroke-dashoffset; keep nodes and captions statically visible and show the full path for reduced motion."
    ],
    "demo": "progress",
    "tone": "iris"
  },
  {
    "id": "scroll-chart-build",
    "category": "scroll",
    "name": [
      "图表入场",
      "Chart entrance"
    ],
    "summary": [
      "图表首次进入时渐进呈现真实数据。",
      "A chart progressively reveals real data on first entry."
    ],
    "recipe": [
      "柱形从零基线扩展到真实比例，坐标轴与单位立即可见，总时长 500 毫秒内；提供静态数据表，后续滚动不重播或重置数值。",
      "Grow bars from the zero baseline to actual proportions within 500 ms while axes and units stay visible; provide a static data table and avoid replay or value resets on later scrolls."
    ],
    "demo": "progress",
    "tone": "amber"
  },
  {
    "id": "scroll-curtain-image",
    "category": "scroll",
    "name": [
      "图片卷帘",
      "Image curtain"
    ],
    "summary": [
      "遮罩随段落滚动揭开完整图片。",
      "A mask reveals an image as its section scrolls through view."
    ],
    "recipe": [
      "把局部滚动进度映射到 inset 裁切，图片本身保持固定；在段落离开前完整展示，重要信息需有可读文字，减少动态时去除遮罩。",
      "Map local scroll progress to an inset clip while the image stays still; complete the reveal before the section exits, provide important information in text, and remove the mask for reduced motion."
    ],
    "demo": "reveal",
    "tone": "petal"
  },
  {
    "id": "scroll-section-marker",
    "category": "scroll",
    "name": [
      "章节游标",
      "Section marker"
    ],
    "summary": [
      "目录游标平滑跟随当前章节。",
      "A table-of-contents marker follows the current section."
    ],
    "recipe": [
      "用 IntersectionObserver 与标题位置确定当前章节，游标只在目录内移动；同步 aria-current，用户点击优先，避免在边界来回抖动。",
      "Determine the active section from heading positions and IntersectionObserver, moving the marker only within the contents list; synchronize aria-current, prioritize clicks, and avoid boundary jitter."
    ],
    "demo": "slide",
    "tone": "sand"
  },
  {
    "id": "scroll-hero-settle",
    "category": "scroll",
    "name": [
      "首屏收束",
      "Hero settling"
    ],
    "summary": [
      "首屏封面随滚动轻微缩回到正文框架。",
      "A hero cover gently settles into the article frame while scrolling."
    ],
    "recipe": [
      "在首屏前半段把封面 scale 从 1.04 映射到 1，同时收拢圆角；正文布局始终稳定，避免固定全屏导致滚动受阻，减少动态时用最终形态。",
      "Map scale from 1.04 to 1 and settle corner radii during the first half-screen; keep article layout stable, avoid obstructive full-screen pinning, and use the final state for reduced motion."
    ],
    "demo": "hero",
    "tone": "night"
  },
  {
    "id": "scroll-timeline-growth",
    "category": "scroll",
    "name": [
      "时间轴生长",
      "Timeline growth"
    ],
    "summary": [
      "阅读进度逐段点亮时间轴连线。",
      "Reading progressively illuminates a timeline connector."
    ],
    "recipe": [
      "将线条增长限制在时间轴容器内，经过节点时更新其视觉强调；时间、标题和内容从开始完整可读，当前节点不用频繁 live 公告。",
      "Constrain connector growth to the timeline and emphasize each node as it is passed; keep dates, headings, and content readable from the start without frequent live announcements."
    ],
    "demo": "progress",
    "tone": "mint"
  },
  {
    "id": "scroll-direction-ticker",
    "category": "scroll",
    "name": [
      "方向词带",
      "Directional ticker"
    ],
    "summary": [
      "装饰词带温和回应滚动方向。",
      "A decorative text belt responds gently to scroll direction."
    ],
    "recipe": [
      "平滑滚动速度后仅在每秒 10 到 40 像素内调整词带速度，方向改变时缓动过渡；提供暂停，正文不随词带移动，停止滚动后回到低速或静止。",
      "Smooth scroll velocity and limit belt speed to 10–40 px per second, easing direction changes; provide pause, keep body text still, and settle to slow or still when scrolling stops."
    ],
    "demo": "slide",
    "tone": "iris"
  },
  {
    "id": "scroll-footer-uncover",
    "category": "scroll",
    "name": [
      "页尾显露",
      "Footer uncover"
    ],
    "summary": [
      "正文结束后自然露出页尾区域。",
      "The footer is naturally uncovered as the main content ends."
    ],
    "recipe": [
      "将页尾放在正文之后并用局部裁切形成揭露感，保留真实文档高度；页尾链接始终能通过键盘访问，避免负层级让内容不可点击。",
      "Place the footer after main content and use local clipping for an uncover effect while retaining real document height; keep footer links keyboard-accessible and avoid negative stacking that blocks clicks."
    ],
    "demo": "reveal",
    "tone": "sand"
  },
];
