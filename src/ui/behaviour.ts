/**
 * Shared page behaviour — both the home page and the gallery run this.
 *
 * There is no framework and no re-rendering. Language is a class on <html>,
 * theme is a data attribute, filtering toggles one class per tile, and the four
 * click handlers are a single delegated listener. Everything below works
 * identically on either page because both agree on the same data attributes:
 *
 *   [data-lang]         language button, value "uz" | "en"
 *   [data-theme-toggle] the theme button
 *   [data-filter-grid]  the container being filtered
 *   [data-filter-key]   an item inside it, value = its group
 *   [data-filter-set]   a chip that selects a group ("all" shows everything)
 *   [data-count]        the visible-item counter
 *   [data-copy-zone]    a wrapper holding a .code block and a [data-copy] button
 */

type Lang = 'uz' | 'en';
type Theme = 'light' | 'dark';

const root = document.documentElement;

/** Writes the page in one assignment and adds the toast the copy button needs. */
export function mount(parts: string[]): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) throw new Error('#app is missing from the HTML shell');

  app.innerHTML = parts.join('') + `<div class="toast" data-toast><span data-toast-text></span></div>`;
}

/* ──────────────────────────────────────────────────────────────── language */

export function currentLang(): Lang {
  return root.classList.contains('lang-en') ? 'en' : 'uz';
}

function setLang(lang: Lang): void {
  root.className = `lang-${lang}`;
  root.lang = lang;
  remember('ua-lang', lang);
  syncControls();
}

/* ─────────────────────────────────────────────────────────────────── theme */

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

/** What the user is actually looking at — an explicit choice, or the system. */
function effectiveTheme(): Theme {
  const chosen = root.dataset['theme'];
  if (chosen === 'light' || chosen === 'dark') return chosen;
  return darkQuery.matches ? 'dark' : 'light';
}

function setTheme(theme: Theme): void {
  root.dataset['theme'] = theme;
  remember('ua-theme', theme);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0B0818' : '#ECEDFB';
  syncControls();
}

/** localStorage throws in private mode on some browsers; a failed write is not
 *  worth a broken page, so the whole thing is best-effort. */
function remember(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* the preference simply will not persist */
  }
}

/* ───────────────────────────────────────────────── labels that cannot be CSS
   Visible text ships in both languages and CSS hides one half. Attributes have
   no such trick, so the few aria-labels are written here on every change. */

const LABELS = {
  toLight: { uz: "Yorug' mavzuga o'tish", en: 'Switch to light theme' },
  toDark: { uz: "Qorong'i mavzuga o'tish", en: 'Switch to dark theme' },
  copied: { uz: 'Nusxalandi', en: 'Copied' },
  copyFailed: {
    uz: "Nusxalab bo'lmadi — matnni qo'lda belgilang",
    en: 'Copy failed — select the text manually',
  },
} as const;

function syncControls(): void {
  const lang = currentLang();

  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset['lang'] === lang));
  }

  const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (themeButton) {
    const next = effectiveTheme() === 'dark' ? LABELS.toLight : LABELS.toDark;
    themeButton.setAttribute('aria-label', next[lang]);
    themeButton.setAttribute('title', next[lang]);
  }
}

/* ────────────────────────────────────────────────────────────────── filter */

/** Hiding rather than re-rendering: tiles keep their state and their decoded
 *  images, so returning to "all" costs nothing. */
function applyFilter(value: string): void {
  const grid = document.querySelector<HTMLElement>('[data-filter-grid]');
  if (!grid) return;

  let shown = 0;
  for (const item of grid.querySelectorAll<HTMLElement>('[data-filter-key]')) {
    const visible = value === 'all' || item.dataset['filterKey'] === value;
    item.classList.toggle('is-off', !visible);
    if (visible) shown++;
  }

  for (const chip of document.querySelectorAll<HTMLButtonElement>('[data-filter-set]')) {
    chip.setAttribute('aria-pressed', String(chip.dataset['filterSet'] === value));
  }

  const countEl = document.querySelector<HTMLElement>('[data-count]');
  if (countEl) countEl.textContent = String(shown);
}

/* ──────────────────────────────────────────────────────────────────── copy */

async function handleCopy(button: HTMLButtonElement): Promise<void> {
  const zone = button.closest('[data-copy-zone]');
  const text = zone?.querySelector('.code')?.textContent;
  if (!text) return;

  const ok = await writeToClipboard(text);

  if (ok) {
    button.dataset['state'] = 'done';
    window.setTimeout(() => delete button.dataset['state'], 1600);
  }

  toast(ok ? LABELS.copied[currentLang()] : LABELS.copyFailed[currentLang()]);
}

/** navigator.clipboard needs a secure context; opening dist/index.html straight
 *  from disk is not one, and that is exactly how this page gets shared around. */
async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }

  try {
    const scratch = document.createElement('textarea');
    scratch.value = text;
    scratch.setAttribute('readonly', '');
    scratch.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.append(scratch);
    scratch.select();
    const ok = document.execCommand('copy');
    scratch.remove();
    return ok;
  } catch {
    return false;
  }
}

let toastTimer = 0;

function toast(message: string): void {
  const box = document.querySelector<HTMLElement>('[data-toast]');
  const text = document.querySelector<HTMLElement>('[data-toast-text]');
  if (!box || !text) return;

  text.textContent = message;
  box.dataset['show'] = '1';
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => delete box.dataset['show'], 1900);
}

/* ──────────────────────────────────────────────────────────────── entrance */

function observeReveals(): void {
  const revealables = document.querySelectorAll<HTMLElement>('.reveal');

  if (!('IntersectionObserver' in window)) {
    for (const el of revealables) el.classList.add('is-in');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  for (const el of revealables) observer.observe(el);
}

/* ──────────────────────────────────────────────────────────────────── boot */

export function boot(): void {
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const langButton = target.closest<HTMLButtonElement>('[data-lang]');
    if (langButton) {
      const value = langButton.dataset['lang'];
      if (value === 'uz' || value === 'en') setLang(value);
      return;
    }

    if (target.closest('[data-theme-toggle]')) {
      setTheme(effectiveTheme() === 'dark' ? 'light' : 'dark');
      return;
    }

    const filterChip = target.closest<HTMLButtonElement>('[data-filter-set]');
    if (filterChip) {
      applyFilter(filterChip.dataset['filterSet'] ?? 'all');
      return;
    }

    const copyBtn = target.closest<HTMLButtonElement>('[data-copy]');
    if (copyBtn) void handleCopy(copyBtn);
  });

  /* Until the user picks a side, the page follows the OS — including live changes. */
  darkQuery.addEventListener('change', () => {
    if (!root.dataset['theme']) syncControls();
  });

  observeReveals();
  syncControls();
}
