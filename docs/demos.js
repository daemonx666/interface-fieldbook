import { charts } from './chart-specimens.js';

// How each specimen responds. Kinds that are not listed are static illustrations.
const modes = {
  play: ['spring', 'slide', 'glow', 'particles', 'morph', 'type', 'reveal', 'ripple', 'flip', 'wave', 'spin', 'progress', 'skeleton', 'switch', 'menu', 'dialog', 'toast', 'tabs', 'form',
    'shared', 'stack', 'filter', 'theme', 'columns', 'thumbs', 'lightbox', 'focus', 'fan', 'lanes'],
  loop: ['drift', 'prism', 'papers'],
  pointer: ['mouse'],
  hover: ['tilt'],
  carousel: ['carousel', 'deck'],
  scroll: ['scroll', 'sticky', 'hero'],
};
const tones = ['iris', 'mint', 'amber', 'petal', 'sky', 'night', 'sand'];

const illustration = {
  ...charts,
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
  drift: '<span class="d-drift"><i></i><i></i><i></i><b>Aa</b></span>',
  prism: '<span class="d-prism"><i></i><i></i><b>Aa</b></span>',
  papers: '<span class="d-papers"><i></i><i></i><i></i><b></b></span>',
  shared: '<span class="d-shared"><i></i><i></i><i></i><b data-flip></b><span></span><span></span></span>',
  stack: '<span class="d-stack"><b><i></i><i></i><i></i></b><b><i></i><i></i></b></span>',
  filter: '<span class="d-filter"><i></i><i></i><em></em>' + '<b data-flip>○</b><b data-flip>✦</b>'.repeat(3) + '</span>',
  theme: '<span class="d-theme">' + '<span><b></b><i></i><i></i><i></i></span>'.repeat(2) + '</span>',
  columns: '<span class="d-columns">' + '<b data-flip></b>'.repeat(6) + '</span>',
  thumbs: '<span class="d-thumbs"><i></i><i></i><i></i><i></i><b data-flip>✦</b><b data-flip>◒</b></span>',
  lightbox: '<span class="d-lightbox">' + '<i></i>'.repeat(6) + '<b data-flip>✦</b></span>',
  focus: '<span class="d-focus">' + '<i></i>'.repeat(5) + '<b>✦</b></span>',
  fan: '<span class="d-fan"><i>○</i><i>✦</i><i>◒</i><i>◇</i><i>✳</i></span>',
  lanes: '<span class="d-lanes">' + '<span></span>'.repeat(3) + '<i></i>'.repeat(5) + '<b data-flip></b></span>',
  tilt: '<span class="d-tilt"><b>✦</b><i></i><i></i></span>',
  deck: '<span class="d-deck"><i data-at="0">○</i><i data-at="1">✦</i><i data-at="2">◒</i><i data-at="3">◇</i><i data-at="4">✳</i><b>1 / 5</b></span>',
  sticky: '<span class="d-sticky"><i>1</i><i>2</i><i>3</i></span>',
  hero: '<span class="d-hero"><b>✦</b>' + '<i></i>'.repeat(8) + '</span>',
};

const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function demoMode(entry) {
  const mode = Object.keys(modes).find(key => modes[key].includes(entry.demo)) ?? 'static';
  return mode === 'loop' && prefersStill() ? 'static' : mode;
}

