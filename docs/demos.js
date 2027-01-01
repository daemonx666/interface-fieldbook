const reactive = new Set(['spring', 'slide', 'glow', 'particles', 'morph', 'type', 'reveal', 'ripple', 'flip', 'wave', 'spin', 'progress', 'skeleton', 'switch', 'menu', 'dialog', 'toast', 'tabs', 'form']);
const tones = ['iris', 'mint', 'amber', 'petal', 'sky', 'night', 'sand'];

const illustration = {
  glass: '<span class="d-glass"><i></i><i></i><i></i></span>',
  bento: '<span class="d-bento"><i>✦</i><i></i><i></i></span>',
  gradient: '<span class="d-gradient">Aa</span>',
  outline: '<span class="d-outline">Ab</span>',
  tiles: '<span class="d-tiles"><i></i><i></i><i></i><i></i></span>',
  form: '<span class="d-form"><i></i><i></i><i></i><b></b></span>',
  chart: '<span class="d-chart"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
  dialog: '<span class="d-dialog"><i></i><i></i><i></i><b></b></span>',
  masonry: '<span class="d-masonry"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
  tabs: '<span class="d-tabs"><i></i><i></i><i></i><b></b></span>',
  toast: '<span class="d-toast"><b>✓</b><i></i><i></i></span>',
  color: '<span class="d-color"><i></i><i></i><i></i><i></i></span>',
  poster: '<span class="d-poster"><b>Aa.</b><i></i><i></i></span>',
  table: '<span class="d-table"><i></i><i></i><i></i><i></i></span>',
  skeleton: '<span class="d-skeleton"><i></i><i></i><i></i></span>',
  switch: '<span class="d-switch"><i></i></span>',
  menu: '<span class="d-menu"><i></i><i></i><i></i></span>',
  card: '<span class="d-card"><b>✦</b><i></i><i></i></span>',
  border: '<span class="d-border">✧</span>',
  list: '<span class="d-list"><i></i><i></i><i></i></span>',
  spring: '<span class="d-button">↗</span>',
  slide: '<span class="d-window"><i></i><i></i><i></i></span>',
  glow: '<span class="d-button d-glow">✳</span>',
  particles: '<span class="d-particles"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b>✦</b></span>',
  morph: '<span class="d-morph"></span>',
  type: '<span class="d-type">Fieldwork<span></span></span>',
  mouse: '<span class="d-mouse"><i>✦</i><b>➤</b></span>',
  carousel: '<span class="d-carousel"><i>○</i><i>✦</i><i>◒</i></span>',
  scroll: '<span class="d-scroll"><i></i><i></i><i></i><i></i></span>',
  reveal: '<span class="d-window"><i></i><i></i><i></i></span>',
  ripple: '<span class="d-button">+</span>',
  flip: '<span class="d-flip"><i>01</i><b>02</b></span>',
  wave: '<span class="d-wave"><i></i><i></i><i></i><i></i><i></i></span>',
  spin: '<span class="d-spin"></span>',
  progress: '<span class="d-progress"><i></i></span>',
};

export function demoMode(entry) {
  if (entry.demo === 'mouse') return 'pointer';
  if (entry.demo === 'carousel') return 'carousel';
  if (entry.demo === 'scroll') return 'scroll';
  return reactive.has(entry.demo) ? 'play' : 'static';
}

export function demoMarkup(entry, lang) {
  const { demo, tone, id } = entry;
  const hash = [...id].reduce((value, letter) => (value * 31 + letter.charCodeAt(0)) >>> 0, 0);
  const palette = tones.includes(tone) ? tone : tones[hash % tones.length];
  const mode = demoMode(entry);
  const art = illustration[demo] ?? illustration.card;
  const visual = '<span class="d-art" aria-hidden="true">' + art + '</span>';
  const play = lang ? 'Try the interaction' : '试一试交互';
  const previous = lang ? 'Previous slide' : '上一张';
  const next = lang ? 'Next slide' : '下一张';
  const scroll = lang ? 'Scroll demonstration' : '滚动演示';
  let content = visual;
  if (mode === 'play' || mode === 'pointer') {
    content = '<button class="demo-play" type="button" aria-label="' + play + '">' + visual + '</button>';
  }
  if (mode === 'carousel') {
    content = visual + '<div class="demo-arrows"><button type="button" data-step="-1" aria-label="' + previous + '">←</button><button type="button" data-step="1" aria-label="' + next + '">→</button></div>';
  }
  if (mode === 'scroll') {
    content = '<div class="demo-scroll" tabindex="0" aria-label="' + scroll + '" role="region">' + visual + '</div>';
  }
  return '<div class="demo demo-' + demo + ' tone-' + palette + '">' + content + '</div>';
}

const symbols = ['○', '✦', '◒', '◇', '✳', '◉'];

export function bindDemos(surface) {
  surface.addEventListener('click', event => {
    const button = event.target.closest('.demo-play');
    if (button) {
      const demo = button.closest('.demo');
      demo.classList.toggle('demo-alternate');
      demo.classList.remove('demo-playing');
      void demo.offsetWidth;
      demo.classList.add('demo-playing');
    }

    const step = event.target.closest('[data-step]');
    if (step) {
      const demo = step.closest('.demo');
      const index = (+(demo.dataset.slide || 0) + +step.dataset.step + symbols.length) % symbols.length;
      demo.dataset.slide = index;
      demo.style.setProperty('--slide-index', index);
      demo.querySelectorAll('.d-carousel i').forEach((item, offset) => {
        item.textContent = symbols[(index + offset) % symbols.length];
      });
      demo.querySelector('.d-carousel').animate(
        [{ opacity: .5, transform: 'translateX(' + (Number(step.dataset.step) * 15) + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240, easing: 'ease-out' },
      );
    }
  });

  surface.addEventListener('pointermove', event => {
    const demo = event.target.closest('.demo-mouse');
    if (!demo || event.pointerType === 'touch') return;
    const bounds = demo.getBoundingClientRect();
    demo.style.setProperty('--mx', (event.clientX - bounds.left - bounds.width / 2) * .23 + 'px');
    demo.style.setProperty('--my', (event.clientY - bounds.top - bounds.height / 2) * .23 + 'px');
  });

  surface.addEventListener('pointerout', event => {
    const demo = event.target.closest('.demo-mouse');
    if (!demo || demo.contains(event.relatedTarget)) return;
    demo.style.removeProperty('--mx');
    demo.style.removeProperty('--my');
  });
}
