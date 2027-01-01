/* Parameterized, dependency-free specimens. Preview and clipboard use the same document. */
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const range = (key, label, value, min, max, unit = 'px', step = 1) => ({key, label, value, min, max, unit, step, type:'range'});
const color = (key, label, value) => ({key, label, value, type:'color'});
const readable = (hex, opacity = 1) => {
  const channels = hex.slice(1).match(/../g).map(channel => ((parseInt(channel,16) * opacity) + 255 * (1-opacity)) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  const luminance = channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
  return luminance > .25 ? '#211b34' : luminance > .179 ? '#000000' : '#ffffff';
};
const choice = (key, label, value, options) => ({key, label, value, options, type:'select'});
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
  root.innerHTML = `<div class="pl-heading"><span>${t('交互实验室','Pattern lab')}</span><button type="button" data-pl-reset>${t('重置','Reset')}</button></div><iframe class="pl-frame" title="${escape(title+' · '+t('交互预览','Interactive preview'))}" sandbox="allow-scripts" referrerpolicy="no-referrer" style="height:${spec.height || 350}px"></iframe><form class="pl-controls" aria-label="${escape(t('调整预览参数','Adjust preview parameters'))}">${spec.controls.map(control => `<label class="pl-control${control.type==='color'?' pl-color':''}"><span>${escape(label(control.label))}</span>${control.type === 'select' ? `<select data-pl-key="${control.key}">${control.options.map(([value,text]) => `<option value="${value}" ${value===control.value?'selected':''}>${escape(label(text))}</option>`).join('')}</select>` : control.type === 'color' ? `<span class="pl-color-input"><input data-pl-key="${control.key}" type="color" value="${control.value}" aria-label="${escape(label(control.label))}"><output>${control.value}</output></span>` : `<span class="pl-range"><input data-pl-key="${control.key}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" aria-label="${escape(label(control.label))}"><output>${control.value}${control.unit}</output></span>`}</label>`).join('')}</form><div class="pl-code-actions"><button type="button" class="pl-copy" data-pl-copy>${t('复制完整 HTML','Copy complete HTML')} <span aria-hidden="true">↗</span></button><button type="button" data-pl-replay>${t('重新运行','Run again')}</button></div><details class="pl-code"><summary>${t('查看当前代码','View current code')}</summary><textarea readonly spellcheck="false" aria-label="${escape(t('当前参数对应的完整 HTML','Complete HTML with current parameters'))}" wrap="off"></textarea></details><p class="pl-status" role="status" aria-live="polite"></p>`;
  const frame = root.querySelector('iframe'), code = root.querySelector('textarea'), status = root.querySelector('.pl-status');
  const form = root.querySelector('form');
  listen(form,'submit',event=>event.preventDefault());
  function render() {
    const {html,css,js=''} = spec.build(state,t);
    source = `<!doctype html>\n<html lang="${lang === 1 ? 'en' : 'zh-CN'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${escape(title)}</title>\n<style>\n${baseStyle}\n${css}\n</style>\n</head>\n<body>\n${html}\n<script>\n${js}\n</script>\n</body>\n</html>`;
    code.value = source;
    // Only the embedded preview relays Escape; the exported file has no host dependency.
    const relay = `<script>document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();parent.postMessage({type:'interface-fieldbook:close-preview'},'*');}});</script>`;
    frame.srcdoc = source.replace('</body>', relay + '\n</body>');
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
      render();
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
  listen(root.querySelector('[data-pl-replay]'),'click',render);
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
