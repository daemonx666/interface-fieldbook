import { groups } from './categories.js';
import { visualEntries } from './visual-catalog.js';
import { motionEntries } from './motion-catalog.js';
import { fieldNotes } from './field-notes.js';
import { bindDemos, demoMarkup, demoMode } from './demos.js';
import { mountStudio } from './studio.js';
import { hasPatternLab, mountPatternLab } from './pattern-lab.js';
import { mountRecipes } from './recipes.js';

const entries = [...visualEntries, ...motionEntries, ...fieldNotes];
const byId = new Map(entries.map(entry => [entry.id, entry]));
const featuredIds = ['glassmorphism', 'bento-grid', 'button-spring-press', 'mesh-gradient', 'skeleton-loader'];
const featured = [
  ...featuredIds.map(id => byId.get(id)).filter(Boolean),
  ...entries.filter(entry => !featuredIds.includes(entry.id)),
];
const labels = new Map(groups.flatMap(group => group.items).map(([key, zh, en]) => [key, [zh, en]]));
const $ = selector => document.querySelector(selector);
const gallery = $('#gallery');
const filters = $('#filters');
const detail = $('#detail');
const query = $('#query');
const studioRoot = $('#studio');
const recipesRoot = $('#recipes');
const more = $('#more');
const pageSize = 24;
const prefix = 'interface-fieldbook:';
let lang = read('language', 0) === 1 ? 1 : 0;
let theme = read('theme', 'system');
let view = read('view', 'grid') === 'list' ? 'list' : 'grid';
let saved = new Set(Array.isArray(read('saved', [])) ? read('saved', []) : []);
let category = 'all';
let screen = 'library';
let visible = pageSize;
let detailId = '';
let detailOrigin = null;
let previousPage = 'library';
let recipeId = '';
let detailLab;
let disposeRecipes;
let pendingIdeas = [];
let studio;
let studioLanguage;
let timer;

const paths = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon: '<path d="M20.6 15.4A9 9 0 0 1 8.6 3.4a9 9 0 1 0 12 12Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4V4Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.24.8-.54v-2.06c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.15 1.72 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.29-5.11-1.25-5.11-5.55 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.58 0c2.13-1.45 3.07-1.15 3.07-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.31-2.63 5.26-5.13 5.54.4.35.76 1.03.76 2.08v3.08c0 .31.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>',
};

const aliases = {
  'glassmorphism': '磨砂玻璃 毛玻璃 frost translucent',
  'bento-grid': '便当盒 卡片 磁贴 宫格',
  'button-spring-press': '弹性动效 回弹 弹跳 bounce',
  'mesh-gradient': '弥散渐变 色块',
  'skeleton-loader': '加载 loading placeholder',
};

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
  catch { return fallback; }
}

function save(key, value) {
  try { localStorage.setItem(prefix + key, JSON.stringify(value)); }
  catch { /* Browsing remains available with storage restricted. */ }
}

function t(zh, en) { return lang ? en : zh; }

function svg(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, symbol => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[symbol]);
}

function localized(pair) { return pair[lang]; }

function countText(count) { return t(count + ' 条', count + (count === 1 ? ' entry' : ' entries')); }

function setTheme() {
  const useDark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = useDark ? 'dark' : 'light';
  const button = $('#theme');
  button.innerHTML = svg(useDark ? 'sun' : 'moon');
  button.setAttribute('aria-label', useDark ? t('切换至浅色', 'Switch to light theme') : t('切换至深色', 'Switch to dark theme'));
  document.querySelector('meta[name="theme-color"]').content = useDark ? '#191820' : '#f6f5ef';
}

