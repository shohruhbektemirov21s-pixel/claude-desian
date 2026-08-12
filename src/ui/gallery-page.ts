import { GALLERY, GALLERY_GROUPS, promptFor } from '../data/gallery';
import type { GalleryStyle } from '../data/gallery';
import { bi, pair, esc, copyButton } from './dom';

const BASE = import.meta.env.BASE_URL;

/**
 * The gallery page — 120 names as one wall.
 *
 * Tiles are grouped visually but filtered individually: the chips toggle tiles,
 * and a group heading whose tiles are all hidden collapses itself with :has().
 * That keeps one flat list for the filter to work on while the grouping stays
 * readable when nothing is filtered.
 */

function tile(style: GalleryStyle): string {
  return `<article class="tile reveal" data-filter-key="${style.group}">
      <div class="tile__shot">
        <img src="${BASE}img/gallery/${style.slug}.jpg" alt="" loading="lazy" decoding="async" width="560" height="380" />
        <span class="tile__n">${style.n}</span>
      </div>
      <div class="tile__body" data-copy-zone>
        <h4 class="tile__name">${esc(style.name)}</h4>
        <pre class="code tile__prompt" hidden>${esc(promptFor(style))}</pre>
        ${copyButton('Prompt', 'Prompt')}
      </div>
    </article>`;
}

export function gallery(): string {
  const groups = GALLERY_GROUPS.map((group, i) => {
    const tiles = GALLERY.filter((s) => s.group === group.id)
      .map(tile)
      .join('');

    return `<section class="gal-group">
        <div class="phase__head reveal">
          <span class="phase__n">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="phase__title">${bi(group.title)}</h3>
          <p class="phase__note">${bi(group.note)}</p>
        </div>
        <div class="tiles">${tiles}</div>
      </section>`;
  }).join('');

  const chips = [
    `<button class="chip" type="button" data-filter-set="all" aria-pressed="true">${pair('Hammasi', 'All')}</button>`,
    ...GALLERY_GROUPS.map(
      (group) =>
        `<button class="chip" type="button" data-filter-set="${group.id}" aria-pressed="false">${bi(group.title)}</button>`,
    ),
  ].join('');

  return `<section class="hero" id="top">
      <img class="hero__bg" src="${BASE}img/styles/hero.jpg" alt="" fetchpriority="high" decoding="async" />
      <div class="wrap">
        <p class="eyebrow">${pair('Uslub lug‘ati', 'Style vocabulary')}</p>
        <h1 class="hero__title">
          <span lang="uz"><em>120</em> ta uslub nomi</span>
          <span lang="en"><em>120</em> names for a look</span>
        </h1>
        <p class="lede">
          <span lang="uz">Bosh sahifadagi 18 ta uslub jonli render qilinadi. Bu yerda esa lug‘at:
          promptga qo‘yish uchun nomlar ro‘yxati, o‘n ikki guruhga bo‘lingan. Ba’zilari bir-biriga
          yaqin, ba’zilari — harakat emas, marketing yorlig‘i. Shuning uchun ular tasnif emas,
          tanlov ro‘yxati sifatida turibdi.</span>
          <span lang="en">The home page renders eighteen styles live. This page is the vocabulary
          behind them: names to aim a prompt at, sorted into twelve groups. Some overlap, and a few
          are marketing labels rather than movements — which is why this is a list to choose from,
          not a taxonomy.</span>
        </p>
        <p class="lede gal-hint">
          <span lang="uz"><b>Prompt</b> tugmasi nomni emas, tayyor prompt qoralamasini nusxalaydi —
          cheklov va holatlar qatori bilan birga.</span>
          <span lang="en">The <b>Prompt</b> button copies a working stub, not the bare name — the
          constraint and state lines come with it.</span>
        </p>
      </div>
    </section>

    <section class="section" id="wall">
      <div class="wrap">
        <div class="filters" role="group" aria-label="${esc('Guruh bo\'yicha saralash / Filter by group')}">
          ${chips}
          <span class="filters__count">
            <span data-count>${GALLERY.length}</span>
            ${pair('ta nom', 'names')}
          </span>
        </div>
        <div data-filter-grid>${groups}</div>
      </div>
    </section>`;
}
