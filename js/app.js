/**
 * CharMap — 공통 기능
 * 복사, 검색, localStorage, 다크모드, 토스트
 */

/* ========== 초성 검색 ========== */
const CHOSUNG = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

function getChosung(str) {
  return str.split('').map(ch => {
    const code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return ch;
    return CHOSUNG[Math.floor(code / 588)];
  }).join('');
}

function isChosung(str) {
  return str.split('').every(ch => CHOSUNG.includes(ch));
}

/* ========== 검색 엔진 ========== */
const SearchEngine = {
  search(items, query) {
    if (!query || !query.trim()) return items;
    const q = query.trim().toLowerCase();

    // 초성 검색
    if (isChosung(q)) {
      return items.filter(item => {
        const targets = [item.name_ko, ...(item.keywords_ko || [])];
        return targets.some(t => getChosung(t).includes(q));
      });
    }

    // 일반 검색 (한글 + 영어)
    return items.filter(item => {
      const fields = [
        item.name_ko, item.name_en,
        ...(item.keywords_ko || []),
        ...(item.keywords_en || []),
        item.category, item.subcategory || ''
      ].map(f => (f || '').toLowerCase());
      return fields.some(f => f.includes(q));
    });
  }
};

/* ========== 클립보드 복사 ========== */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${text} 복사됨!`);
    addToRecent(text);
    return true;
  } catch (err) {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`${text} 복사됨!`);
    addToRecent(text);
    return true;
  }
}

/* ========== 토스트 알림 ========== */
let toastTimer = null;
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon">✓</span> ${message}`;
  toast.classList.remove('show');
  void toast.offsetWidth; // reflow
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

/* ========== localStorage — 최근 사용 ========== */
const RECENT_KEY = 'charmap_recent';
const MAX_RECENT = 50;

function getRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
  } catch { return []; }
}

function addToRecent(char) {
  let list = getRecent();
  list = list.filter(c => c !== char);
  list.unshift(char);
  if (list.length > MAX_RECENT) list = list.slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  renderRecent();
}

function renderRecent() {
  const container = document.getElementById('recent-chars');
  if (!container) return;
  const list = getRecent();
  if (list.length === 0) {
    container.innerHTML = '<span class="empty-msg">아직 복사한 문자가 없습니다</span>';
    return;
  }
  container.innerHTML = list.slice(0, 20).map(ch =>
    `<div class="char-cell" onclick="copyToClipboard('${ch.replace(/'/g, "\\'")}')" title="클릭하여 복사">${ch}</div>`
  ).join('');
}

/* ========== localStorage — 즐겨찾기 ========== */
const FAV_KEY = 'charmap_favorites';

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY)) || [];
  } catch { return []; }
}

function toggleFavorite(char) {
  let list = getFavorites();
  if (list.includes(char)) {
    list = list.filter(c => c !== char);
    showToast(`${char} 즐겨찾기 해제`);
  } else {
    list.unshift(char);
    showToast(`${char} 즐겨찾기 추가`);
  }
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
  renderFavorites();
}

function renderFavorites() {
  const container = document.getElementById('favorite-chars');
  if (!container) return;
  const list = getFavorites();
  if (list.length === 0) {
    container.innerHTML = '<span class="empty-msg">즐겨찾기가 없습니다. 문자를 길게 누르면 추가됩니다.</span>';
    return;
  }
  container.innerHTML = list.map(ch =>
    `<div class="char-cell" onclick="copyToClipboard('${ch.replace(/'/g, "\\'")}')" title="클릭하여 복사">${ch}</div>`
  ).join('');
}

/* ========== 다크모드 ========== */
function initTheme() {
  const saved = localStorage.getItem('charmap_theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  updateThemeIcon();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('charmap_theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.textContent = isDark ? '☀️' : '🌙';
}

/* ========== 그리드 렌더링 ========== */
function renderCharGrid(containerId, items, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>검색 결과가 없습니다</p>
      </div>`;
    return;
  }

  const { showSubcategory = false, type = 'char' } = options;
  let html = '';
  let currentSubcat = '';

  items.forEach(item => {
    if (showSubcategory && item.subcategory && item.subcategory !== currentSubcat) {
      currentSubcat = item.subcategory;
      html += `<div class="subcategory-label">${currentSubcat}</div>`;
    }

    const displayChar = type === 'ascii' ? item.art : item.char;
    const escapedChar = (displayChar || '').replace(/'/g, "\\'").replace(/\\/g, '\\\\');
    const cellClass = type === 'emoticon' ? 'char-cell emoticon-cell'
                    : type === 'ascii' ? 'char-cell ascii-cell'
                    : 'char-cell';

    html += `<div class="${cellClass}" onclick="copyToClipboard('${escapedChar}')" title="${item.name_ko || ''}">
      ${displayChar}
      <span class="char-name">${item.name_ko || item.name_en || ''}</span>
    </div>`;
  });

  container.innerHTML = html;

  // Update count
  const countEl = document.getElementById('search-count');
  if (countEl) countEl.textContent = `${items.length}개 결과`;
}

/* ========== 카테고리 필터 ========== */
function initCategoryTabs(containerId, categories, onSelect) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `<button class="tab-btn active" data-cat="all">전체</button>` +
    categories.map(cat =>
      `<button class="tab-btn" data-cat="${cat.id}">${cat.label}</button>`
    ).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    onSelect(btn.dataset.cat);
  });
}

/* ========== Debounce ========== */
function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ========== 검색 초기화 ========== */
function initSearch(inputId, items, renderFn, options = {}) {
  const input = document.getElementById(inputId);
  if (!input) return;

  let currentCategory = 'all';

  const doSearch = debounce(() => {
    const query = input.value;
    let filtered = currentCategory === 'all'
      ? items
      : items.filter(i => i.category === currentCategory);
    filtered = SearchEngine.search(filtered, query);
    renderFn(filtered);
  }, 150);

  input.addEventListener('input', doSearch);

  // Return controller for category integration
  return {
    setCategory(cat) {
      currentCategory = cat;
      doSearch();
    },
    refresh() {
      doSearch();
    }
  };
}

/* ========== Mobile Nav ========== */
function initMobileNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  if (!hamburger || !links) return;

  hamburger.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ========== Init ========== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  renderRecent();
  renderFavorites();
});