function translatePage() {
  document.documentElement.lang = t('zh-CN', 'en');
  document.title = t('界面手册 · Interface Fieldbook', 'Interface Fieldbook · UI Patterns and Prompts');
  $('.skip').textContent = t('跳至图鉴', 'Skip to catalog');
  $('#top-nav').setAttribute('aria-label', t('主导航', 'Main navigation'));
  $('[data-route="library"]').textContent = t('图鉴', 'Catalog');
  $('[data-route="recipes"]').textContent = t('场景方案', 'Scenarios');
  $('[data-route="saved"]').textContent = t('收藏', 'Saved');
  $('[data-route="studio"]').textContent = t('工作台', 'Studio');
  $('#language').textContent = t('EN', '中文');
  $('#language').setAttribute('aria-label', t('Switch to English', '切换至中文'));
  $('#hero-title').innerHTML = t('界面手册', 'Interface Fieldbook') + '<span aria-hidden="true">.</span>';
  $('#hero-summary').textContent = t('查找 UI 模式，试一试交互，复制提示词。也可以把喜欢的模式放进工作台，组合成自己的界面。', 'Explore UI patterns, try the interactions, and copy prompts. Bring your favorites into the studio to compose an interface.');
  query.placeholder = t('搜索玻璃拟态、弹性动效、Bento Grid…', 'Search glassmorphism, spring motion, bento grid…');
  query.setAttribute('aria-label', t('搜索图鉴', 'Search the catalog'));
  $('#feature-link').setAttribute('aria-label', t('查看便当盒布局', 'Explore bento grid'));
  $('#feature-title').textContent = t('便当盒布局', 'Bento grid');
  $('.hero-art-bottom').textContent = t('Bento Grid', 'Modular layout');
  $('#filter-title').textContent = t('分类', 'Categories');
  filters.setAttribute('aria-label', t('效果分类', 'Pattern categories'));
  $('#sort-label').textContent = t('排序', 'Sort');
  $('#sort option[value="featured"]').textContent = t('推荐顺序', 'Featured');
  $('#sort option[value="name"]').textContent = t('按名称', 'By name');
  $('#prompt-index').textContent = t('提示词索引', 'Prompt index');
  $('#privacy-link').textContent = t('隐私', 'Privacy');
  $('#contribute').textContent = t('参与贡献 ↗', 'Contribute ↗');
  setTheme();
}

function filterButton(key, label, count) {
  return '<button type="button" class="filter" data-category="' + key + '" aria-pressed="' +
    (key === category) + '">' + escape(label) + '<span aria-hidden="true">' + count + '</span></button>';
}

function renderFilters() {
  const candidates = screen === 'saved' ? entries.filter(entry => saved.has(entry.id)) : entries;
  const counts = new Map();
  for (const entry of candidates) counts.set(entry.category, (counts.get(entry.category) || 0) + 1);

  filters.innerHTML = '<div class="filter-group">' +
    filterButton('all', t('全部条目', 'All patterns'), candidates.length) + '</div>' + groups.map(group =>
    '<div class="filter-group"><h3>' + localized(group.title) + '</h3>' +
    group.items.map(([key, zh, en]) => filterButton(key, t(zh, en), counts.get(key) || 0)).join('') + '</div>',
  ).join('');
}

function bookmarkButton(entry) {
  const selected = saved.has(entry.id);
  const hint = selected ? t('取消收藏', 'Remove from saved') : t('收藏', 'Save');
  return '<button class="icon-button bookmark" type="button" data-bookmark="' + entry.id +
    '" aria-pressed="' + selected + '" aria-label="' + escape(hint + ' · ' + localized(entry.name)) +
    '" title="' + escape(hint) + '">' + svg('bookmark') + '</button>';
}

function card(entry) {
  return '<article class="entry-card">' + demoMarkup(entry, lang) +
    '<div class="card-heading"><a href="#entry/' + entry.id + '" data-entry="' + entry.id +
    '"><h3>' + escape(localized(entry.name)) + '</h3><small lang="' + t('en', 'zh-CN') + '">' +
    escape(entry.name[1 - lang]) + '</small></a>' + bookmarkButton(entry) + '</div></article>';
}

const searchIndex = new Map(entries.map(entry => [entry.id,
  [...entry.name, ...entry.summary, ...labels.get(entry.category), ...(entry.tags || []), entry.id, aliases[entry.id] || '']
    .join(' ').toLowerCase().normalize('NFKC'),
]));

