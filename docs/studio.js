const STORE = 'interface-fieldbook.studio.v1';
const TYPES = ['hero', 'features', 'metrics', 'quote', 'cta', 'footer'];
const TONES = ['paper', 'lavender', 'ink', 'mint', 'peach'];
const clone = value => JSON.parse(JSON.stringify(value));
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const uid = () => globalThis.crypto?.randomUUID?.() || `layer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function mountStudio(root, options = {}) {
  const { entries = [], lang = 0, onClose = () => {}, notify = () => {}, copy, initialIdeas = [] } = options;
  const en = lang === 1;
  const t = (zh, english) => en ? english : zh;
  const local = value => Array.isArray(value) ? value[lang] || value[0] : value || '';
  const labels = {hero:t('开场 / Hero','Opening / Hero'), features:t('内容网格','Feature grid'), metrics:t('数据与成效','Numbers & impact'), quote:t('引言与评价','Quote & story'), cta:t('行动邀请','Call to action'), footer:t('页脚','Footer')};
  let selection = null, preview = false, panel = 'canvas', sideTab = 'layers', query = '', dragged = null, fit = true, destroyed = false;
  let undo = [], redo = [], saved = true;
  const observers = [];
  const makeLayer = (type = 'hero', overrides = {}) => ({
    id: uid(), type, entryId: '', title: type === 'hero' ? t('让好想法，\n有一个好开场。','A good place\nfor your next idea.') : type === 'features' ? t('从细节开始，\n建立独特体验。','Thoughtful details.\nA distinct experience.') : type === 'metrics' ? t('让进展清晰可见。','Make progress visible.') : type === 'quote' ? t('“真正出色的界面，让每一步都恰到好处。”','“Great interfaces make every step feel considered.”') : type === 'cta' ? t('下一步，\n从这里出发。','Your next chapter\nstarts here.') : t('把想法变成界面。','Turn ideas into interfaces.'),
    eyebrow: type === 'hero' ? 'A NEW PERSPECTIVE' : type === 'quote' ? 'WORDS TO REMEMBER' : 'THE DETAILS MATTER',
    body: t('为值得被看见的想法，留出清晰、从容的空间。用有意义的内容和恰到好处的细节，讲述你的故事。','Make room for ideas worth seeing. Tell your story with meaningful content and carefully considered details.'),
    button: t('开始探索','Start exploring'), align:'left', tone:type === 'hero' ? 'lavender' : type === 'cta' ? 'ink' : 'paper', padding:64, hidden:false, ...overrides
  });
  const blankState = () => ({version:1, title:t('未命名的好想法','An untitled good idea'), viewport:'desktop', layers:[makeLayer('hero'), makeLayer('features', {tone:'paper'}), makeLayer('cta', {padding:48})]});
  function normalize(raw) {
    if (!raw || raw.version !== 1 || !Array.isArray(raw.layers) || raw.layers.length > 80) throw new Error('Invalid project');
    return {version:1, title:String(raw.title || t('未命名项目','Untitled project')).slice(0, 120), viewport:['desktop','tablet','mobile'].includes(raw.viewport) ? raw.viewport : 'desktop', layers:raw.layers.map(item => {
      if (!item || !TYPES.includes(item.type)) throw new Error('Invalid layer');
      return {id:uid(), type:item.type, entryId:String(item.entryId || '').slice(0,160), title:String(item.title || '').slice(0,1200), eyebrow:String(item.eyebrow || '').slice(0,150), body:String(item.body || '').slice(0,3000), button:String(item.button || '').slice(0,120), align:item.align === 'center' ? 'center' : 'left', tone:TONES.includes(item.tone) ? item.tone : 'paper', padding:Math.min(120,Math.max(24,Number(item.padding) || 64)), hidden:!!item.hidden};
    })};
  }
  let state;
  try { const stored = localStorage.getItem(STORE); state = stored ? normalize(JSON.parse(stored)) : blankState(); } catch { state = blankState(); }
  function entryLayer(entry) {
    const text = `${entry.id} ${entry.category} ${local(entry.name)} ${entry.demo}`.toLowerCase();
    const type = /footer|页脚/.test(text) ? 'footer' : /testimonial|quote|评价|引言/.test(text) ? 'quote' : /stat|metric|dashboard|数据|指标/.test(text) ? 'metrics' : /hero|landing|首屏/.test(text) ? 'hero' : /cta|call.to|行动/.test(text) ? 'cta' : 'features';
    return makeLayer(type, {entryId:entry.id, title:local(entry.name), body:local(entry.summary) || local(entry.recipe), eyebrow:typeof entry.category === 'string' ? entry.category.toUpperCase() : 'FIELDBOOK STUDY'});
  }
  function addIdeas(ids, initial = false) {
    const found = ids.map(id => entries.find(entry => entry.id === id)).filter(Boolean).filter(entry => !initial || !state.layers.some(layer => layer.entryId === entry.id));
    if (!found.length) return;
    if (state.layers.length + found.length > 80) return notify(t('每个项目最多容纳 80 个图层','A project can contain up to 80 layers'));
    if (!initial) snapshot();
    const layers = found.map(entryLayer);
    state.layers.push(...layers); selection = layers[0].id;
    if (!initial) { save(); render(); notify(t(`已加入 ${layers.length} 个灵感区块`,`Added ${layers.length} idea blocks`)); }
  }
  addIdeas(initialIdeas, true);
  selection ||= state.layers[0]?.id;
  function snapshot() { undo.push(clone(state)); if (undo.length > 60) undo.shift(); redo = []; }
  function save() { try {localStorage.setItem(STORE, JSON.stringify(state)); saved = true;} catch { saved = false; } }
  function commit(fn) { snapshot(); fn(); save(); render(); }
  function current() { return state.layers.find(layer => layer.id === selection); }
  function move(id, delta) { const index = state.layers.findIndex(layer => layer.id === id), next = index + delta; if (index < 0 || next < 0 || next >= state.layers.length) return; commit(() => { const [layer] = state.layers.splice(index,1); state.layers.splice(next,0,layer); }); }
  function button(action, text, extra = '') {return `<button type="button" data-studio-action="${action}" ${extra}>${text}</button>`;}
  function download(content, type, ext) {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const link = document.createElement('a'); link.href = url; link.download = `${(state.title || 'fieldbook').replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,60)}.${ext}`; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
  }
  function prompt() {
    const width = {desktop:1120, tablet:768, mobile:390}[state.viewport];
    const intro = t(`请构建一个响应式页面，项目名称：「${state.title}」。\n参考画布宽度 ${width}px，兼容桌面、平板与手机。采用清晰的语义结构、可访问交互，并支持深浅主题。\n视觉方向：编辑式留白、系统字体、细线边框、柔和纸色与电光淡紫强调色。\n按下列顺序实现页面区块：`,`Build a responsive page titled “${state.title}”.\nReference canvas: ${width}px wide; adapt for desktop, tablet and mobile. Use semantic markup, accessible interactions, and light/dark support.\nVisual direction: editorial spacing, system typography, fine borders, paper surfaces, electric lavender accents.\nBuild the following sections in order:`);
    return intro + '\n\n' + state.layers.filter(layer => !layer.hidden).map((layer,index) => {
      const entry = entries.find(item => item.id === layer.entryId);
      return `${index+1}. ${labels[layer.type]}\n${t('标题','Heading')}: ${layer.title}\n${t('上标','Eyebrow')}: ${layer.eyebrow}\n${t('正文','Body')}: ${layer.body}\n${t('按钮','Action')}: ${layer.button}\n${t('布局','Layout')}: ${layer.align}, ${layer.padding}px padding, ${layer.tone}${entry ? `\n${t('灵感参考','Inspiration')}: ${local(entry.name)}\n${local(entry.recipe)}` : ''}`;
    }).join('\n\n');
  }
  function layerMarkup(layer, index) {
    const title = `<h2 data-studio-edit="title" ${!preview ? 'contenteditable="true" spellcheck="false"' : ''}>${esc(layer.title)}</h2>`;
    const eyebrow = `<div class="ifs-eyebrow" data-studio-edit="eyebrow" ${!preview ? 'contenteditable="true" spellcheck="false"' : ''}>${esc(layer.eyebrow)}</div>`;
    const body = `<p class="ifs-copy" data-studio-edit="body" ${!preview ? 'contenteditable="true" spellcheck="false"' : ''}>${esc(layer.body)}</p>`;
    const action = `<span class="ifs-canvas-button">${esc(layer.button)} <span aria-hidden="true">↗</span></span>`;
    let inner;
    if (layer.type === 'hero') inner = `<div class="ifs-hero-text">${eyebrow}${title}${body}${action}</div><div class="ifs-art" aria-hidden="true"><span class="ifs-art-orbit"></span><span class="ifs-art-block"></span><span class="ifs-art-disc"></span><span class="ifs-art-note">IDEA<br>IN MOTION <i>↗</i></span><span class="ifs-art-caption">FIG. 01 — A NEW POSSIBILITY</span></div>`;
    else if (layer.type === 'features') inner = `${eyebrow}${title}${body}<div class="ifs-feature-grid">${[t('清晰的起点','A clear beginning'),t('恰好的细节','Considered details'),t('完整的体验','A complete experience')].map((name,i)=>`<div class="ifs-feature"><span class="ifs-feature-icon">${['↗','◈','◎'][i]}</span><h3>${name}</h3><p>${t('每一个选择，都服务于更好的体验。','Every choice serves a better experience.')}</p><span class="ifs-feature-number">0${i+1}</span></div>`).join('')}</div>`;
    else if (layer.type === 'metrics') inner = `${eyebrow}${title}${body}<div class="ifs-metrics">${[['98%',t('满意的声音','Positive feedback')],['2.4×',t('更好的效率','Better efficiency')],['12k',t('新的可能','New possibilities')]].map(([n,l])=>`<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div><div class="ifs-example-label">${t('示例数据 · 请替换为真实内容','Sample figures · Replace with your own data')}</div>`;
    else if (layer.type === 'quote') inner = `${eyebrow}<div class="ifs-quote-mark" aria-hidden="true">“</div>${title}${body}<div class="ifs-quote-author"><span>F</span><div><strong>${t('一位好奇的创造者','A curious creator')}</strong><small>FIELDBOOK COMMUNITY</small></div></div>`;
    else if (layer.type === 'cta') inner = `<div>${eyebrow}${title}${body}</div>${action}`;
    else inner = `<div><div class="ifs-footer-brand">f<span>↗</span></div>${title}${body}</div><div class="ifs-footer-meta">INTERFACE FIELDBOOK<br><span>${t('为下一个好想法而作','Made for the next good idea')}</span></div>`;
    return `<section class="ifs-layer ifs-type-${layer.type} ifs-tone-${layer.tone} ${selection === layer.id && !preview ? 'is-selected' : ''} ${layer.hidden ? 'is-hidden-layer' : ''}" data-layer-id="${esc(layer.id)}" data-align="${layer.align}" style="--layer-padding:${layer.padding}px" aria-label="${esc(labels[layer.type])}">${!preview ? `<span class="ifs-layer-tag">${String(index+1).padStart(2,'0')} · ${labels[layer.type]}${layer.hidden ? t(' · 已隐藏',' · Hidden') : ''}</span>` : ''}${inner}</section>`;
  }
  function libraryMarkup() {
    const filtered = entries.filter(entry => `${local(entry.name)} ${local(entry.summary)} ${entry.category}`.toLowerCase().includes(query.toLowerCase())).slice(0,60);
    return `<div class="ifs-library-search"><input type="search" data-studio-search value="${esc(query)}" placeholder="${t('查找灵感区块…','Find an idea…')}" aria-label="${t('查找灵感区块','Find idea blocks')}"></div><div class="ifs-library-list">${filtered.length ? filtered.map(entry => `<button type="button" class="ifs-library-entry" data-studio-action="add-entry" data-entry-id="${esc(entry.id)}"><span class="ifs-entry-symbol" aria-hidden="true">${['▤','◈','◫','◎'][String(entry.id).length%4]}</span><span><strong>${esc(local(entry.name))}</strong><small>${esc(typeof entry.category === 'string' ? entry.category : '')}</small></span><span aria-hidden="true">＋</span></button>`).join('') : `<p class="ifs-empty-note">${t('没有匹配的灵感','No matching ideas')}</p>`}</div>`;
  }
  function layersMarkup() {
    return `<div class="ifs-panel-heading"><span>${t('页面结构','PAGE STRUCTURE')}</span><span>${String(state.layers.length).padStart(2,'0')}</span></div><div class="ifs-layer-list">${state.layers.map((layer,index)=>`<div class="ifs-layer-row ${selection === layer.id ? 'is-active' : ''} ${layer.hidden ? 'is-muted' : ''}" draggable="true" data-drag-layer="${esc(layer.id)}"><span class="ifs-drag-grip" aria-hidden="true">⠿</span><button type="button" data-studio-action="select" data-id="${esc(layer.id)}" aria-pressed="${selection === layer.id}"><span class="ifs-row-index">${String(index+1).padStart(2,'0')}</span><span><strong>${esc(layer.title.split('\n')[0].slice(0,35) || labels[layer.type])}</strong><small>${labels[layer.type]}</small></span></button><button type="button" class="ifs-eye" data-studio-action="visibility" data-id="${esc(layer.id)}" aria-label="${layer.hidden ? t('显示图层','Show layer') : t('隐藏图层','Hide layer')}">${layer.hidden ? '◌' : '◉'}</button></div>`).join('')}</div><div class="ifs-add-block"><label for="ifs-add-type">${t('添加基础区块','ADD A SECTION')}</label><div><select id="ifs-add-type" data-studio-add-type>${TYPES.map(type=>`<option value="${type}">${labels[type]}</option>`).join('')}</select>${button('add-basic','＋',`aria-label="${t('添加区块','Add section')}"`)}</div></div><p class="ifs-panel-tip">${t('拖动排序 · 点击画布直接编辑文字','Drag to reorder · Edit text directly on canvas')}</p>`;
  }
  function inspectorMarkup() {
    const layer = current();
    if (!layer) return `<div class="ifs-inspector-empty"><span>↖</span><h3>${t('从一个区块开始','Start with a section')}</h3><p>${t('添加或选择图层，调整每一处细节。','Add or select a layer to shape the details.')}</p></div>`;
    const index = state.layers.indexOf(layer);
    return `<div class="ifs-panel-heading"><span>${t('区块属性','SECTION PROPERTIES')}</span><span>${String(index+1).padStart(2,'0')}</span></div><div class="ifs-inspector-body"><div class="ifs-inspector-title"><span>${labels[layer.type]}</span><div>${button('move-up','↑',`aria-label="${t('上移','Move up')}" ${index === 0 ? 'disabled' : ''}`)}${button('move-down','↓',`aria-label="${t('下移','Move down')}" ${index === state.layers.length-1 ? 'disabled' : ''}`)}</div></div><label class="ifs-field">${t('上标','Eyebrow')}<input data-layer-field="eyebrow" value="${esc(layer.eyebrow)}" maxlength="150"></label><label class="ifs-field">${t('标题','Heading')}<textarea data-layer-field="title" rows="3" maxlength="1200">${esc(layer.title)}</textarea></label><label class="ifs-field">${t('正文','Body')}<textarea data-layer-field="body" rows="4" maxlength="3000">${esc(layer.body)}</textarea></label><label class="ifs-field">${t('行动文案','Action text')}<input data-layer-field="button" value="${esc(layer.button)}" maxlength="120"></label><div class="ifs-inspector-rule"></div><label class="ifs-field">${t('区块类型','Section type')}<select data-layer-field="type">${TYPES.map(type=>`<option value="${type}" ${type === layer.type ? 'selected' : ''}>${labels[type]}</option>`).join('')}</select></label><fieldset class="ifs-tone-field"><legend>${t('色彩气氛','Color atmosphere')}</legend><div class="ifs-swatches">${TONES.map(tone=>`<button type="button" class="ifs-swatch ifs-tone-${tone} ${layer.tone === tone ? 'is-active' : ''}" data-studio-action="tone" data-tone="${tone}" aria-label="${tone}" aria-pressed="${layer.tone === tone}">${layer.tone === tone ? '✓' : ''}</button>`).join('')}</div></fieldset><div class="ifs-field-row"><label class="ifs-field">${t('对齐','Alignment')}<select data-layer-field="align"><option value="left" ${layer.align === 'left' ? 'selected' : ''}>${t('左对齐','Left')}</option><option value="center" ${layer.align === 'center' ? 'selected' : ''}>${t('居中','Center')}</option></select></label><label class="ifs-field">${t('留白','Padding')}<select data-layer-field="padding">${[24,32,48,64,80,96,120].map(n=>`<option value="${n}" ${Number(layer.padding) === n ? 'selected' : ''}>${n}px</option>`).join('')}</select></label></div>${layer.entryId ? `<div class="ifs-source-note">${t('灵感来源','Inspired by')}<strong>${esc(local(entries.find(e=>e.id === layer.entryId)?.name) || layer.entryId)}</strong></div>` : ''}<div class="ifs-layer-actions">${button('duplicate',t('复制图层','Duplicate'))}${button('delete',t('移除图层','Remove'),'class="ifs-danger"')}</div><p class="ifs-key-tip">⌘ / Ctrl Z · ${t('撤销','Undo')}<br>Alt ↑ ↓ · ${t('调整顺序','Reorder')}</p></div>`;
  }
  function render() {
    if (destroyed) return;
    root.classList.add('ifb-studio'); root.dataset.studioPanel = panel; root.classList.toggle('ifs-previewing', preview);
    root.innerHTML = `<div class="ifs-studio-top"><div class="ifs-studio-identity">${button('close','←',`class="ifs-back" aria-label="${t('返回图鉴','Back to fieldbook')}"`)}<div><span class="ifs-studio-kicker">FIELDBOOK / STUDIO</span><h1>${t('组合工作台','Composition studio')}<span class="ifs-beta">BETA</span></h1></div></div><div class="ifs-project-name"><input data-project-title value="${esc(state.title)}" maxlength="120" aria-label="${t('项目名称','Project name')}"><span class="ifs-save-state ${saved ? '' : 'has-error'}">${saved ? t('● 已保存到此浏览器','● Saved in this browser') : t('○ 浏览器存储不可用，请导出项目','○ Storage unavailable · Export your project')}</span></div><div class="ifs-top-actions"><div class="ifs-history-actions">${button('undo','↶',`aria-label="${t('撤销','Undo')}" title="${t('撤销','Undo')} (⌘Z)" ${undo.length ? '' : 'disabled'}`)}${button('redo','↷',`aria-label="${t('重做','Redo')}" title="${t('重做','Redo')} (⇧⌘Z)" ${redo.length ? '' : 'disabled'}`)}</div>${button('preview',preview ? t('返回编辑','Back to edit') : t('预览','Preview'),'class="ifs-secondary"')}${button('prompt',t('复制构建提示词 ↗','Copy build prompt ↗'),'class="ifs-primary"')}</div></div><div class="ifs-workspace-toolbar"><div class="ifs-template-picker"><label for="ifs-template">${t('起点','START WITH')}</label><select id="ifs-template" data-studio-template><option value="">${t('选择起始模板','Choose a starter')}</option><option value="landing">${t('产品发布页','Product launch')}</option><option value="portfolio">${t('个人作品集','Personal portfolio')}</option><option value="story">${t('品牌故事页','Brand story')}</option><option value="blank">${t('空白画布','Blank canvas')}</option></select></div><div class="ifs-viewport-picker" role="group" aria-label="${t('画布宽度','Canvas width')}">${[['desktop','▱','1120'],['tablet','▯','768'],['mobile','▯','390']].map(([id,icon,width])=>button('viewport',`<span aria-hidden="true">${icon}</span> ${width}`,`data-viewport="${id}" aria-label="${id} ${width}px" aria-pressed="${state.viewport === id}" class="${state.viewport === id ? 'is-active' : ''}"`)).join('')}</div><div class="ifs-file-actions">${button('import',t('导入','Import'))}${button('export',t('项目 JSON','Project JSON'))}${button('image',t('预览 SVG ↗','Preview SVG ↗'))}</div></div><nav class="ifs-mobile-tabs" aria-label="${t('工作区域','Workspace panels')}">${[['library',t('图层与灵感','Layers & ideas')],['canvas',t('画布','Canvas')],['inspector',t('属性','Properties')]].map(([id,label])=>button('panel',label,`data-panel="${id}" aria-pressed="${panel === id}"`)).join('')}</nav><div class="ifs-workspace"><aside class="ifs-left-panel"><div class="ifs-side-tabs">${button('side-layers',t('图层','Layers'),`aria-pressed="${sideTab === 'layers'}"`)}${button('side-library',t('灵感库','Idea library'),`aria-pressed="${sideTab === 'library'}"`)}</div><div class="ifs-side-content">${sideTab === 'layers' ? layersMarkup() : libraryMarkup()}</div></aside><div class="ifs-canvas-column"><div class="ifs-canvas-meta"><span>${preview ? t('页面预览','PAGE PREVIEW') : t('你的下一个好想法','YOUR NEXT GOOD IDEA')}</span>${button('fit',fit ? t('适应画布 ⤢','Fit canvas ⤢') : '100% ⤢',`aria-label="${t('切换画布缩放','Toggle canvas scaling')}"`)}</div><div class="ifs-canvas-scroll"><div class="ifs-canvas-stage"><div class="ifs-canvas-size"><div class="ifs-canvas" data-size="${state.viewport}">${state.layers.length ? state.layers.filter(layer=>!preview || !layer.hidden).map(layer=>layerMarkup(layer,state.layers.indexOf(layer))).join('') : `<div class="ifs-blank-canvas"><span>＋</span><h2>${t('为好想法留一张白纸','A blank page for a good idea')}</h2><p>${t('从模板开始，或从左侧添加一个区块。','Start with a template, or add a section from the left.')}</p>${button('add-first',t('添加开场区块','Add an opening section'),'class="ifs-primary"')}</div>`}</div></div></div></div><div class="ifs-canvas-footer"><span>INTERFACE FIELDBOOK — ${t('想法的组合练习','AN EXERCISE IN COMPOSITION')}</span><span>${state.layers.filter(layer=>!layer.hidden).length} ${t('个可见区块','visible sections')}</span></div></div><aside class="ifs-right-panel">${inspectorMarkup()}</aside></div><input type="file" class="ifs-file-input" accept="application/json,.json" data-studio-import hidden>`;
    resizeCanvas();
  }
  function resizeCanvas() {
    const stage = root.querySelector('.ifs-canvas-stage'), canvas = root.querySelector('.ifs-canvas'), holder = root.querySelector('.ifs-canvas-size');
    if (!stage || !canvas || !holder) return;
    const width = {desktop:1120,tablet:768,mobile:390}[state.viewport];
    canvas.style.width = `${width}px`;
    const scale = fit ? Math.min(1,Math.max(0.15,(stage.clientWidth-48)/width)) : 1;
    canvas.style.transform = `scale(${scale})`;
    holder.style.width = `${width*scale}px`; holder.style.height = `${canvas.scrollHeight*scale}px`;
  }
  function showTemplateDialog(template) {
    if (!template) return;
    const apply = () => commit(() => {
      state.title = template === 'landing' ? t('一个值得期待的新产品','A product worth waiting for') : template === 'portfolio' ? t('好奇心与创造力','Curiosity & craft') : template === 'story' ? t('关于我们的故事','Our story') : t('未命名的好想法','An untitled good idea');
      state.layers = template === 'blank' ? [] : template === 'portfolio' ? [makeLayer('hero',{title:t('把好奇心，\n变成作品。','Turning curiosity\ninto considered work.'),eyebrow:'SELECTED WORK / A PERSONAL COLLECTION',tone:'paper'}),makeLayer('features',{tone:'mint'}),makeLayer('quote',{tone:'paper'}),makeLayer('footer',{tone:'ink',padding:48})] : template === 'story' ? [makeLayer('hero',{title:t('从一个小小的\n好想法开始。','It started with\none small idea.'),tone:'peach'}),makeLayer('quote'),makeLayer('metrics',{tone:'mint'}),makeLayer('cta')] : [makeLayer('hero'),makeLayer('features'),makeLayer('metrics',{tone:'mint'}),makeLayer('cta'),makeLayer('footer',{padding:32})];
      selection = state.layers[0]?.id; panel = 'canvas';
    });
    if (!state.layers.length) return apply();
    const dialog = document.createElement('dialog'); dialog.className = 'ifs-dialog';
    dialog.innerHTML = `<form method="dialog"><span class="ifs-studio-kicker">A FRESH PAGE</span><h2>${t('以新模板开始？','Start with a new template?')}</h2><p>${t('当前画布将被替换。你可以随时撤销，或先导出项目。','This replaces the current canvas. You can undo the change, or export the project first.')}</p><div>${button('dialog-cancel',t('继续编辑','Keep editing'),'value="cancel"')}${button('dialog-confirm',t('使用新模板','Use template'),'value="confirm" class="ifs-primary"')}</div></form>`;
    root.append(dialog); dialog.querySelector('[data-studio-action="dialog-cancel"]').onclick=()=>dialog.close(); dialog.querySelector('[data-studio-action="dialog-confirm"]').onclick=()=>{dialog.close(); apply();}; dialog.addEventListener('close',()=>dialog.remove(),{once:true}); dialog.showModal();
  }
  function exportSVG() {
    const canvas = root.querySelector('.ifs-canvas');
    const width = {desktop:1120,tablet:768,mobile:390}[state.viewport];
    const visible = [...canvas.querySelectorAll('.ifs-layer')].filter(node=>!node.classList.contains('is-hidden-layer'));
    if (!visible.length) return notify(t('请先添加一个可见区块','Add a visible section first'));
    const scale = parseFloat(canvas.style.transform.match(/scale\(([^)]+)\)/)?.[1] || 1);
    const base = canvas.getBoundingClientRect();
    let y = 0;
    const elements = [];
    const rgb = value => value === 'rgba(0, 0, 0, 0)' ? 'none' : value;
    for (const section of visible) {
      const sectionRect = section.getBoundingClientRect(), sectionTop = (sectionRect.top-base.top)/scale;
      const sectionHeight = sectionRect.height/scale;
      elements.push(`<rect x="0" y="${y}" width="${width}" height="${sectionHeight}" fill="${esc(getComputedStyle(section).backgroundColor)}"/>`);
      for (const node of section.querySelectorAll('*')) {
        if (node.classList.contains('ifs-layer-tag') || node.closest('.ifs-art') && node !== section.querySelector('.ifs-art')) continue;
        const style = getComputedStyle(node), rect = node.getBoundingClientRect();
        const x = (rect.left-base.left)/scale, top = (rect.top-base.top)/scale-sectionTop+y, w = rect.width/scale, h = rect.height/scale;
        if (node.classList.contains('ifs-art')) {
          elements.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${w/2}" fill="#b8a1ef"/><circle cx="${x+w*.54}" cy="${top+h*.4}" r="${w*.28}" fill="#f6ee81"/><rect x="${x+w*.15}" y="${top+h*.53}" width="${w*.48}" height="${h*.35}" rx="8" fill="#40344c"/><text x="${x+w*.23}" y="${top+h*.69}" fill="#fff" font-size="${w*.07}" font-family="system-ui">IDEA IN MOTION ↗</text>`); continue;
        }
        if (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && w > 0 && h > 0) elements.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${parseFloat(style.borderRadius)||0}" fill="${esc(rgb(style.backgroundColor))}"/>`);
        const border = parseFloat(style.borderTopWidth);
        if (border && style.borderTopStyle !== 'none') elements.push(`<path d="M${x} ${top}h${w}" stroke="${esc(style.borderTopColor)}" stroke-width="${border}"/>`);
        for (const child of node.childNodes) {
          if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue;
          const text = child.textContent;
          let line = '', box = null;
          const flush = () => {if (line.trim() && box) elements.push(`<text x="${(box.left-base.left)/scale}" y="${(box.top-base.top)/scale-sectionTop+y+parseFloat(style.fontSize)*.83}" fill="${esc(style.color)}" font-size="${style.fontSize}" font-weight="${style.fontWeight}" font-family="system-ui, sans-serif" letter-spacing="${style.letterSpacing}" xml:space="preserve">${esc(line)}</text>`); line='';box=null;};
          for (let i=0;i<text.length;i++) {
            const range=document.createRange(); range.setStart(child,i);range.setEnd(child,i+1);const bounds=range.getBoundingClientRect();
            if (!bounds.height || text[i] === '\n') {flush();continue;}
            if (box && Math.abs(bounds.top-box.top)>2) flush();
            box ||= bounds;line+=text[i];
          }
          flush();
        }
      }
      y += sectionHeight;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${Math.ceil(y)}" viewBox="0 0 ${width} ${Math.ceil(y)}"><title>${esc(state.title)}</title>${elements.join('')}</svg>`;
    download(svg,'image/svg+xml;charset=utf-8','svg'); notify(t('已导出矢量预览图片','Vector preview exported'));
  }
  async function click(event) {
    const control = event.target.closest('[data-studio-action]');
    if (!control || !root.contains(control)) {
      const section = event.target.closest('[data-layer-id]');
      if (section && !preview && selection !== section.dataset.layerId) {selection = section.dataset.layerId; root.querySelectorAll('.ifs-layer').forEach(node=>node.classList.toggle('is-selected',node.dataset.layerId===selection)); const right=root.querySelector('.ifs-right-panel');right.innerHTML=inspectorMarkup(); if(sideTab==='layers')root.querySelector('.ifs-side-content').innerHTML=layersMarkup();}
      return;
    }
    const action = control.dataset.studioAction;
    if (action === 'close') return onClose();
    if (action === 'dialog-cancel' || action === 'dialog-confirm') return;
    if (action === 'undo' && undo.length) {redo.push(clone(state));state=undo.pop();selection=state.layers.some(l=>l.id===selection)?selection:state.layers[0]?.id;save();return render();}
    if (action === 'redo' && redo.length) {undo.push(clone(state));state=redo.pop();selection=state.layers[0]?.id;save();return render();}
    if (action === 'preview') {preview=!preview;panel='canvas';return render();}
    if (action === 'panel') {panel=control.dataset.panel;root.dataset.studioPanel=panel;root.querySelectorAll('[data-studio-action="panel"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.panel===panel));return resizeCanvas();}
    if (action === 'fit') {fit=!fit;return render();}
    if (action === 'side-layers' || action === 'side-library') {sideTab=action === 'side-layers'?'layers':'library';return render();}
    if (action === 'select') {selection=control.dataset.id;return render();}
    if (action === 'viewport') return commit(()=>{state.viewport=control.dataset.viewport;});
    if (action === 'add-entry') return addIdeas([control.dataset.entryId]);
    if (action === 'add-basic' || action === 'add-first') {
      if (state.layers.length >= 80) return notify(t('每个项目最多容纳 80 个图层','A project can contain up to 80 layers'));
      return commit(()=>{const layer=makeLayer(action === 'add-first'?'hero':root.querySelector('[data-studio-add-type]').value);state.layers.push(layer);selection=layer.id;panel='canvas';});
    }
    if (action === 'visibility') return commit(()=>{const layer=state.layers.find(l=>l.id===control.dataset.id);if(layer)layer.hidden=!layer.hidden;});
    if (action === 'move-up' || action === 'move-down') return move(selection,action==='move-up'?-1:1);
    if (action === 'tone' && current()) return commit(()=>{current().tone=control.dataset.tone;});
    if (action === 'duplicate' && current()) {
      if(state.layers.length>=80)return notify(t('每个项目最多容纳 80 个图层','A project can contain up to 80 layers'));
      return commit(()=>{const layer={...clone(current()),id:uid()};state.layers.splice(state.layers.indexOf(current())+1,0,layer);selection=layer.id;});
    }
    if (action === 'delete' && current()) return commit(()=>{const index=state.layers.findIndex(l=>l.id===selection);state.layers.splice(index,1);selection=state.layers[Math.min(index,state.layers.length-1)]?.id;});
    if (action === 'export') {download(JSON.stringify({...state,format:'interface-fieldbook-project'},null,2),'application/json','json');return notify(t('项目已导出','Project exported'));}
    if (action === 'import') return root.querySelector('[data-studio-import]').click();
    if (action === 'image') return exportSVG();
    if (action === 'prompt') {
      const text=prompt(); let ok=false;
      try {if(copy)ok=(await copy(text))!==false;else {await navigator.clipboard.writeText(text);ok=true;}}catch{}
      if(ok)return notify(t('构建提示词已复制','Build prompt copied'));
      download(text,'text/plain;charset=utf-8','txt'); notify(t('提示词已下载','Build prompt downloaded'));
    }
  }
  async function change(event) {
    const target=event.target;
    if(target.matches('[data-project-title]')) return commit(()=>{state.title=target.value.trim()||t('未命名项目','Untitled project');});
    if(target.matches('[data-layer-field]')&&current()) return commit(()=>{current()[target.dataset.layerField]=target.dataset.layerField==='padding'?Number(target.value):target.value;});
    if(target.matches('[data-studio-template]')) {const value=target.value;target.value='';return showTemplateDialog(value);}
    if(target.matches('[data-studio-import]')) {
      const file=target.files?.[0];if(!file)return;
      if(file.size>1024*1024){target.value='';return notify(t('项目文件不能超过 1 MB','Project files must be under 1 MB'));}
      try {const imported=normalize(JSON.parse(await file.text()));commit(()=>{state=imported;selection=state.layers[0]?.id;panel='canvas';});notify(t('项目已导入，可撤销此次操作','Project imported · You can undo this action'));}
      catch {notify(t('无法导入，请使用有效的 Fieldbook 项目 JSON','Could not import. Choose a valid Fieldbook project JSON.'));target.value='';}
    }
  }
  function input(event) {
    if(event.target.closest('[data-studio-edit]')) {requestAnimationFrame(resizeCanvas);return;}
    if(!event.target.matches('[data-studio-search]'))return;
    query=event.target.value;
    const content=root.querySelector('.ifs-side-content'),focused=document.activeElement===event.target,pos=event.target.selectionStart;
    content.innerHTML=libraryMarkup();if(focused){const search=content.querySelector('input');search.focus();if(search.type!=='search')search.setSelectionRange(pos,pos);}
  }
  function blur(event) {
    const target=event.target.closest('[data-studio-edit]');if(!target)return;
    const layer=state.layers.find(l=>l.id===target.closest('[data-layer-id]')?.dataset.layerId),field=target.dataset.studioEdit;
    if(!layer||layer[field]===target.innerText)return;
    snapshot();layer[field]=target.innerText.slice(0,field==='body'?3000:field==='eyebrow'?150:1200);save();
    const inspector=root.querySelector(`[data-layer-field="${field}"]`);if(inspector&&selection===layer.id)inspector.value=layer[field];
    root.querySelectorAll('[data-studio-action="undo"]').forEach(b=>b.disabled=false);
    root.querySelectorAll('[data-studio-action="redo"]').forEach(b=>b.disabled=true);
    if(sideTab==='layers')root.querySelector('.ifs-side-content').innerHTML=layersMarkup();
    const badge=root.querySelector('.ifs-save-state');if(badge){badge.textContent=saved?t('● 已保存到此浏览器','● Saved in this browser'):t('○ 浏览器存储不可用，请导出项目','○ Storage unavailable · Export your project');badge.classList.toggle('has-error',!saved);}
    resizeCanvas();
  }
  function keydown(event) {
    const editing=event.target.matches('input,textarea,select,[contenteditable="true"]');
    if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='z'&&!editing){event.preventDefault();root.querySelector(`[data-studio-action="${event.shiftKey?'redo':'undo'}"]`)?.click();}
    if(event.altKey&&(event.key==='ArrowUp'||event.key==='ArrowDown')&&!editing){event.preventDefault();move(selection,event.key==='ArrowUp'?-1:1);}
    if((event.key==='Delete'||event.key==='Backspace')&&!editing&&current()){event.preventDefault();root.querySelector('[data-studio-action="delete"]')?.click();}
    if(event.key==='Escape'&&preview){preview=false;render();}
    if(event.target.matches('[data-studio-edit="eyebrow"]')&&event.key==='Enter'){event.preventDefault();event.target.blur();}
  }
  function dragstart(event) {const row=event.target.closest('[data-drag-layer]');if(!row)return;dragged=row.dataset.dragLayer;event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',dragged);row.classList.add('is-dragging');}
  function dragover(event) {const row=event.target.closest('[data-drag-layer]');if(!row||!dragged)return;event.preventDefault();event.dataTransfer.dropEffect='move';row.classList.add('is-drop-target');}
  function dragleave(event) {event.target.closest('[data-drag-layer]')?.classList.remove('is-drop-target');}
  function dragend() {dragged=null;root.querySelectorAll('.is-dragging,.is-drop-target').forEach(node=>node.classList.remove('is-dragging','is-drop-target'));}
  function drop(event) {const row=event.target.closest('[data-drag-layer]');if(!row||!dragged)return;event.preventDefault();const from=state.layers.findIndex(l=>l.id===dragged),to=state.layers.findIndex(l=>l.id===row.dataset.dragLayer);if(from>=0&&to>=0&&from!==to)commit(()=>{const [layer]=state.layers.splice(from,1);state.layers.splice(to,0,layer);});dragend();}
  const handlers={click,change,input,keydown,dragstart,dragover,dragleave,dragend,drop};
  Object.entries(handlers).forEach(([name,handler])=>root.addEventListener(name,handler));root.addEventListener('blur',blur,true);
  const observer=new ResizeObserver(()=>requestAnimationFrame(resizeCanvas));observer.observe(root);observers.push(observer);
  save();render();
  return {addIdeas, destroy(){destroyed=true;observers.forEach(observer=>observer.disconnect());Object.entries(handlers).forEach(([name,handler])=>root.removeEventListener(name,handler));root.removeEventListener('blur',blur,true);root.classList.remove('ifb-studio','ifs-previewing');root.innerHTML='';}};
}