export function demoMarkup(entry, lang) {
  const { demo, tone, id } = entry;
  const hash = [...id].reduce((value, letter) => (value * 31 + letter.charCodeAt(0)) >>> 0, 0);
  const palette = tones.includes(tone) ? tone : tones[hash % tones.length];
  const mode = demoMode(entry);
  const art = illustration[demo] ?? illustration.card;
  const visual = '<span class="d-art" aria-hidden="true">' + art + '</span>';
  const play = lang ? 'Try the interaction' : '试一试交互';
  const loop = lang ? 'Play the animation' : '播放动画';
  const previous = lang ? 'Previous slide' : '上一张';
  const next = lang ? 'Next slide' : '下一张';
  const scroll = lang ? 'Scroll demonstration' : '滚动演示';
  let content = visual;
  if (mode === 'play' || mode === 'pointer') {
    content = '<button class="demo-play" type="button" aria-label="' + play + '">' + visual + '</button>';
  }
  if (mode === 'loop') {
    content = '<button class="demo-play" type="button" aria-pressed="false" aria-label="' + loop + '">' + visual + '</button>';
  }
  if (mode === 'carousel') {
    content = visual + '<div class="demo-arrows"><button type="button" data-step="-1" aria-label="' + previous + '">←</button><button type="button" data-step="1" aria-label="' + next + '">→</button></div>';
  }
  if (mode === 'scroll') {
    content = '<div class="demo-scroller" tabindex="0" aria-label="' + scroll + '" role="region">' + visual + '</div>';
  }
  return '<div class="demo demo-' + demo + ' tone-' + palette + '">' + content + '</div>';
}

const symbols = ['○', '✦', '◒', '◇', '✳', '◉'];

// FLIP: apply the new layout at once, then animate every marked item from where it was last seen.
function flip(demo, change) {
  const items = [...demo.querySelectorAll('[data-flip]')].map(node => (
    { node, from: node.getBoundingClientRect(), radius: parseFloat(getComputedStyle(node).borderRadius) }));
  for (const { node } of items) node.getAnimations().forEach(animation => animation.cancel());
  change();

  for (const { node, from, radius } of items) {
    const to = node.getBoundingClientRect();
    if (!to.width) continue;
    const x = from.width / to.width, y = from.height / to.height;
    node.animate(from.width ? {
      transformOrigin: ['0 0', '0 0'],
      transform: [`translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${x}, ${y})`, 'none'],
      borderRadius: [`${radius / x}px / ${radius / y}px`, getComputedStyle(node).borderRadius],
    } : { opacity: [0, 1] }, { duration: prefersStill() ? 0 : 340, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }
}

export function bindDemos(surface) {
  surface.addEventListener('click', event => {
    const button = event.target.closest('.demo-play');
    if (button) {
      const demo = button.closest('.demo');
      flip(demo, () => {
        const changed = demo.classList.toggle('demo-alternate');
        if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', changed);
      });
      demo.classList.remove('demo-playing');
      void demo.offsetWidth;
      demo.classList.add('demo-playing');
    }

    const step = event.target.closest('[data-step]');
    if (step) {
      const demo = step.closest('.demo');
      const deck = demo.querySelectorAll('.d-deck i');
      const count = deck.length || symbols.length;
      const index = (+(demo.dataset.slide || 0) + +step.dataset.step + count) % count;
      demo.dataset.slide = index;
      if (deck.length) {
        deck.forEach((card, offset) => { card.dataset.at = (offset - index + count) % count; });
        demo.querySelector('.d-deck b').textContent = index + 1 + ' / ' + count;
        return;
      }
      demo.style.setProperty('--slide-index', index);
      demo.querySelectorAll('.d-carousel i').forEach((item, offset) => {
        item.textContent = symbols[(index + offset) % symbols.length];
      });
      demo.querySelector('.d-carousel').animate(
        [{ opacity: .5, transform: 'translateX(' + (Number(step.dataset.step) * 15) + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: prefersStill() ? 0 : 240, easing: 'ease-out' },
      );
    }
  });

  surface.addEventListener('pointermove', event => {
    const demo = event.target.closest('.demo-mouse, .demo-tilt');
    if (!demo || event.pointerType === 'touch') return;
    const bounds = demo.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2, y = event.clientY - bounds.top - bounds.height / 2;
    const tilt = demo.matches('.demo-tilt');
    demo.style.setProperty('--mx', tilt ? x / bounds.width * 10 + 'deg' : x * .23 + 'px');
    demo.style.setProperty('--my', tilt ? y / bounds.height * -10 + 'deg' : y * .23 + 'px');
  });

  surface.addEventListener('pointerout', event => {
    const demo = event.target.closest('.demo-mouse, .demo-tilt');
    if (!demo || demo.contains(event.relatedTarget)) return;
    demo.style.removeProperty('--mx');
    demo.style.removeProperty('--my');
  });
}