function renderGallery() {
  const words = query.value.toLowerCase().normalize('NFKC').trim().split(/\s+/).filter(Boolean);
  const results = featured.filter(entry =>
    (screen !== 'saved' || saved.has(entry.id)) && (category === 'all' || entry.category === category) &&
    words.every(word => searchIndex.get(entry.id).includes(word)),
  );
  if ($('#sort').value === 'name') {
    results.sort((a, b) => localized(a.name).localeCompare(localized(b.name), t('zh-CN', 'en')));
  }

  const title = category !== 'all' ? localized(labels.get(category)) :
    screen === 'saved' ? t('我的收藏', 'Saved patterns') : t('全部条目', 'All patterns');
  $('#results-title').textContent = title;
  $('#result-count').textContent = countText(results.length);
  gallery.dataset.view = view;
  gallery.removeAttribute('aria-busy');

  if (results.length) {
    gallery.innerHTML = results.slice(0, visible).map(card).join('');
  } else {
    const isEmptyCollection = screen === 'saved' && !saved.size;
    const message = isEmptyCollection ? t('点按条目右侧的书签图标，将它加入收藏。', 'Use a pattern’s bookmark button to save it here.') :
      t('没有匹配的条目。试试其他关键词或分类。', 'No matching patterns. Try another keyword or category.');
    gallery.innerHTML = '<div class="empty">' + message + '</div>';
  }
  more.hidden = visible >= results.length;
  more.textContent = t('再看 ' + Math.min(pageSize, results.length - visible) + ' 条', 'Show ' + Math.min(pageSize, results.length - visible) + ' more');

  filters.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', button.dataset.category === category));
  $('#view').innerHTML = ['grid', 'list'].map(mode => {
    const hint = mode === 'grid' ? t('网格视图', 'Grid view') : t('列表视图', 'List view');
    return '<button class="icon-button" type="button" data-view-mode="' + mode + '" aria-label="' + hint +
      '" title="' + hint + '" aria-pressed="' + (mode === view) + '">' + svg(mode) + '</button>';
  }).join('');
}

function notify(message) {
  const node = detail.open ? $('#detail-message') : $('#message');
  document.querySelectorAll('.message').forEach(messageNode => { messageNode.hidden = true; });
  node.hidden = false;
  node.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => { node.hidden = true; }, 2700);
}

function reportCopy(ok, kind) {
  if (!ok) return notify(t('无法访问剪贴板，请手动复制。', 'Clipboard unavailable. Copy the text manually.'));
  notify(kind === 'link' ? t('链接已复制', 'Link copied') : t('提示词已复制', 'Prompt copied'));
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    const active = document.activeElement;
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    (detail.open ? detail : document.body).append(field);
    field.select();
    try { return document.execCommand('copy'); }
    catch { return false; }
    finally {
      field.remove();
      if (active instanceof HTMLElement) active.focus();
    }
  }
}

