/* Parameterized, dependency-free specimens. Preview and clipboard use the same document. */
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const range = (key, label, value, min, max, unit = 'px', step = 1) => ({key, label, value, min, max, unit, step, type:'range'});
const color = (key, label, value) => ({key, label, value, type:'color'});
const luminance = (hex, opacity = 1) => {
  const channels = hex.slice(1).match(/../g).map(channel => ((parseInt(channel,16) * opacity) + 255 * (1-opacity)) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
};
const readable = (hex, opacity) => {
  const light = luminance(hex, opacity);
  return light > .25 ? '#211b34' : light > .179 ? '#000000' : '#ffffff';
};
const choice = (key, label, value, options) => ({key, label, value, options, type:'select'});
// Preview only: after a parameter change, skip the entrance so a dragged slider does not flicker.
const settle = "document.getAnimations().forEach(animation=>{if('transitionProperty' in animation)animation.finish();});";

// `reveal` returns preview-only code that shows the effect of the parameter just changed.
const specimens = {
  'glassmorphism': {
    controls:[range('blur',['背景模糊','Backdrop blur'],18,0,36),range('opacity',['表面不透明度','Surface opacity'],68,35,95,'%'),range('radius',['卡片圆角','Card radius'],24,0,40),color('accent',['背景颜色','Backdrop color'],'#8d75e6')],
    build:(s,t) => ({
      html:`<main class="scene"><div class="orb one"></div><div class="orb two"></div><article class="glass"><span class="eyebrow">FIELD NOTES / 01</span><h1>${t('留一点空间，<br>给新想法。','A little space<br>for new ideas.')}</h1><p>${t('下一段灵感，从清晰的一步开始。','A clear next step for your next good idea.')}</p><button class="action" aria-pressed="false">${t('收藏灵感','Save this idea')} <span aria-hidden="true">↗</span></button><p class="status" role="status"></p></article></main>`,
      css:`body{background:${s.accent};padding:30px;overflow-x:hidden}.scene{position:relative;isolation:isolate;width:100%;max-width:360px}.orb{position:absolute;z-index:-1;width:180px;height:180px;border-radius:50%;background:#ffe1a4;left:-40px;top:-28px}.two{background:#b3ebd1;left:auto;right:-40px;top:150px}.glass{padding:28px;border:1px solid #ffffffa0;border-radius:${s.radius}px;background:#f7f5ff;box-shadow:0 16px 35px #2a184029;color:#252037}@supports(backdrop-filter:blur(1px)){.glass{background:rgb(255 255 255 / ${s.opacity}%);backdrop-filter:blur(${s.blur}px);color:${readable(s.accent,s.opacity/100)}}}.glass h1{font-size:32px}.glass p{font-size:13px;line-height:1.6}.action{margin-top:8px;background:#2c2345;color:white}.status{min-height:20px;margin:10px 0 0!important}`,
      js:`const button=document.querySelector('button');button.addEventListener('click',()=>{const saved=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(saved));document.querySelector('.status').textContent=saved?${JSON.stringify(t('已收藏；再次点击可取消。','Saved. Activate again to remove.'))}:${JSON.stringify(t('已取消收藏。','Removed from saved ideas.'))};});`,
    }),
  },
  'bento-grid': {
    height:365,
    controls:[range('gap',['模块间距','Grid gap'],10,4,24),range('radius',['模块圆角','Tile radius'],18,0,30),choice('layout',['重点模块','Featured tile'],'wide',[['wide',['横向跨列','Wide']],['tall',['纵向跨行','Tall']]]),color('accent',['重点颜色','Feature color'],'#bba4f5')],
    build:(s,t) => ({
      html:`<main><div class="bento" aria-label="${t('可切换时段的示例仪表盘','Sample dashboard with period selection')}"><section class="feature"><span class="eyebrow">${t('示例工作概览','SAMPLE WORKSPACE')}</span><h1>${t('好事正在<br>发生。','Good things<br>take shape.')}</h1><button class="period" aria-pressed="false">${t('本周','This week')} ↻</button></section><section class="metric"><span>${t('专注小时','Focus hours')}</span><strong id="hours">24</strong><small>${t('示例数据','Sample data')}</small></section><section class="chart"><span>${t('每日节奏','Daily rhythm')}</span><div class="bars" aria-hidden="true">${[34,68,49,82,60,94,72].map(n=>`<i style="height:${n}%"></i>`).join('')}</div></section><section class="note"><span aria-hidden="true">↗</span><span>${t('为重要的事留白。','Make room for what matters.')}</span></section></div></main>`,
      css:`body{background:#f0ede7}main{width:100%;max-width:390px}.bento{display:grid;grid-template-columns:1fr 1fr;gap:${s.gap}px}.bento section{min-width:0;border-radius:${s.radius}px;padding:18px}.feature{grid-${s.layout==='tall'?'row':'column'}:span 2;background:${s.accent};color:${readable(s.accent)}}.feature h1{font-size:31px;margin:12px 0 20px}.period{padding:8px 12px;border:1px solid currentColor;color:inherit;border-radius:30px;background:transparent;font-size:12px}.metric{background:#253d34;color:#fff;display:flex;flex-direction:column;gap:5px}.metric span,.chart>span{font-size:12px}.metric strong{font-size:44px;letter-spacing:-.05em}.metric small{font-size:10px;color:#c6dbcf}.chart{background:#f7cd94;min-height:135px;color:#362b1e}.bars{display:flex;gap:5px;height:65px;align-items:end;margin-top:15px}.bars i{flex:1;background:#65503b;border-radius:3px}.note{grid-column:span 2;display:flex;gap:15px;align-items:center;background:white;font-size:12px}.note>span:first-child{font-size:23px}@media(max-width:280px){.bento{grid-template-columns:1fr}.feature,.note{grid-column:auto;grid-row:auto}}`,
      js:`let month=false;document.querySelector('.period').addEventListener('click',event=>{month=!month;event.currentTarget.setAttribute('aria-pressed',String(month));event.currentTarget.textContent=(month?${JSON.stringify(t('本月','This month'))}:${JSON.stringify(t('本周','This week'))})+' ↻';document.querySelector('#hours').textContent=month?'96':'24';document.querySelectorAll('.bars i').forEach((bar,i)=>{bar.style.height=(month?[60,48,76,55,93,70,87]:[34,68,49,82,60,94,72])[i]+'%';});});`,
    }),
  },
  'button-spring-press': {
    controls:[range('scale',['按下缩放','Pressed scale'],94,80,99,'%'),range('duration',['回弹时长','Release duration'],380,120,800,'ms',10),range('bounce',['回弹幅度','Overshoot'],7,0,18,'%'),color('accent',['按钮颜色','Button color'],'#315f4c')],
    build:(s,t) => ({
      html:`<main class="spring-stage"><span class="eyebrow">${t('每一次按下，都有回应','A LITTLE FEEDBACK GOES A LONG WAY')}</span><button class="spring">${t('按一下试试','Give it a press')} <span aria-hidden="true">↗</span></button><p role="status" id="count">${t('点击、空格或回车均可触发','Click, Space, or Enter to try')}</p></main>`,
      css:`body{background:#e9eee6}.spring-stage{display:grid;justify-items:center;gap:28px;text-align:center;width:100%}.eyebrow{color:#45604f}.spring{background:${s.accent};color:${readable(s.accent)};font-size:17px;padding:22px 30px;border-radius:18px;box-shadow:0 8px 0 #182f24,0 15px 25px #182f2422;transform:scale(1);transition:transform 90ms ease,box-shadow 90ms ease}.spring.is-down{transform:scale(${s.scale/100});box-shadow:0 3px 0 #182f24,0 6px 12px #182f2411}.spring-stage p{font-size:12px;color:#405449;min-height:20px;margin:0}`,
      js:`const button=document.querySelector('.spring'), reduced=matchMedia('(prefers-reduced-motion: reduce)');let animation,count=0;function down(){animation?.cancel();button.classList.add('is-down');}function release(){if(!button.classList.contains('is-down'))return;button.classList.remove('is-down');if(!reduced.matches)animation=button.animate([{transform:'scale(${s.scale/100})'},{transform:'scale(${1+s.bounce/100})',offset:.62},{transform:'scale(1)'}],{duration:${s.duration},easing:'cubic-bezier(.2,.7,.3,1)'});}button.addEventListener('pointerdown',event=>{if(event.button!==0)return;button.setPointerCapture(event.pointerId);down();});button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);button.addEventListener('keydown',event=>{if((event.key===' '||event.key==='Enter')&&!event.repeat)down();});button.addEventListener('keyup',event=>{if(event.key===' '||event.key==='Enter')release();});button.addEventListener('blur',release);button.addEventListener('click',()=>{count++;document.querySelector('#count').textContent=${JSON.stringify(t('已触发 ','Pressed '))}+count+${JSON.stringify(t(' 次',' times'))};});`,
    }),
  },
  'mesh-gradient': {
    controls:[color('first',['色点一','Color stop one'],'#b8a2ec'),color('second',['色点二','Color stop two'],'#f1be96'),color('third',['色点三','Color stop three'],'#a6d2be'),range('spread',['色点范围','Color spread'],68,30,100,'%')],
    build:(s,t) => ({
      html:`<main class="mesh"><span class="eyebrow">CHANGING PERSPECTIVES</span><h1>${t('让色彩，<br>自然相遇。','Let color<br>find its way.')}</h1><p>${t('同一组色彩，也有不同的风景。','A new view, from the same three colors.')}</p><button class="action" aria-label="${t('移动渐变色点','Reposition gradient stops')}">${t('换一个视角','Shift the view')} ↗</button></main>`,
      css:`body{background:#ece7e0}.mesh{--x:12%;--y:15%;position:relative;overflow:hidden;width:100%;max-width:390px;min-height:295px;padding:30px;border-radius:26px;background:radial-gradient(ellipse at var(--x) var(--y),${s.first},transparent ${s.spread}%),radial-gradient(ellipse at 90% 18%,${s.second},transparent ${s.spread}%),radial-gradient(ellipse at 58% 95%,${s.third},transparent ${s.spread}%),#f7f0e9;color:#272035}.mesh h1{font-size:38px;margin-top:30px}.mesh p{font-size:13px;line-height:1.6;max-width:250px}.action{margin-top:14px;background:#282335;color:white}`,
      js:`const scene=document.querySelector('.mesh');let view=0;document.querySelector('button').addEventListener('click',()=>{view=(view+1)%3;scene.style.setProperty('--x',['12%','75%','40%'][view]);scene.style.setProperty('--y',['15%','65%','90%'][view]);});`,
    }),
  },
  'skeleton-loader': {
    controls:[range('duration',['扫光周期','Shimmer duration'],1500,600,3000,'ms',100),range('radius',['占位圆角','Placeholder radius'],8,0,24),range('delay',['模拟加载时间','Simulated load delay'],1600,400,4000,'ms',100),color('base',['占位颜色','Placeholder color'],'#ddd9e6')],
    build:(s,t) => ({
      html:`<main class="loading-demo"><header><span class="eyebrow">${t('阅读清单','READING LIST')}</span><button class="reload">${t('重新加载','Reload')}</button></header><section id="result" aria-busy="true"><div class="skeleton" aria-hidden="true"><div class="cover bone"></div><div class="bone line long"></div><div class="bone line"></div><div class="bone line short"></div></div><article class="loaded" hidden><div class="cover artwork" aria-hidden="true"><i></i><i></i><i></i></div><h1>${t('慢一点，也很好。','A slower kind of good.')}</h1><p>${t('给专注的时光，一点留白。','Make a little room for focused time.')}</p><small>${t('示例文章 · 4 分钟阅读','Sample article · 4 min read')}</small></article></section><p id="load-status" role="status">${t('正在加载示例内容…','Loading sample content…')}</p></main>`,
      css:`body{background:#f0eee9}.loading-demo{width:100%;max-width:350px;padding:22px;background:#fff;border:1px solid #e0dce4;border-radius:18px}header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:18px}.reload{padding:7px 11px;font-size:11px;border:1px solid #c5becf;border-radius:7px;background:white}.cover{height:125px;border-radius:${s.radius}px;margin-bottom:20px}.bone{position:relative;overflow:hidden;background:${s.base}}.bone::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,#ffffff99,transparent);animation:shimmer ${s.duration}ms linear infinite}.line{height:13px;margin-bottom:11px;border-radius:${s.radius}px;width:80%}.long{width:95%;height:22px}.short{width:52%}.loaded h1{font-size:23px;margin:0 0 8px}.loaded p,.loaded small{font-size:12px;color:#615b6c}.artwork{display:flex;justify-content:center;align-items:center;background:#d2c4ed;overflow:hidden}.artwork i{width:60px;height:95px;background:#f0c59b;border-radius:70px 70px 0 0;transform:rotate(30deg);margin-left:-10px}.artwork i:nth-child(2){background:#536b5f;transform:rotate(-25deg)}.artwork i:last-child{background:#7962a5}#load-status{font-size:11px;color:#615b6c;min-height:16px;margin:16px 0 0}.skeleton,.loaded{min-height:220px}@keyframes shimmer{to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){.bone::after{display:none}}`,
      js:`const result=document.querySelector('#result'), skeleton=document.querySelector('.skeleton'),loaded=document.querySelector('.loaded'),status=document.querySelector('#load-status');let timer;function load(){clearTimeout(timer);result.setAttribute('aria-busy','true');skeleton.hidden=false;loaded.hidden=true;status.textContent=${JSON.stringify(t('正在加载示例内容…','Loading sample content…'))};timer=setTimeout(()=>{skeleton.hidden=true;loaded.hidden=false;result.setAttribute('aria-busy','false');status.textContent=${JSON.stringify(t('示例内容已加载。','Sample content loaded.'))};},${s.delay});}document.querySelector('button').addEventListener('click',load);load();`,
    }),
  },
  'neo-brutalism': {
    controls:[range('shadow',['硬投影偏移','Hard shadow offset'],7,0,14),range('border',['边框宽度','Border width'],3,1,6),range('radius',['圆角','Corner radius'],4,0,22),color('accent',['卡片颜色','Card color'],'#e9c76a')],
    build:(s,t) => ({
      html:`<main class="bold-card"><span class="eyebrow">IDEA NO. 006</span><div class="asterisk" aria-hidden="true">✳</div><h1>${t('大胆一点。<br>开始创造。','Make a move.<br>Make it yours.')}</h1><p>${t('小小的想法，也值得一次大声的回应。','A small idea deserves a bold beginning.')}</p><button aria-pressed="false">${t('加入我的清单','Add to my list')} <span aria-hidden="true">＋</span></button><div class="confirmation" role="status"></div></main>`,
      css:`body{background:#e8e3d7;padding:30px}.bold-card{position:relative;width:100%;max-width:345px;background:${s.accent};border:${s.border}px solid #24231e;border-radius:${s.radius}px;box-shadow:${s.shadow}px ${s.shadow}px 0 #24231e;padding:24px;color:${readable(s.accent)}}.bold-card h1{font-family:Arial,sans-serif;font-size:34px;font-weight:900;letter-spacing:-.06em;margin-top:35px}.bold-card p{font-size:13px;line-height:1.55}.asterisk{position:absolute;top:40px;right:22px;font-size:62px;line-height:1}.bold-card button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;padding:13px 15px;margin-top:20px;background:#fdfaf0;color:#24231e;border:${s.border}px solid #24231e;border-radius:${s.radius}px;box-shadow:${Math.round(s.shadow*.6)}px ${Math.round(s.shadow*.6)}px 0 #24231e;text-align:left;font-size:13px;font-weight:800;transition:transform .1s,box-shadow .1s}.bold-card button:active{transform:translate(3px,3px);box-shadow:0 0 0 #24231e}.bold-card button[aria-pressed=true]{background:#c2d6ac}.confirmation{min-height:18px;font-size:11px;margin-top:14px}`,
      js:`const button=document.querySelector('button');button.addEventListener('click',()=>{const added=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(added));button.querySelector('span').textContent=added?'✓':'＋';document.querySelector('.confirmation').textContent=added?${JSON.stringify(t('已加入清单。','Added to your list.'))}:${JSON.stringify(t('已从清单移除。','Removed from your list.'))};});`,
    }),
  },
  'segmented-control': {
    controls:[range('padding',['选项内边距','Option padding'],12,6,20),range('radius',['容器圆角','Container radius'],12,0,26),range('duration',['状态过渡','State transition'],180,0,500,'ms',10),color('accent',['选中颜色','Selected color'],'#7256b1')],
    build:(s,t) => ({
      html:`<main class="plan"><span class="eyebrow">${t('找到适合你的节奏','FIND YOUR OWN PACE')}</span><h1>${t('刚刚好的计划。','A plan that fits.')}</h1><fieldset><legend>${t('付费周期','Billing period')}</legend><div class="segments">${[['month',t('按月','Monthly')],['year',t('按年','Yearly')]].map(([id,label],i)=>`<label><input type="radio" name="billing" value="${id}" ${i===0?'checked':''}><span>${label}</span></label>`).join('')}</div></fieldset><div class="price" role="status"><strong id="price">¥ 29</strong><span>/ ${t('月','month')}</span></div><p id="billing-note">${t('示例价格 · 按月结算','Sample pricing · Billed monthly')}</p></main>`,
      css:`body{background:#eeeaf4}.plan{width:100%;max-width:350px;background:#fffcf7;border:1px solid #dad3e3;border-radius:22px;padding:27px}.plan h1{font-size:27px;margin-top:13px}.plan fieldset{padding:0;border:0;margin:25px 0}.plan legend{font-size:12px;color:#665d73;margin-bottom:10px}.segments{display:flex;gap:4px;padding:4px;border-radius:${s.radius}px;background:#e9e4f0;border:1px solid #c9c0d7}.segments label{position:relative;flex:1;min-width:0}.segments input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}.segments span{display:block;padding:${s.padding}px 8px;text-align:center;border-radius:${Math.max(0,s.radius-4)}px;font-size:13px;transition:background ${s.duration}ms,color ${s.duration}ms}.segments input:checked+span{background:${s.accent};color:${readable(s.accent)};font-weight:700;box-shadow:0 2px 5px #21113425}.segments input:focus-visible+span{outline:3px solid #282133;outline-offset:3px}.price{display:flex;align-items:baseline;gap:8px}.price strong{font-size:46px;letter-spacing:-.05em}.price>span{font-size:12px;color:#665d73}#billing-note{font-size:11px;color:#665d73;line-height:1.5}`,
      js:`document.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{const yearly=input.value==='year';document.querySelector('#price').textContent=yearly?'¥ 19':'¥ 29';document.querySelector('#billing-note').textContent=yearly?${JSON.stringify(t('示例价格 · 每年结算 ¥ 228','Sample pricing · ¥ 228 billed annually'))}:${JSON.stringify(t('示例价格 · 按月结算','Sample pricing · Billed monthly'))};}));`,
    }),
  },
  'tabs-component': {
    controls:[range('gap',['选项间距','Tab gap'],4,0,16),range('padding',['面板内边距','Panel padding'],20,8,32),range('radius',['选项圆角','Tab radius'],8,0,24),color('accent',['选中颜色','Selected color'],'#345b8b')],
    build:(s,t) => ({
      html:`<main class="tabs-demo"><span class="eyebrow">A SMALL GUIDE</span><h1>${t('每一步，都清晰。','One step at a time.')}</h1><div class="tabs" role="tablist" aria-label="${t('项目指南','Project guide')}">${[t('概览','Overview'),t('细节','Details'),t('交付','Delivery')].map((label,i)=>`<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${label}</button>`).join('')}</div>${[[t('从一个好问题开始。','Begin with a good question.'),t('明确目标与边界，让下一步更从容。','Set a clear goal and scope for the next step.')],[t('把细节落在实处。','Put the details in place.'),t('梳理状态、间距与交互，让体验前后一致。','Consider states, spacing, and interactions for a consistent experience.')],[t('让作品经得起使用。','Make it ready for real use.'),t('检查键盘操作、小屏布局与动态偏好。','Check keyboard use, small screens, and motion preferences.')]].map(([title,body],i)=>`<section role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" tabindex="0" ${i?'hidden':''}><span class="step">0${i+1}</span><h2>${title}</h2><p>${body}</p></section>`).join('')}</main>`,
      css:`body{background:#e7edf1}.tabs-demo{width:100%;max-width:360px;padding:24px;background:#fbfcfa;border:1px solid #ccd6dc;border-radius:19px}.tabs-demo h1{font-size:27px;margin:15px 0 24px}.tabs{display:flex;gap:${s.gap}px;border-bottom:1px solid #d4dce0;padding-bottom:8px}.tabs button{flex:1;min-width:0;padding:10px 5px;font-size:12px;border-radius:${s.radius}px;background:transparent;color:#465461;border:1px solid transparent}.tabs button[aria-selected=true]{background:${s.accent};color:${readable(s.accent)};font-weight:700}.tabs button:hover{border-color:${s.accent}}[role=tabpanel]{padding:${s.padding}px 2px 0;min-height:155px}.step{font:italic 26px Georgia,serif;color:#667e91}[role=tabpanel] h2{font-size:18px;line-height:1.4;margin:12px 0 8px}[role=tabpanel] p{font-size:12px;line-height:1.75;color:#5c6870;margin:0}`,
      js:`const tabs=[...document.querySelectorAll('[role=tab]')];function activate(index,focus=false){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;document.querySelector('#panel-'+i).hidden=i!==index;});if(focus)tabs[index].focus();}tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(i));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(i+1)%tabs.length;else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();activate(next,true);});});`,
    }),
  },
  'accordion': {
    controls:[range('gap',['条目间距','Item gap'],8,0,18),range('padding',['标题内边距','Heading padding'],15,8,24),range('radius',['条目圆角','Item radius'],10,0,22),choice('mode',['展开方式','Expansion mode'],'single',[['single',['单项展开','One at a time']],['multiple',['多项展开','Multiple open']]])],
    build:(s,t) => ({
      html:`<main class="faq"><span class="eyebrow">${t('一些小问题','A FEW SMALL QUESTIONS')}</span><h1>${t('开始之前。','Before we begin.')}</h1><div class="items">${[[t('这是什么？','What is this?'),t('一个可以直接修改、试用和复制的界面示例。','An interface specimen you can adjust, try, and copy.')],[t('可以使用键盘吗？','Can I use a keyboard?'),t('可以。用 Tab 聚焦标题，再按回车或空格展开内容。','Yes. Tab to a heading, then use Enter or Space to expand it.')],[t('如何开始自己的版本？','How do I make it my own?'),t('调整外面的参数，然后复制完整 HTML，保存后在浏览器打开。','Adjust the controls, copy the complete HTML, and open the saved file in your browser.')]].map(([title,body],i)=>`<section class="item"><h2><button id="question-${i}" aria-expanded="${i===0}" aria-controls="answer-${i}"><span>${title}</span><span class="plus" aria-hidden="true">＋</span></button></h2><div id="answer-${i}" class="answer" role="region" aria-labelledby="question-${i}" ${i?'hidden':''}><p>${body}</p></div></section>`).join('')}</div></main>`,
      css:`body{background:#efebe3}.faq{width:100%;max-width:370px}.faq h1{font-size:32px;margin:14px 0 25px}.items{display:grid;gap:${s.gap}px}.item{border:1px solid #d0c7ba;border-radius:${s.radius}px;background:#fcfaf5;overflow:hidden}.item h2{font-size:13px;margin:0}.item button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;padding:${s.padding}px;border:0;background:transparent;color:#30291e}.item button[aria-expanded=true]{font-weight:700}.plus{font-size:20px;font-weight:400;transition:transform .2s}.item button[aria-expanded=true] .plus{transform:rotate(45deg)}.answer{padding:0 ${s.padding}px ${s.padding}px}.answer p{font-size:12px;line-height:1.8;margin:0;color:#665d50}.item:focus-within{outline:2px solid #776148;outline-offset:2px}`,
      js:`const buttons=[...document.querySelectorAll('.item button')];function set(button,open){button.setAttribute('aria-expanded',String(open));document.getElementById(button.getAttribute('aria-controls')).hidden=!open;}buttons.forEach(button=>button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';${s.mode==='single'?`if(open)buttons.forEach(other=>set(other,false));`:''}set(button,open);}));`,
    }),
  },
  'neumorphism': {
    controls:[range('distance',['阴影偏移','Shadow offset'],8,2,16),range('blur',['阴影模糊','Shadow blur'],18,4,40),range('strength',['明暗强度','Relief strength'],60,20,100,'%'),color('base',['底色','Base color'],'#e2dee7')],
    build:(s,t) => {
      const ink = readable(s.base);
      const relief = inset => `${inset}${s.distance}px ${s.distance}px ${s.blur}px var(--dark),${inset}-${s.distance}px -${s.distance}px ${s.blur}px var(--light)`;
      return {
        html:`<main class="lamp">
<span class="eyebrow">${t('书桌灯','DESK LAMP')}</span>
<div class="dial" role="status"><strong id="level">70%</strong><span id="mode">${t('阅读','Reading')}</span></div>
<div class="modes" role="group" aria-label="${t('灯光模式','Light mode')}">
${[[t('阅读','Reading'),70,true],[t('休息','Resting'),35],[t('观影','Movie'),15]].map(([name,level,on]) => `<button type="button" aria-pressed="${Boolean(on)}" data-level="${level}">${name}</button>`).join('\n')}
</div>
</main>`,
        css:`body{--base:${s.base};--ink:${ink};--dark:color-mix(in srgb,var(--base),#000 ${Math.round(s.strength * .4)}%);--light:color-mix(in srgb,var(--base),#fff ${s.strength}%);--edge:color-mix(in srgb,var(--base),var(--ink) 75%);background:var(--base);color:var(--ink)}
.lamp{display:grid;justify-items:center;gap:22px;width:100%;max-width:330px;padding:26px 22px;border-radius:30px;background:var(--base);box-shadow:${relief('')}}
.dial{display:grid;place-content:center;justify-items:center;gap:4px;width:132px;height:132px;border-radius:50%;box-shadow:${relief('inset ')}}
.dial strong{font-size:32px;letter-spacing:-.04em}
.dial span{font-size:12px}
.modes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}
/* The border keeps buttons recognizable when the relief is faint. */
.modes button{min-height:44px;padding:8px 4px;border:1px solid var(--edge);border-radius:13px;background:var(--base);color:inherit;font-size:13px;box-shadow:${relief('')}}
.modes button[aria-pressed=true]{border-width:2px;border-color:var(--ink);font-weight:700;box-shadow:${relief('inset ')}}
.modes button:focus-visible{outline-color:var(--ink)}`,
        js:`const buttons=[...document.querySelectorAll('.modes button')];
buttons.forEach(button=>button.addEventListener('click',()=>{
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  document.querySelector('#level').textContent=button.dataset.level+'%';
  document.querySelector('#mode').textContent=button.textContent;
}));`,
      };
    },
  },
  'gradient-text': {
    controls:[color('first',['起始颜色','Start color'],'#7a2fb5'),color('second',['结束颜色','End color'],'#c2410c'),range('angle',['渐变角度','Gradient angle'],95,0,360,'°',5),range('size',['标题字号','Heading size'],50,32,64)],
    build:(s,t) => {
      const paper = '#fff8fb';
      const part = (hex, i) => parseInt(hex.slice(i * 2 + 1, i * 2 + 3), 16);
      const mixed = step => '#' + [0,1,2].map(i => Math.round(part(s.first,i) + (part(s.second,i) - part(s.first,i)) * step / 20).toString(16).padStart(2,'0')).join('');
      const contrast = hex => (luminance(paper) + .05) / (luminance(hex) + .05);
      // Round down, so a value just below 3:1 never reads as a pass.
      const lowest = Math.floor(Math.min(...Array.from({length:21}, (_, step) => contrast(mixed(step)))) * 10) / 10;
      const solid = contrast(s.first) > contrast(s.second) ? s.first : s.second;
      return {
        html:`<main class="headline">
<span class="eyebrow">SUMMER PROGRAM</span>
<h1>${t('把夏天<br>写成一首歌','Turn summer<br>into a song')}</h1>
<p class="check">${t('渐变中最低对比度 ','Lowest contrast in the gradient: ')}<strong>${lowest.toFixed(1)}:1</strong><br>${lowest >= 3 ? t('达到大号标题需要的 3:1。','Meets the 3:1 minimum for large headings.') : t('低于大号标题需要的 3:1，请加深颜色。','Below the 3:1 minimum for large headings. Use darker colors.')}</p>
<button type="button" class="action" aria-pressed="false">${t('对比纯色回退','Compare the solid fallback')}</button>
</main>`,
        css:`body{background:${paper};color:#3b2433}
.headline{width:100%;max-width:390px}
.headline h1{width:fit-content;margin:16px 0 20px;font-size:${s.size}px;font-weight:700;line-height:1.14;color:${solid}}
@supports((background-clip:text) or (-webkit-background-clip:text)){
  .headline:not(.solid) h1{background:linear-gradient(${s.angle}deg,${s.first},${s.second});-webkit-background-clip:text;background-clip:text;color:transparent}
}
@media(forced-colors:active){.headline h1{background:none!important;color:CanvasText!important}}
@media(max-width:360px){.headline h1{font-size:min(${s.size}px,13vw)}}
.check{min-height:42px;margin:0 0 16px;font-size:12px;line-height:1.75}
.action{background:#3b2433;color:#fff}`,
        js:`const button=document.querySelector('button');
button.addEventListener('click',()=>{
  const solid=document.querySelector('.headline').classList.toggle('solid');
  button.setAttribute('aria-pressed',String(solid));
});`,
      };
    },
  },
  'modal-dialog': {
    reveal:key => `document.querySelector('#open').click();${key === 'duration' ? '' : settle}`,
    controls:[range('width',['对话框宽度','Dialog width'],340,260,440),range('radius',['对话框圆角','Dialog radius'],20,0,36),range('dim',['遮罩浓度','Backdrop opacity'],45,10,80,'%'),range('duration',['进出时长','Transition duration'],220,0,600,'ms',20)],
    build:(s,t) => ({
      html:`<main class="draft">
<span class="eyebrow">${t('草稿 · 昨天编辑','DRAFT · EDITED YESTERDAY')}</span>
<h1>${t('给远方朋友的信','A letter to a distant friend')}</h1>
<p>${t('最近的天气很好，窗边的那盆薄荷又长高了。','The weather has been kind, and the mint by the window is taller again.')}</p>
<button type="button" class="action" id="open">${t('删除草稿','Delete draft')}</button>
<p id="result" role="status"></p>
</main>
<dialog id="confirm" aria-labelledby="confirm-title" aria-describedby="confirm-text">
<form method="dialog">
<button class="close" value="" aria-label="${t('关闭','Close')}">×</button>
<h1 id="confirm-title">${t('删除这份草稿？','Delete this draft?')}</h1>
<p id="confirm-text">${t('删除后无法恢复，已发送的信件不受影响。','This cannot be undone. Letters you already sent are not affected.')}</p>
<div class="choices"><button value="keep" autofocus>${t('保留草稿','Keep draft')}</button><button value="delete" class="danger">${t('删除','Delete')}</button></div>
</form>
</dialog>`,
      css:`body{background:#e9e4f6}
.draft{width:100%;max-width:360px;padding:26px;border-radius:20px;background:#fffdf9}
.draft h1{font-size:25px}
.draft p{font-size:13px;line-height:1.7;color:#5f576b}
.draft .action{background:#33264d;color:#fff}
#result{min-height:22px;margin:12px 0 0}
dialog{width:min(${s.width}px,calc(100% - 32px));max-height:calc(100% - 32px);padding:0;border:0;border-radius:${s.radius}px;background:#fff;color:#292530;box-shadow:0 24px 60px #1b103055;opacity:0;transform:translateY(10px) scale(.98);transition:opacity ${s.duration}ms ease-out,transform ${s.duration}ms ease-out,display ${s.duration}ms,overlay ${s.duration}ms;transition-behavior:allow-discrete}
dialog[open]{opacity:1;transform:none}
dialog:modal{overscroll-behavior:contain}
dialog::backdrop{overflow:hidden;overscroll-behavior:contain;background:rgb(27 16 48 / 0%);transition:background-color ${s.duration}ms,display ${s.duration}ms,overlay ${s.duration}ms;transition-behavior:allow-discrete}
dialog[open]::backdrop{background:rgb(27 16 48 / ${s.dim}%)}
@starting-style{
  dialog[open]{opacity:0;transform:translateY(10px) scale(.98)}
  dialog[open]::backdrop{background:rgb(27 16 48 / 0%)}
}
dialog form{position:relative;padding:24px}
dialog h1{margin:0 40px 12px 0;font-size:22px}
dialog p{margin:0;font-size:13px;line-height:1.7;color:#5f576b}
.close{position:absolute;top:14px;right:14px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1}
.close:hover{background:#f0ecf6}
.choices{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;margin-top:22px}
.choices button{min-height:42px;padding:8px 16px;border:1px solid #8a8098;border-radius:10px;background:#fff;color:#292530;font-size:13px}
.choices .danger{border-color:#a3253a;background:#a3253a;color:#fff}`,
      js:`const dialog=document.querySelector('#confirm'),result=document.querySelector('#result');
document.querySelector('#open').addEventListener('click',()=>{result.textContent='';dialog.returnValue='';dialog.showModal();});
// The browser keeps focus inside, closes on Escape, and returns focus to the button.
dialog.addEventListener('close',()=>{
  result.textContent=dialog.returnValue==='delete'?${JSON.stringify(t('草稿已删除（示例，可以再试一次）。','Draft deleted. This is a sample, so try it again.'))}:${JSON.stringify(t('草稿已保留。','Draft kept.'))};
});`,
    }),
  },
  'toast-notification': {
    reveal:() => `document.querySelector('.reading button').click();`,
    controls:[choice('position',['出现位置','Position'],'bottom',[['bottom',['底部','Bottom']],['top',['顶部','Top']]]),range('duration',['停留时间','Time on screen'],6000,3000,12000,'ms',500),range('radius',['圆角','Corner radius'],14,0,28),color('accent',['提示颜色','Message color'],'#1f4a3c')],
    height:390,
    build:(s,t) => ({
      html:`<main class="reading">
<span class="eyebrow">${t('稍后阅读','READ LATER')}</span>
<ul>
${[t('城市里的鸟','Birds of the city'),t('一碗面的来历','The story of a noodle bowl'),t('如何修好旧椅子','How to mend an old chair')].map(title => `<li><span>${title}</span><button type="button" data-title="${title}">${t('归档','Archive')}</button></li>`).join('\n')}
</ul>
</main>
<section id="toasts" popover="manual" aria-label="${t('通知','Notifications')}"></section>
<p id="announce" role="status"></p>`,
      css:`body{align-items:${s.position === 'top' ? 'flex-end' : 'flex-start'};background:#e4efe7}
.reading{width:100%;max-width:370px;padding:20px 22px 10px;border-radius:18px;background:#fdfefb}
.reading ul{margin:10px 0 0;padding:0;list-style:none}
.reading li{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;border-top:1px solid #dbe5dd;font-size:14px}
.reading li.archived span{color:#5d6b62;text-decoration:line-through}
.reading button{flex:none;padding:6px 12px;border:1px solid #7b8f83;border-radius:9px;background:transparent;color:#24352c;font-size:12px}
#toasts{position:fixed;inset:${s.position === 'top' ? '16px 16px auto' : 'auto 16px 16px'};width:auto;max-width:370px;margin:0 auto;padding:0;border:0;overflow:visible;background:none}
.toast{position:relative;display:flex;align-items:center;gap:6px;margin-top:8px;padding:8px 8px 8px 16px;border-radius:${s.radius}px;overflow:hidden;background:${s.accent};color:${readable(s.accent)};box-shadow:0 8px 24px #10261d33;font-size:13px;animation:arrive .24s ease-out}
.toast span{flex:1;min-width:0}
.toast button{min-width:40px;min-height:40px;padding:4px 10px;border:0;border-radius:9px;background:transparent;color:inherit;font-weight:700}
.toast button:hover{background:rgb(128 128 128 / 28%)}
.toast button:focus-visible{outline-color:currentColor;outline-offset:-4px}
.toast i{position:absolute;inset:auto 0 0;height:3px;background:currentColor;opacity:.55;transform-origin:left}
#announce{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%)}
@keyframes arrive{from{opacity:0;transform:translateY(${s.position === 'top' ? -12 : 12}px)}}
@media(prefers-reduced-motion:reduce){.toast i{visibility:hidden}}`,
      js:`const region=document.querySelector('#toasts'),announce=document.querySelector('#announce');
const words=${JSON.stringify({archive:t('归档','Archive'),restore:t('恢复','Restore'),archived:t('已归档：','Archived: '),restored:t('已恢复：','Restored: '),undo:t('撤销','Undo'),close:t('关闭通知','Dismiss notification')})};
function setArchived(button,archived){
  button.parentElement.classList.toggle('archived',archived);
  button.textContent=archived?words.restore:words.archive;
}
function remove(toast,source){
  const hadFocus=toast.contains(document.activeElement);
  toast.remove();
  if(hadFocus)(region.querySelector('button')||source).focus();
  if(!region.children.length)region.hidePopover();
}
function notify(source,archived){
  const message=(archived?words.archived:words.restored)+source.dataset.title;
  const toast=document.createElement('div');
  toast.className='toast';
  const label=document.createElement('span'),undo=document.createElement('button'),close=document.createElement('button'),bar=document.createElement('i');
  label.textContent=message;undo.textContent=words.undo;close.textContent='×';close.setAttribute('aria-label',words.close);
  toast.append(label,undo,close,bar);
  // Keep at most two messages, but never remove the one being used.
  const extra=region.children.length>1&&[...region.children].find(item=>!item.contains(document.activeElement));
  if(extra)extra.remove();
  region.append(toast);
  if(!region.matches(':popover-open'))region.showPopover();
  announce.textContent=message;
  // The bar doubles as the timer. Hovering or keyboard focus pauses it.
  const timer=bar.animate({transform:['scaleX(1)','scaleX(0)']},{duration:${s.duration},fill:'forwards'});
  timer.onfinish=()=>remove(toast,source);
  const update=()=>toast.matches(':hover')||toast.querySelector(':focus-visible')?timer.pause():timer.play();
  toast.addEventListener('pointerenter',update);toast.addEventListener('pointerleave',update);
  toast.addEventListener('focusin',update);toast.addEventListener('focusout',()=>setTimeout(()=>toast.isConnected&&update()));
  undo.addEventListener('click',()=>{setArchived(source,!archived);remove(toast,source);announce.textContent=(archived?words.restored:words.archived)+source.dataset.title;});
  close.addEventListener('click',()=>remove(toast,source));
}
document.querySelectorAll('.reading button').forEach(button=>button.addEventListener('click',()=>{
  const archived=!button.parentElement.classList.contains('archived');
  setArchived(button,archived);
  notify(button,archived);
}));`,
    }),
  },
  'tooltip': {
    reveal:key => key === 'delay' ? '' : `show(document.querySelector('.tip:nth-child(2)'));`,
    controls:[choice('side',['出现方向','Side'],'top',[['top',['上方','Above']],['bottom',['下方','Below']]]),range('delay',['悬停延迟','Hover delay'],300,0,1000,'ms',50),range('offset',['与控件间距','Distance'],8,0,20),color('surface',['提示底色','Tooltip color'],'#3b3026')],
    build:(s,t) => {
      const near = s.side === 'top' ? 'bottom' : 'top';
      return {
        html:`<main class="editor">
<span class="eyebrow">${t('写作工具','WRITING TOOLS')}</span>
<div class="tools">
${[['focus',t('专注','Focus'),t('只突出正在写的段落','Highlights only the paragraph you are writing')],['sync',t('同步','Sync'),t('每次停笔后自动保存','Saves whenever you pause')],['quiet',t('静音','Quiet'),t('一小时内不显示通知','Hides notifications for an hour')]].map(([id,name,tip]) => `<div class="tip"><button type="button" aria-pressed="false" aria-describedby="${id}">${name}</button><span role="tooltip" id="${id}">${tip}</span></div>`).join('\n')}
</div>
<p>${t('悬停、点按，或用 Tab 键聚焦按钮。按 Esc 收起提示。','Hover over, tap, or Tab to a button. Press Esc to hide the tip.')}</p>
</main>`,
        css:`body{background:#efe9df}
.editor{width:100%;max-width:370px;text-align:center}
.tools{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:56px 0;padding:10px;border:1px solid #d5cabb;border-radius:16px;background:#fffdf8}
.editor p{margin:0;font-size:12px;line-height:1.7;color:#63584b}
.tip{position:relative}
.tip button{width:100%;min-height:44px;border:1px solid transparent;border-radius:10px;background:transparent;color:#33291f;font-size:14px}
.tip button:hover{border-color:#8c7c69}
.tip button[aria-pressed=true]{background:#eadfce;border-color:#6d5d4a;font-weight:700}
[role=tooltip]{position:absolute;z-index:1;${near}:calc(100% + ${s.offset}px);left:50%;width:max-content;max-width:min(132px,38vw);padding:8px 11px;border-radius:9px;background:${s.surface};color:${readable(s.surface)};font-size:12px;line-height:1.5;text-align:left;transform:translateX(-50%);visibility:hidden;opacity:0;transition:opacity .12s,visibility .12s}
/* Fills the gap, so the pointer can move onto the tip without closing it. */
[role=tooltip]::after{content:'';position:absolute;inset:auto 0;${s.side === 'top' ? 'top' : 'bottom'}:100%;height:${s.offset}px}
.tip.open [role=tooltip]{visibility:visible;opacity:1}`,
        js:`let timer,focused=null;
const show=tip=>{clearTimeout(timer);document.querySelectorAll('.tip').forEach(item=>item.classList.toggle('open',item===tip));};
document.querySelectorAll('.tip').forEach(tip=>{
  const button=tip.querySelector('button');
  tip.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!tip.classList.contains('open')){clearTimeout(timer);timer=setTimeout(show,${s.delay},tip);}});
  // When the pointer leaves, the tip of the focused button comes back.
  tip.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse')show(focused);});
  tip.addEventListener('pointerup',event=>{if(event.pointerType!=='mouse')show(tip);});
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible')){focused=tip;show(tip);}});
  button.addEventListener('blur',()=>{focused=null;show(document.querySelector('.tip.open:hover'));});
  button.addEventListener('click',()=>button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true')));
});
document.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'&&!event.target.closest('.tip.open'))show(null);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.querySelector('.tip.open')){event.preventDefault();focused=null;show(null);}});`,
      };
    },
  },
  'inline-validation': {
    reveal:key => key === 'when' ? '' : `document.querySelector('.action').click();`,
    height:420,
    controls:[choice('when',['校验时机','Validate on'],'blur',[['blur',['离开字段时','Leaving a field']],['submit',['提交时','Submitting']]]),range('gap',['字段间距','Field spacing'],16,8,28),range('radius',['输入框圆角','Field radius'],10,0,22),color('error',['错误颜色','Error color'],'#b3261e')],
    build:(s,t) => {
      const field = (id, label, hint, attributes) => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" aria-describedby="${id}-note" aria-invalid="false" required ${attributes}><p class="note" id="${id}-note">${hint}</p></div>`;
      const hints = {email:t('用来接收确认信。','We send the confirmation here.'),code:t('6 位数字，在邀请信里。','Six digits from your invitation.')};
      return {
        html:`<main class="join">
<h1>${t('加入周末工作坊','Join the workshop')}</h1>
<form novalidate>
${field('email',t('邮箱','Email'),hints.email,'type="email" autocomplete="email"')}
${field('code',t('邀请码','Invitation code'),hints.code,'inputmode="numeric" maxlength="6" autocomplete="off"')}
<button class="action">${t('确认加入','Join')}</button>
</form>
<p id="status" role="status"></p>
<p id="announce" role="status"></p>
</main>`,
        css:`body{background:#f4e8d3}
.join{width:100%;max-width:350px;padding:20px 24px 14px;border-radius:20px;background:#fffdf7}
.join h1{margin:0 0 14px;font-size:25px}
form{display:grid;gap:${s.gap}px}
label{display:block;margin-bottom:6px;font-size:13px;font-weight:700}
input{width:100%;min-height:44px;padding:8px 12px;border:1px solid #8b7c68;border-radius:${s.radius}px;background:#fff;color:#2f2618;font-size:16px}
input[aria-invalid=true]{box-shadow:0 0 0 2px ${s.error}}
/* The note swaps its text in place, so an error never pushes the next field down. */
.note{min-height:20px;margin:5px 0 0;font-size:12px;line-height:20px;color:#665843}
input[aria-invalid=true]+.note{color:#2f2618;font-weight:600}
input[aria-invalid=true]+.note::before{content:'!' / '';display:inline-grid;place-items:center;width:16px;height:16px;margin-right:6px;border-radius:50%;background:${s.error};color:${readable(s.error)};font-size:11px;line-height:1}
.action{justify-content:center;min-height:44px;background:#3f2f17;color:#fff;font-size:14px}
#status{min-height:20px;margin:8px 0 0;font-size:12px;line-height:20px}
#announce{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%)}
@media(max-width:420px){.note,#status{min-height:40px}}`,
        js:`const form=document.querySelector('form'),status=document.querySelector('#status'),announce=document.querySelector('#announce');
const hints=${JSON.stringify(hints)};
const rules={
  email:input=>!input.value.trim()?${JSON.stringify(t('请填写邮箱。','Enter your email address.'))}:input.validity.typeMismatch?${JSON.stringify(t('邮箱格式不完整，例如 name@example.com。','Use a full address, like name@example.com.'))}:'',
  code:input=>/^\\d{6}$/.test(input.value.trim())?'':${JSON.stringify(t('请输入 6 位数字。','Enter all six digits.'))},
};
function check(input,aloud){
  const error=rules[input.id](input),note=document.querySelector('#'+input.id+'-note');
  input.setAttribute('aria-invalid',String(Boolean(error)));
  note.textContent=error||hints[input.id];
  if(aloud)announce.textContent=error;
  return !error;
}
form.querySelectorAll('input').forEach(input=>{
  ${s.when === 'blur' ? `// Skip untouched fields, so tabbing past one reports nothing.
  input.addEventListener('blur',()=>{if(input.value)check(input,true);});
  ` : ''}// While typing, only clear or refresh an error that is already showing.
  input.addEventListener('input',()=>{status.textContent=announce.textContent='';if(input.getAttribute('aria-invalid')==='true')check(input);});
});
form.addEventListener('submit',event=>{
  event.preventDefault();
  const invalid=[...form.querySelectorAll('input')].filter(input=>!check(input));
  announce.textContent='';
  status.textContent=invalid.length?'':${JSON.stringify(t('已加入，确认信会发到你的邮箱（示例）。','You are in. This sample sends no email.'))};
  invalid[0]?.focus();
});`,
      };
    },
  },
  'line-chart': {
    height:420,
    controls:[range('width',['线条粗细','Line width'],2,1,5,'px',.5),range('smooth',['平滑程度','Smoothing'],0,0,100,'%',5),range('ticks',['刻度数量','Axis ticks'],3,2,6,''),color('accent',['线条颜色','Line color'],'#2b67a8')],
    build:(s,t) => {
      const values = [6.2,7.8,7.1,9.4,10.6,8.3,null,5.9,7.4,8.8,8.1,10.2,11.3,9.7];
      const x = day => +(34 + day * 24).toFixed(1), y = value => +(162 - value * 12.5).toFixed(1);
      const date = day => t(`6 月 ${day + 1} 日`,`June ${day + 1}`);
      // Split at missing days, so the line never bridges a gap in the data.
      const runs = values.reduce((list, value, day) => (value === null ? list.push([]) : list.at(-1).push([x(day),y(value)]), list), [[]]);
      const path = runs.map(points => {
        const slopes = points.slice(1).map((point, i) => (point[1] - points[i][1]) / (point[0] - points[i][0]));
        // Flat tangents at peaks keep a smoothed line inside the real values.
        const tangent = i => i && i < slopes.length && slopes[i-1] * slopes[i] > 0 ? 2 * slopes[i-1] * slopes[i] / (slopes[i-1] + slopes[i]) : 0;
        return points.map(([px,py], i) => {
          if (!i) return `M${px} ${py}`;
          if (!s.smooth) return `L${px} ${py}`;
          const [ox,oy] = points[i-1], reach = (px - ox) / 3 * s.smooth / 100;
          return `C${[ox + reach, oy + tangent(i-1) * reach, px - reach, py - tangent(i) * reach].map(n => +n.toFixed(1)).join(' ')} ${px} ${py}`;
        }).join('');
      }).join('');
      const ticks = Array.from({length:s.ticks + 1}, (_, i) => 12 * i / s.ticks);
      return {
        html:`<main class="trend">
<h1>${t('六月，走得更远了','Walking further in June')}</h1>
<p class="unit">${t('每日步数，单位：千步 · 示例数据','Daily steps, in thousands · Sample data')}</p>
<div class="plot">
<div id="tip" aria-hidden="true"></div>
<input type="range" min="0" max="${values.length - 1}" value="${values.length - 1}" aria-label="${t('查看日期','Date')}">
<svg viewBox="0 0 360 190" aria-hidden="true">
${ticks.map(value => `<path class="grid" d="M34 ${y(value)}H346"/><text x="26" y="${y(value) + 4}" text-anchor="end">${+value.toFixed(1)}</text>`).join('\n')}
${[0,4,9,13].map(day => `<text x="${x(day)}" y="184" text-anchor="middle">${t(`6/${day + 1}`,`Jun ${day + 1}`)}</text>`).join('')}
<path class="line" d="${path}"/>
<path id="guide" d="M0 12V162"/><circle id="dot" r="5"/>
</svg>
</div>
<details><summary>${t('查看数据表','View data table')}</summary><table><thead><tr><th scope="col">${t('日期','Date')}</th><th scope="col">${t('千步','Thousand steps')}</th></tr></thead><tbody>${values.map((value, day) => `<tr><th scope="row">${date(day)}</th><td>${value ?? t('无记录','No record')}</td></tr>`).join('')}</tbody></table></details>
</main>`,
        css:`body{align-items:flex-start;background:#dfe9f3}
.trend{width:100%;max-width:420px;padding:18px 22px;border-radius:20px;background:#fcfdfe;color:#22303d}
.trend h1{margin:0;font-size:24px}
.unit{margin:8px 0 12px;font-size:12px;color:#566573}
.plot{position:relative;padding-top:30px}
.plot svg{display:block;width:100%;border-radius:6px;overflow:visible}
.plot text{fill:#566573;font-size:12px;font-variant-numeric:tabular-nums}
.grid{stroke:#dce4eb;stroke-width:1}
.line{fill:none;stroke:${s.accent};stroke-width:${s.width};stroke-linecap:round;stroke-linejoin:round}
#guide{stroke:#7c8b99;stroke-width:1}
#dot{fill:${s.accent};stroke:#fcfdfe;stroke-width:2}
#tip{position:absolute;top:0;left:clamp(66px,var(--x),100% - 66px);padding:4px 10px;border-radius:7px;background:#22303d;color:#fff;font-size:12px;line-height:1.5;white-space:nowrap;transform:translateX(-50%)}
/* An invisible slider over the plot handles arrow keys, touch, and screen readers. */
.plot input{position:absolute;z-index:1;top:30px;bottom:0;left:calc(9.44% - 8px);width:calc(86.67% + 16px);height:auto;margin:0;opacity:0;cursor:crosshair}
.plot input:focus-visible+svg{outline:3px solid #22303d;outline-offset:4px}
details{margin-top:14px;font-size:12px}
summary{min-height:28px;cursor:pointer}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{padding:6px 0;border-top:1px solid #dce4eb;text-align:left}
td,thead th:last-child{text-align:right}
@media(max-width:400px){body{padding:12px}.trend{padding:16px}}`,
        js:`const values=${JSON.stringify(values)},dates=${JSON.stringify(values.map((_, day) => date(day)))};
const input=document.querySelector('.plot input'),tip=document.querySelector('#tip'),dot=document.querySelector('#dot'),guide=document.querySelector('#guide');
function show(){
  const day=Number(input.value),value=values[day],x=34+day*24;
  const text=dates[day]+${JSON.stringify(t('：',': '))}+(value===null?${JSON.stringify(t('无记录','no record'))}:value+${JSON.stringify(t(' 千步','k steps'))});
  tip.textContent=text;
  tip.style.setProperty('--x',x/360*100+'%');
  input.setAttribute('aria-valuetext',text);
  guide.setAttribute('transform','translate('+x+')');
  dot.style.display=value===null?'none':'';
  if(value!==null){dot.setAttribute('cx',x);dot.setAttribute('cy',162-value*12.5);}
}
input.addEventListener('input',show);
input.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse')return;
  const box=input.getBoundingClientRect();
  input.value=Math.round((event.clientX-box.left-8)/(box.width-16)*(values.length-1));
  show();
});
show();`,
      };
    },
  },
  'bottom-sheet': {
    reveal:key => `document.querySelector('#open').click();${key === 'duration' ? '' : settle}`,
    height:420,
    controls:[range('height',['最大高度','Maximum height'],75,50,92,'%'),range('radius',['顶部圆角','Top radius'],24,0,40),range('dim',['遮罩浓度','Backdrop opacity'],40,10,75,'%'),range('duration',['滑入时长','Slide duration'],280,0,600,'ms',20)],
    build:(s,t) => ({
      html:`<main class="places">
<span class="eyebrow">${t('附近的公园','PARKS NEARBY')}</span>
<h1>${t('今天去哪里走走？','Where to walk today?')}</h1>
<button type="button" class="action" id="open">${t('排序方式','Sort by')}<strong id="current">${t('距离最近','Nearest')}</strong></button>
</main>
<dialog id="sheet" aria-labelledby="sheet-title">
<form method="dialog">
<header><div class="handle" aria-hidden="true"></div><h1 id="sheet-title">${t('排序方式','Sort by')}</h1><button type="button" class="close" aria-label="${t('关闭','Close')}">×</button></header>
<div class="options">
${[t('距离最近','Nearest'),t('人少安静','Quietest'),t('树荫最多','Most shade'),t('适合带狗','Dog friendly'),t('开放到最晚','Open latest')].map((name, i) => `<label><input type="radio" name="sort" value="${name}"${i ? '' : ' checked'}>${name}</label>`).join('\n')}
</div>
<footer><button class="apply" value="apply">${t('应用','Apply')}</button></footer>
</form>
</dialog>`,
      css:`body{background:#f3dbe6}
.places{width:100%;max-width:340px}
.places h1{font-size:30px}
.places .action{min-height:48px;background:#4f2139;color:#fff;font-size:13px}
dialog{width:min(480px,100%);max-width:none;max-height:${s.height}vh;max-height:${s.height}dvh;margin:auto auto 0;padding:0;border:0;border-radius:${s.radius}px ${s.radius}px 0 0;overflow:hidden;background:#fffafc;color:#35202b;transform:translateY(100%);transition:transform ${s.duration}ms cubic-bezier(.2,.8,.2,1),display ${s.duration}ms,overlay ${s.duration}ms;transition-behavior:allow-discrete}
dialog[open]{display:flex;transform:translateY(var(--drag,0px))}
dialog.dragging{transition:none}
dialog:modal{overscroll-behavior:contain}
dialog::backdrop{overflow:hidden;overscroll-behavior:contain;background:rgb(53 20 37 / 0%);transition:background-color ${s.duration}ms,display ${s.duration}ms,overlay ${s.duration}ms;transition-behavior:allow-discrete}
dialog[open]::backdrop{background:rgb(53 20 37 / ${s.dim}%)}
@starting-style{
  dialog[open]{transform:translateY(100%)}
  dialog[open]::backdrop{background:rgb(53 20 37 / 0%)}
}
dialog form{display:flex;flex:1;flex-direction:column;min-width:0;min-height:0}
header{position:relative;flex:none;padding:26px 68px 12px 22px;cursor:grab;touch-action:none;user-select:none}
.handle{position:absolute;top:10px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:5px;background:#a9899a}
header h1{margin:0;font-size:21px}
.close{position:absolute;top:16px;right:14px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:24px;line-height:1}
.close:hover{background:#f6e5ed}
.options{flex:1;min-height:0;padding:0 22px;overflow-y:auto;overscroll-behavior:contain}
.options label{display:flex;align-items:center;gap:12px;min-height:48px;border-top:1px solid #efdde6;font-size:14px}
.options input{width:20px;height:20px;margin:0;accent-color:#8f3763}
footer{flex:none;padding:12px 22px max(16px,env(safe-area-inset-bottom));border-top:1px solid #efdde6}
.apply{width:100%;min-height:46px;border:0;border-radius:12px;background:#8f3763;color:#fff;font-size:14px;font-weight:700}`,
      js:`const sheet=document.querySelector('#sheet'),header=sheet.querySelector('header'),current=document.querySelector('#current');
document.querySelector('#open').addEventListener('click',()=>{
  sheet.returnValue='';
  sheet.style.removeProperty('--drag');
  sheet.querySelectorAll('input').forEach(input=>{input.checked=input.value===current.textContent;});
  sheet.showModal();
  sheet.querySelector('input:checked').focus();
});
sheet.querySelector('.close').addEventListener('click',()=>sheet.close());
sheet.addEventListener('close',()=>{if(sheet.returnValue==='apply')current.textContent=sheet.querySelector('input:checked').value;});
// The form fills the sheet, so a press that lands on the dialog itself is on the backdrop.
let outside=false;
sheet.addEventListener('pointerdown',event=>{outside=event.target===sheet;});
sheet.addEventListener('click',event=>{if(outside&&event.target===sheet)sheet.close();});
// Dragging the header down is a shortcut. The close button and Escape always work.
let start=null;
const distance=event=>Math.max(0,event.clientY-start);
header.addEventListener('pointerdown',event=>{
  if(event.button!==0||event.target.closest('button'))return;
  start=event.clientY;header.setPointerCapture(event.pointerId);sheet.classList.add('dragging');
});
header.addEventListener('pointermove',event=>{if(start!==null)sheet.style.setProperty('--drag',distance(event)+'px');});
function release(event){
  if(start===null)return;
  const far=event.type==='pointerup'&&distance(event)>70;
  start=null;
  sheet.classList.remove('dragging');
  if(far)sheet.close();else sheet.style.removeProperty('--drag');
}
header.addEventListener('pointerup',release);
header.addEventListener('pointercancel',release);`,
    }),
  },
  'gallery-snap-track': {
    height:400,
    controls:[range('width',['卡片宽度','Card width'],72,45,100,'%'),range('gap',['卡片间距','Card gap'],14,0,32),range('radius',['卡片圆角','Card radius'],18,0,36),choice('snap',['吸附方式','Snapping'],'mandatory',[['mandatory',['总是对齐','Always align']],['proximity',['靠近才对齐','Align when near']]])],
    build:(s,t) => ({
      html:`<section class="gallery" aria-roledescription="${t('轮播','carousel')}" aria-label="${t('旅途明信片','Travel postcards')}">
<div class="bar"><h1>${t('旅途明信片','Travel postcards')}</h1><span id="page" role="status">1 / 5</span>
<button type="button" id="previous" aria-label="${t('上一张','Previous')}">←</button><button type="button" id="next" aria-label="${t('下一张','Next')}">→</button></div>
<div class="track" tabindex="0" role="group" aria-label="${t('明信片，可左右滚动','Postcards, scroll sideways')}">
${[[t('清晨的山','Mountain morning'),'#f3c9a5','#4f6d7a'],[t('盐田','Salt fields'),'#cfe3ea','#d98f6c'],[t('松林小路','Pine trail'),'#d7e4c0','#3f6149'],[t('夜航','Night crossing'),'#37446b','#f0d58a'],[t('橘子市场','Citrus market'),'#f8dfa0','#d9662b']].map(([name,sky,shape], i) => `<figure role="group" aria-roledescription="${t('幻灯片','slide')}" aria-label="${t(`第 ${i + 1} 张，共 5 张`,`${i + 1} of 5`)}" style="--sky:${sky};--shape:${shape}"><div class="art art-${i + 1}" aria-hidden="true"></div><figcaption>${name}</figcaption></figure>`).join('\n')}
</div>
</section>`,
      css:`body{background:#dbe7f0}
.gallery{width:100%;max-width:430px;color:#20303d}
.bar{display:flex;align-items:center;gap:8px;margin-bottom:16px}
.bar h1{flex:1;margin:0;font-size:23px}
#page{margin-right:6px;font-size:13px;font-variant-numeric:tabular-nums}
.bar button{width:44px;height:44px;padding:0;border:1px solid #64798a;border-radius:50%;background:#fff;color:inherit}
.bar button[aria-disabled=true]{opacity:.45;cursor:default}
.track{display:flex;gap:${s.gap}px;padding-bottom:10px;overflow-x:auto;scroll-snap-type:x ${s.snap};overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#64798a transparent}
.track figure{flex:0 0 ${s.width}%;min-width:0;margin:0;border-radius:${s.radius}px;overflow:hidden;background:#fff;scroll-snap-align:start}
/* Room after the last card, so it can align to the start like the others. */
.track::after{content:'';flex:0 0 calc(${100 - s.width}% - ${s.gap}px)}
.art{position:relative;height:190px;overflow:hidden;background:var(--sky)}
.art::before,.art::after{content:'';position:absolute;background:var(--shape)}
.art-1::before{left:-10%;bottom:-70px;width:190px;height:190px;transform:rotate(45deg)}
.art-1::after{right:-20px;bottom:-95px;width:180px;height:180px;transform:rotate(45deg);opacity:.65}
.art-2::before{inset:62% 0 0;opacity:.75}
.art-2::after{left:58%;top:28%;width:54px;height:54px;border-radius:50%}
.art-3::before{left:18%;bottom:0;width:64px;height:150px;border-radius:50% 50% 0 0/80% 80% 0 0}
.art-3::after{left:48%;bottom:0;width:84px;height:110px;border-radius:50% 50% 0 0/80% 80% 0 0;opacity:.7}
.art-4::before{right:16%;top:16%;width:60px;height:60px;border-radius:50%}
.art-4::after{left:14%;bottom:22%;width:130px;height:36px;border-radius:0 0 60px 60px}
.art-5::before{left:14%;bottom:-30px;width:130px;height:130px;border-radius:50%}
.art-5::after{left:46%;bottom:18px;width:96px;height:96px;border-radius:50%;opacity:.7}
figcaption{padding:14px 16px;font-size:14px;font-weight:700}
@media(prefers-reduced-motion:no-preference){.track{scroll-behavior:smooth}}`,
      js:`const track=document.querySelector('.track'),cards=[...track.children],page=document.querySelector('#page');
const previous=document.querySelector('#previous'),next=document.querySelector('#next');
let target=null,timer;
const position=card=>card.offsetLeft-cards[0].offsetLeft;
const nearest=()=>cards.reduce((best,card,i)=>Math.abs(position(card)-track.scrollLeft)<Math.abs(position(cards[best])-track.scrollLeft)?i:best,0);
function update(){
  const index=target??nearest(),label=index+1+' / '+cards.length;
  if(page.textContent!==label)page.textContent=label;
  // aria-disabled keeps keyboard focus on the button at either end.
  previous.setAttribute('aria-disabled',String(index===0));
  next.setAttribute('aria-disabled',String(index===cards.length-1));
}
function move(step){
  // Count from the card being scrolled to, so quick presses add up.
  const index=Math.min(cards.length-1,Math.max(0,(target??nearest())+step));
  if(index===(target??nearest()))return;
  target=index;
  track.scrollTo({left:position(cards[index])});
  update();
}
previous.addEventListener('click',()=>move(-1));
next.addEventListener('click',()=>move(1));
track.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{target=null;update();},140);if(target===null)update();});
update();`,
    }),
  },
  'scroll-stagger-reveal': {
    reveal:() => `scrollTo(0,document.querySelector('section').offsetTop);`,
    height:420,
    controls:[range('distance',['上移距离','Travel distance'],14,0,16),range('stagger',['错开时间','Stagger'],40,0,160,'ms',10),range('duration',['单项时长','Item duration'],420,150,900,'ms',30),range('threshold',['触发比例','Visible before start'],15,0,60,'%',5)],
    build:(s,t) => ({
      html:`<main class="week">
<header><span class="eyebrow">${t('社区课表','COMMUNITY CLASSES')}</span><h1>${t('这一周，学点新的。','Learn something new this week.')}</h1><p>${t('向下滚动，查看每天的课程 ↓','Scroll down for each day ↓')}</p></header>
${[[t('周一','Monday'),[t('陶艺入门','First pottery'),t('木勺雕刻','Spoon carving'),t('植物拓印','Leaf printing')]],[t('周三','Wednesday'),[t('手冲咖啡','Pour-over coffee'),t('家常发酵','Home ferments'),t('面包晚班','Evening bread')]],[t('周五','Friday'),[t('夜跑小组','Night run club'),t('城市观星','City stargazing'),t('合唱排练','Choir rehearsal')]],[t('周日','Sunday'),[t('旧衣改造','Mending circle'),t('二手书交换','Book swap'),t('河边写生','Riverside sketching')]]].map(([day,classes]) => `<section><h2>${day}</h2><ul class="group">${classes.map((name, i) => `<li style="--i:${i}"><span>${name}</span><small>${18 + i}:30</small></li>`).join('')}</ul></section>`).join('\n')}
</main>`,
      css:`body{display:block;background:#dcebe1;color:#1f352b}
.week{max-width:400px;margin:0 auto}
header{display:grid;align-content:center;min-height:260px}
header h1{font-size:34px}
header p{margin:0;font-size:13px}
section{padding-bottom:44px}
h2{margin:0 0 12px;font-size:15px}
.group{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.group li{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px;padding:0 18px;border-radius:14px;background:#fbfefb;font-size:14px}
.group small{color:#50655a;font-size:12px;font-variant-numeric:tabular-nums}
/* Only the script adds .waiting, so everything stays visible without it. */
.waiting li{opacity:0;transform:translateY(${s.distance}px)}
.shown li{transition:opacity ${s.duration}ms ease-out,transform ${s.duration}ms cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i) * ${s.stagger}ms)}`,
      js:`if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting||entry.intersectionRatio<${s.threshold / 100})return;
    entry.target.classList.add('shown');
    entry.target.classList.remove('waiting');
    observer.unobserve(entry.target);
  }),{threshold:${s.threshold / 100}});
  document.querySelectorAll('.group').forEach(group=>{group.classList.add('waiting');observer.observe(group);});
}`,
    }),
  },
};

const baseStyle = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Inter,-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;color:#292530;background:#f0edf6}h1{font-family:Georgia,'Songti SC',serif;line-height:1.15;letter-spacing:-.045em;margin:16px 0}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline:3px solid #6a39bf;outline-offset:4px}button{min-height:36px}.eyebrow{font-size:10px;letter-spacing:.1em;font-weight:700;line-height:1.5}.action{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:12px 15px;border:0;border-radius:9px;font-size:12px}[hidden]{display:none!important}@media(max-width:300px){body{padding:16px}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;

export function hasPatternLab(entryId) { return Object.hasOwn(specimens, entryId); }

export function mountPatternLab(root, {entry, lang = 0, copy, notify = () => {}} = {}) {
  if (!root || !hasPatternLab(entry?.id)) return null;
  const spec = specimens[entry.id];
  const t = (zh, en) => lang === 1 ? en : zh;
  const label = pair => pair[lang === 1 ? 1 : 0];
  const title = Array.isArray(entry.name) ? label(entry.name) : entry.id;
  let state = Object.fromEntries(spec.controls.map(control => [control.key, control.value]));
  let source = '', disposed = false;
  const controller = new AbortController();
  const listen = (node, type, listener) => node.addEventListener(type, listener, {signal:controller.signal});
  root.classList.add('pattern-lab');
  root.innerHTML = `<div class="pl-heading"><span>${t('交互实验室','Pattern lab')}</span><button type="button" data-pl-reset>${t('重置','Reset')}</button></div><iframe class="pl-frame" title="${escape(title+' · '+t('交互预览','Interactive preview'))}" sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer" style="height:${spec.height || 350}px"></iframe><form class="pl-controls" aria-label="${escape(t('调整预览参数','Adjust preview parameters'))}">${spec.controls.map(control => `<label class="pl-control${control.type==='color'?' pl-color':''}"><span>${escape(label(control.label))}</span>${control.type === 'select' ? `<select data-pl-key="${control.key}">${control.options.map(([value,text]) => `<option value="${value}" ${value===control.value?'selected':''}>${escape(label(text))}</option>`).join('')}</select>` : control.type === 'color' ? `<span class="pl-color-input"><input data-pl-key="${control.key}" type="color" value="${control.value}" aria-label="${escape(label(control.label))}"><output>${control.value}</output></span>` : `<span class="pl-range"><input data-pl-key="${control.key}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" aria-label="${escape(label(control.label))}"><output>${control.value}${control.unit}</output></span>`}</label>`).join('')}</form><div class="pl-code-actions"><button type="button" class="pl-copy" data-pl-copy>${t('复制完整 HTML','Copy complete HTML')} <span aria-hidden="true">↗</span></button><button type="button" data-pl-replay>${t('重新运行','Run again')}</button></div><details class="pl-code"><summary>${t('查看当前代码','View current code')}</summary><textarea readonly spellcheck="false" aria-label="${escape(t('当前参数对应的完整 HTML','Complete HTML with current parameters'))}" wrap="off"></textarea></details><p class="pl-status" role="status" aria-live="polite"></p>`;
  const frame = root.querySelector('iframe'), code = root.querySelector('textarea'), status = root.querySelector('.pl-status');
  const form = root.querySelector('form');
  listen(form,'submit',event=>event.preventDefault());
  function render(changed) {
    const {html,css,js=''} = spec.build(state,t);
    source = `<!doctype html>\n<html lang="${lang === 1 ? 'en' : 'zh-CN'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${escape(title)}</title>\n<style>\n${baseStyle}\n${css}\n</style>\n</head>\n<body>\n${html}\n<script>\n${js}\n</script>\n</body>\n</html>`;
    code.value = source;
    // Only the embedded preview relays Escape; the exported file has no host dependency.
    // A specimen with something open of its own uses Escape first.
    const relay = `<script>document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!event.defaultPrevented&&!document.querySelector('dialog[open]')){event.preventDefault();parent.postMessage({type:'interface-fieldbook:close-preview'},'*');}});</script>`;
    const reveal = changed && spec.reveal?.(changed);
    // Inert while it opens, so the preview cannot take focus from the control being adjusted.
    const still = value => `document.querySelectorAll('main,dialog').forEach(node=>{node.inert=${value};});`;
    frame.srcdoc = source.replace('</body>', () => relay + (reveal ? `<script>${still(true)}${reveal}${still(false)}</script>` : '') + '\n</body>');
    status.textContent = '';
  }
  for (const control of spec.controls) {
    const input = root.querySelector(`[data-pl-key="${control.key}"]`);
    listen(input,'input',()=>{
      if(control.type==='range') state[control.key] = Math.min(control.max,Math.max(control.min,Number(input.value)));
      else if(control.type==='color') state[control.key] = /^#[0-9a-f]{6}$/i.test(input.value) ? input.value : control.value;
      else state[control.key] = control.options.some(([value])=>value===input.value) ? input.value : control.value;
      const output = input.closest('label').querySelector('output');
      if(output) output.textContent = state[control.key] + (control.unit || '');
      render(control.key);
    });
  }
  listen(root.querySelector('[data-pl-reset]'),'click',()=>{
    state = Object.fromEntries(spec.controls.map(control=>[control.key,control.value]));
    form.reset();
    for (const control of spec.controls) {
      const input = root.querySelector(`[data-pl-key="${control.key}"]`);
      input.value = control.value;
      const output = input.closest('label').querySelector('output');
      if(output) output.textContent = control.value + (control.unit || '');
    }
    render();
    status.textContent = t('已恢复默认参数。','Default parameters restored.');
  });
  listen(root.querySelector('[data-pl-replay]'),'click',()=>render());
  listen(root.querySelector('[data-pl-copy]'),'click',async event=>{
    const button=event.currentTarget;
    button.disabled=true;
    let ok=false;
    try { ok=typeof copy==='function' && await copy(source); } catch { /* Keep a manual route available. */ }
    finally { if(!disposed)button.disabled=false; }
    if(disposed)return;
    const message=ok?t('完整 HTML 已复制。','Complete HTML copied.'):t('复制失败，请展开代码后手动复制。','Copy unavailable. Expand the code and copy it manually.');
    status.textContent=message;
    if(!ok){root.querySelector('details').open=true;code.focus();code.select();}
    notify(message);
  });
  render();
  return {getCode:()=>source, destroy(){disposed=true;controller.abort();frame.removeAttribute('srcdoc');}};
}
