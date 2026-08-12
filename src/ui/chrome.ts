import { pair, esc } from './dom';

/**
 * The chrome — header and footer, shared by both pages.
 *
 * It lives apart from sections.ts on purpose: the gallery needs the shell but
 * none of the catalogue data, and a single import of sections.ts would drag
 * eighteen styles, twelve skills and every source entry into its bundle.
 */

/* ────────────────────────────────────────────────────────────────── header */

export type Page = 'home' | 'gallery';

/** Anchors have to resolve from either page, so links leaving the current one
 *  are written absolute and links staying on it stay as fragments. */
export function header(page: Page = 'home'): string {
  const home = page === 'home' ? '' : 'index.html';

  return `<header class="site-head">
      <div class="wrap site-head__in">
        <a class="brand" href="${page === 'home' ? '#top' : 'index.html'}">
          <span class="brand__mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          Uslub Arxivi
        </a>
        <nav class="site-nav" aria-label="${esc('Bo\'limlar / Sections')}">
          <a href="${home}#catalog">${pair('Katalog', 'Catalogue')}</a>
          <a href="${home}#skills">${pair('Prompt skillari', 'Prompt skills')}</a>
          <a href="${home}#guide">${pair('Claude bilan', 'With Claude')}</a>
          <a href="${home}#sources">${pair('Manbalar', 'Sources')}</a>
          <a class="site-nav__go" href="${page === 'gallery' ? '#top' : 'gallery.html'}">${pair('120 uslub', '120 styles')}</a>
        </nav>
        <div class="head-tools">
          <div class="toggle" role="group" aria-label="Til / Language">
            <button type="button" data-lang="uz" aria-pressed="true">UZ</button>
            <button type="button" data-lang="en" aria-pressed="false">EN</button>
          </div>
          <button class="icon-btn" type="button" data-theme-toggle>
            <svg class="icon-btn__sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
            </svg>
            <svg class="icon-btn__moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>`;
}

/* ────────────────────────────────────────────────────────────────── footer */

export function footer(page: Page = 'home'): string {
  const away =
    page === 'home'
      ? `<a class="site-foot__top" href="gallery.html">${pair('120 uslub nomi →', '120 style names →')}</a>`
      : `<a class="site-foot__top" href="index.html">${pair('← Bosh sahifa', '← Home')}</a>`;

  return `<footer class="site-foot">
      <div class="wrap site-foot__in">
        <p>
          <span lang="uz">Uslub Arxivi — o'quv maqsadidagi ochiq to'plam. Har bir namuna toza CSS
          bilan qurilgan; kartani o'ng tugma bilan tekshirib, kodini o'qishingiz mumkin.</span>
          <span lang="en">Uslub Arxivi — an open teaching set. Every specimen is plain CSS; inspect
          a card and read exactly how its look is made.</span>
        </p>
        ${away}
        <a class="site-foot__link" href="#top">${pair('Yuqoriga ↑', 'Back to top ↑')}</a>
      </div>
    </footer>`;
}