function showDetail(entry) {
  detailId = entry.id;
  const mode = demoMode(entry);
  const hint = {
    pointer: t('移动指针或点按预览', 'Move the pointer or tap to try'),
    play: t('点按预览以触发效果', 'Activate the preview to play'),
    carousel: t('用箭头切换预览', 'Use the arrows to browse'),
    scroll: t('在预览内滚动', 'Scroll inside the preview'),
    static: t('设计示意', 'Pattern illustration'),
  }[mode];

  const adjustable = hasPatternLab(entry.id);
  const preview = adjustable ? '<div class="pattern-lab-root"></div>' :
    demoMarkup(entry, lang) + '<p class="demo-label">' + hint + '</p>';
  detailLab?.destroy?.();
  detailLab = undefined;
  detail.classList.toggle('has-pattern-lab', adjustable);
  detail.innerHTML = '<div class="detail-layout"><div class="detail-preview">' + preview +
    '</div><div class="detail-copy"><div class="detail-top"><p>' +
    escape(localized(labels.get(entry.category))) + '</p><button type="button" autofocus class="icon-button" data-detail-action="close" aria-label="' + t('关闭详情', 'Close details') +
    '">' + svg('close') + '</button></div><h2 id="detail-title">' + escape(localized(entry.name)) +
    '</h2><p class="detail-alt" lang="' + t('en', 'zh-CN') + '">' + escape(entry.name[1 - lang]) +
    '</p><p class="detail-summary">' + escape(localized(entry.summary)) + '</p><h3>' +
    t('实现提示词', 'Implementation prompt') + '</h3><p class="prompt">' + escape(localized(entry.recipe)) +
    '</p><div class="detail-actions"><button class="primary" type="button" data-detail-action="copy">' +
    t('复制提示词', 'Copy prompt') + '</button><button class="secondary" type="button" data-detail-action="studio">' +
    t('加入工作台', 'Add to studio') + '</button><button class="icon-button" type="button" data-detail-action="share" aria-label="' +
    t('复制链接', 'Copy link') + '" title="' + t('复制链接', 'Copy link') + '">↗</button>' +
    bookmarkButton(entry) + '</div></div></div><p role="status" id="detail-message" class="message" hidden></p>';
  if (!detail.open) detail.showModal();
  if (adjustable) detailLab = mountPatternLab($('.pattern-lab-root'), { entry, lang, copy, notify });
}

function toggleBookmark(id) {
  const entry = byId.get(id);
  if (!entry) return;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  save('saved', [...saved]);

  if (screen === 'saved') {
    renderFilters();
    renderGallery();
  }

  document.querySelectorAll('[data-bookmark="' + id + '"]').forEach(button => {
    const target = document.createElement('template');
    target.innerHTML = bookmarkButton(entry);
    const replacement = target.content.firstElementChild;
    for (const attribute of ['aria-pressed', 'aria-label', 'title']) {
      button.setAttribute(attribute, replacement.getAttribute(attribute));
    }
  });
  notify(saved.has(id) ? t('已加入收藏', 'Saved to your collection') : t('已取消收藏', 'Removed from saved'));
}

function pageHash() {
  return screen === 'recipes' && recipeId ? 'recipes/' + recipeId : screen;
}

function readRoute(hash) {
  if (hash === 'recipes' || hash.startsWith('recipes/')) {
    return { page: 'recipes', scenario: hash.slice('recipes/'.length) };
  }
  return { page: hash === 'studio' || hash === 'saved' ? hash : 'library', scenario: '' };
}

function openStudio(ids) {
  pendingIdeas = ids;
  location.hash = 'studio';
}

function renderScreen(next, scenario = '') {
  const changed = next !== screen;
  const recipeChanged = recipeId !== scenario;
  disposeRecipes?.();
  disposeRecipes = undefined;
  screen = next;
  recipeId = scenario;
  const isCatalog = screen === 'library' || screen === 'saved';
  $('#library').hidden = !isCatalog;
  studioRoot.hidden = screen !== 'studio';
  recipesRoot.hidden = screen !== 'recipes';
  $('.skip').setAttribute('href', '#' + (isCatalog ? 'library' : screen));
  $('.skip').textContent = screen === 'studio' ? t('跳至工作台', 'Skip to studio') :
    screen === 'recipes' ? t('跳至场景方案', 'Skip to scenarios') : t('跳至图鉴', 'Skip to catalog');
  document.querySelectorAll('[data-route]').forEach(link => {
    if (link.dataset.route === screen) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (screen === 'studio') {
    if (!studio || studioLanguage !== lang) {
      studio?.destroy?.();
      studio = mountStudio(studioRoot, {
        entries, lang, onClose: () => { location.hash = previousPage; },
        notify, copy,
      });
      studioLanguage = lang;
    }
    if (pendingIdeas.length) {
      studio.addIdeas(pendingIdeas);
    }
    pendingIdeas = [];
    if (changed) window.scrollTo(0, 0);
    return;
  }

  previousPage = pageHash();
  if (screen === 'recipes') {
    disposeRecipes = mountRecipes(recipesRoot, { entries, lang, recipeId, copy, notify, onStudio: openStudio });
    if (changed || recipeChanged) window.scrollTo(0, 0);
    return;
  }

  if (changed) {
    category = 'all';
    visible = pageSize;
    query.value = '';
    window.scrollTo(0, 0);
  }
  renderFilters();
  renderGallery();
}

function navigate() {
  const hash = location.hash.slice(1);
  const entry = hash.startsWith('entry/') ? byId.get(hash.slice(6)) : undefined;
  if (entry) {
    if (screen === 'studio') {
      const destination = readRoute(previousPage);
      renderScreen(destination.page, destination.scenario);
    }
    showDetail(entry);
    return;
  }
  const destination = readRoute(hash);
  const changed = destination.page !== screen || destination.scenario !== recipeId;
  const movingBetweenRecipes = screen === 'recipes' && destination.page === 'recipes' && changed;

  if (detail.open) detail.close();
  detailLab?.destroy?.();
  detailLab = undefined;
  detailId = '';
  if (changed) renderScreen(destination.page, destination.scenario);
  if (movingBetweenRecipes) recipesRoot.focus({ preventScroll: true });
  if (detailOrigin?.isConnected && !changed) detailOrigin.focus();
  detailOrigin = null;
}

function closeDetail() {
  if (!detail.open) return;
  history.replaceState(null, '', '#' + pageHash());
  navigate();
}

$('#github').innerHTML = svg('github');
$('#search-icon').innerHTML = svg('search');
translatePage();
renderScreen('library');
navigate();

bindDemos(gallery);
bindDemos(detail);
window.addEventListener('hashchange', navigate);
window.addEventListener('message', event => {
  const frame = detail.querySelector('.pattern-lab-root iframe');
  if (detail.open && frame && event.source === frame.contentWindow &&
      event.data?.type === 'interface-fieldbook:close-preview') closeDetail();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', setTheme);

document.addEventListener('click', event => {
  const bookmark = event.target.closest('[data-bookmark]');
  if (bookmark) toggleBookmark(bookmark.dataset.bookmark);

  const entryLink = event.target.closest('a[href^="#entry/"]');
  if (entryLink && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) detailOrigin = entryLink;
});

$('#language').addEventListener('click', () => {
  lang = 1 - lang;
  save('language', lang);
  translatePage();
  renderScreen(screen, recipeId);
});
$('#theme').addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', theme);
  setTheme();
});
$('#search').addEventListener('submit', event => event.preventDefault());
query.addEventListener('input', () => { visible = pageSize; renderGallery(); });
$('#sort').addEventListener('change', () => { visible = pageSize; renderGallery(); });

$('#view').addEventListener('click', event => {
  const button = event.target.closest('[data-view-mode]');
  if (!button) return;
  view = button.dataset.viewMode;
  save('view', view);
  renderGallery();
  $('#view [data-view-mode="' + view + '"]').focus();
});

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  visible = pageSize;
  renderGallery();
});

more.addEventListener('click', () => {
  const index = visible;
  visible += pageSize;
  renderGallery();
  if (more.hidden) gallery.querySelectorAll('[data-entry]')[index]?.focus();
});

detail.addEventListener('cancel', event => { event.preventDefault(); closeDetail(); });
detail.addEventListener('click', async event => {
  if (event.target === detail) {
    const bounds = detail.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) closeDetail();
    return;
  }
  const action = event.target.closest('[data-detail-action]')?.dataset.detailAction;
  if (action === 'close') closeDetail();
  if (action === 'copy') reportCopy(await copy(localized(byId.get(detailId).recipe)), 'prompt');
  if (action === 'share') reportCopy(await copy(location.href), 'link');
  if (action === 'studio') openStudio([detailId]);
});

document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !event.target.closest?.('input, textarea, select, [contenteditable]') && (screen === 'library' || screen === 'saved') && !detail.open) {
    event.preventDefault();
    query.focus();
  }
});

$('.skip').addEventListener('click', event => {
  const target = document.getElementById(event.currentTarget.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  target.focus();
  target.scrollIntoView();
});
