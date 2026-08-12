import { STYLES, FAMILY_LABELS } from '../data/styles';
import { SKILLS, PHASE_LABELS } from '../data/skills';
import { FLOW, NOTES } from '../data/guide';
import { RESOURCES, RESOURCE_COUNT } from '../data/resources';
import type { SkillPhase } from '../data/types';
import { bi, pair, esc, copyButton } from './dom';
import { specimen } from './specimen';

const BASE = import.meta.env.BASE_URL;

/* ──────────────────────────────────────────────────────────────────── hero */

export function hero(): string {
  return `<section class="hero" id="top">
      <img class="hero__bg" src="${BASE}img/styles/hero.jpg" alt="" fetchpriority="high" decoding="async" />
      <div class="wrap">
        <p class="eyebrow">${pair('UI/UX uslublar arxivi', 'An archive of UI styles')}</p>
        <h1 class="hero__title">
          <span lang="uz">O'n sakkiz uslub, <em>bitta</em> interfeys</span>
          <span lang="en">Eighteen styles, <em>one</em> interface</span>
        </h1>
        <p class="lede">
          <span lang="uz">Har bir kartochkada aynan bir xil to'lov vidjeti turadi — faqat uslub
          almashadi. Yonida o'sha uslubni qaytadan olish uchun tayyor prompt, keyin 12 ta prompt
          texnikasi va Claude bilan ishlash uchun alohida qo'llanma.</span>
          <span lang="en">Every card holds the exact same payment widget — only the style changes.
          Beside it sits the prompt that reproduces it, followed by twelve prompting techniques and
          a chapter on working with Claude.</span>
        </p>
        <div class="hero__stats">
          <div class="stat">
            <div class="stat__n">${STYLES.length}</div>
            <div class="stat__l">${pair('jonli uslub namunasi', 'live style specimens')}</div>
          </div>
          <div class="stat">
            <div class="stat__n">${SKILLS.length}</div>
            <div class="stat__l">${pair('prompt texnikasi', 'prompting techniques')}</div>
          </div>
          <div class="stat">
            <div class="stat__n">${FLOW.length}</div>
            <div class="stat__l">${pair('qadamli ish oqimi', 'steps, brief to ship')}</div>
          </div>
          <div class="stat">
            <div class="stat__n">${RESOURCE_COUNT}</div>
            <div class="stat__l">${pair('tekshirilgan manba', 'verified sources')}</div>
          </div>
        </div>
      </div>
    </section>`;
}

/* ─────────────────────────────────────────────────────────────── catalogue */

function card(style: (typeof STYLES)[number]): string {
  const traits = style.traits.map((t) => `<li>${bi(t)}</li>`).join('');

  return `<article class="card reveal" data-filter-key="${style.family}" data-id="${style.id}">
      <div class="card__stage stage--${style.id}">
        <img class="card__photo" src="${BASE}img/styles/${style.id}.jpg" alt="" loading="lazy" decoding="async" width="900" height="600" />
        ${specimen()}
      </div>
      <div class="card__body">
        <div class="card__head">
          <h3 class="card__name">${esc(style.name)}</h3>
          <span class="card__era">${esc(style.era)}</span>
        </div>
        <p class="card__summary">${bi(style.summary)}</p>
        <ul class="card__traits">${traits}</ul>
        <details class="card__prompt" data-copy-zone>
          <summary>${pair('Prompt', 'Prompt')}</summary>
          <div class="card__promptbody">
            <pre class="code">${esc(style.prompt)}</pre>
            ${copyButton('Nusxa olish', 'Copy prompt')}
          </div>
        </details>
      </div>
    </article>`;
}

export function catalogue(): string {
  const chips = Object.entries(FAMILY_LABELS)
    .map(
      ([key, label]) =>
        `<button class="chip" type="button" data-filter-set="${key}" aria-pressed="${key === 'all'}">${bi(label)}</button>`,
    )
    .join('');

  return `<section class="section" id="catalog">
      <div class="wrap">
        <div class="section__head reveal">
          <p class="eyebrow">01 — ${pair('Katalog', 'Catalogue')}</p>
          <h2 class="section__title">
            <span lang="uz">Uslubni o'qib emas, ko'rib tanlang</span>
            <span lang="en">Choose a style by looking, not by reading</span>
          </h2>
          <p class="lede">
            <span lang="uz">Oila bo'yicha saralang, kartani oching va promptni nusxalang. Promptlar
            ataylab ingliz tilida: uslub atamalari — <em>bevel</em>, <em>backdrop blur</em>,
            <em>elevation</em> — modelga aynan shu shaklda aniqroq yetadi.</span>
            <span lang="en">Filter by family, open a card, take the prompt. The prompts stay in
            English on purpose: the vocabulary of these styles — bevel, backdrop blur, elevation —
            lands more precisely on a model in its original form.</span>
          </p>
        </div>
        <div class="filters" role="group" aria-label="${esc('Oila bo\'yicha saralash / Filter by family')}">
          ${chips}
          <span class="filters__count">
            <span data-count>${STYLES.length}</span>
            ${pair('ta uslub', 'styles')}
          </span>
        </div>
        <div class="grid" id="style-grid" data-filter-grid>
          ${STYLES.map(card).join('')}
        </div>
      </div>
    </section>`;
}

/* ────────────────────────────────────────────────────────────────── skills */

function skillCard(skill: (typeof SKILLS)[number]): string {
  return `<article class="skill reveal">
      <h3 class="skill__name">${bi(skill.name)}</h3>
      <p class="skill__what">${bi(skill.what)}</p>
      <p class="skill__how">${bi(skill.howToUse)}</p>
      <div class="skill__tpl" data-copy-zone>
        <div class="skill__tplhead">
          <span class="skill__tpllabel">${pair('Shablon', 'Template')}</span>
          ${copyButton('Nusxa olish', 'Copy')}
        </div>
        <pre class="code">${esc(skill.template)}</pre>
      </div>
    </article>`;
}

export function skills(): string {
  const order: SkillPhase[] = ['brief', 'spec', 'iterate', 'ship'];

  const groups = order
    .map((phase, i) => {
      const label = PHASE_LABELS[phase];
      if (!label) return '';
      const items = SKILLS.filter((s) => s.phase === phase).map(skillCard).join('');

      return `<div class="phase">
          <div class="phase__head reveal">
            <span class="phase__n">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="phase__title">${bi(label)}</h3>
            <p class="phase__note">${bi(label.note)}</p>
          </div>
          <div class="skills">${items}</div>
        </div>`;
    })
    .join('');

  return `<section class="section" id="skills">
      <div class="wrap">
        <div class="section__head reveal">
          <p class="eyebrow">02 — ${pair('Prompt skillari', 'Prompt skills')}</p>
          <h2 class="section__title">
            <span lang="uz">Natijani prompt hal qiladi, model emas</span>
            <span lang="en">The prompt decides the result, not the model</span>
          </h2>
          <p class="lede">
            <span lang="uz">O'n ikkita texnika, ish jarayonining qaysi lahzasida kerak bo'lsa,
            o'sha bo'yicha guruhlangan. Har birida shablon bor — nusxalang va kvadrat qavslar
            ichini o'zingiznikiga almashtiring.</span>
            <span lang="en">Twelve techniques, grouped by the moment in the job you actually reach
            for them. Each ships a template — copy it and replace what sits inside the brackets.</span>
          </p>
        </div>
        ${groups}
      </div>
    </section>`;
}

/* ─────────────────────────────────────────────────────────────────── guide */

export function guide(): string {
  const steps = FLOW.map(
    (step, i) => `<div class="flow__step">
        <span class="flow__n">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="flow__t">${bi(step.title)}</h3>
        <p class="flow__d">${bi(step.detail)}</p>
      </div>`,
  ).join('');

  const notes = NOTES.map((note) => {
    const list = note.points
      ? `<ul class="note__list">${note.points.map((p) => `<li>${bi(p)}</li>`).join('')}</ul>`
      : '';

    return `<article class="note${note.tone === 'warn' ? ' note--warn' : ''} reveal">
        <h3 class="note__t">${bi(note.title)}</h3>
        <p class="note__b">${bi(note.body)}</p>
        ${list}
      </article>`;
  }).join('');

  return `<section class="section" id="guide">
      <div class="wrap">
        <div class="section__head reveal">
          <p class="eyebrow">03 — Claude</p>
          <h2 class="section__title">
            <span lang="uz">Claude bilan dizayn qilish</span>
            <span lang="en">Designing with Claude</span>
          </h2>
          <p class="lede">
            <span lang="uz">Yuqoridagi texnikalar har qanday modelga tegishli. Bu bo'lim esa
            aynan Claude bilan ishlaganda foydali bo'lgan narsalar va faqat shu yerda uchraydigan
            tuzoqlar haqida.</span>
            <span lang="en">Everything above applies to any model. This part covers what is
            specifically true of Claude — and the traps that only appear there.</span>
          </p>
        </div>
        <div class="flow reveal">${steps}</div>
        <div class="notes">${notes}</div>
      </div>
    </section>`;
}

/* ──────────────────────────────────────────────────────────────── sources */

function resourceCard(item: (typeof RESOURCES)[number]['items'][number]): string {
  /* Two entries are repositories in their own right, so the repo button would
     only repeat the link beside it. */
  const repoButton =
    item.repo && item.repo !== item.url
      ? `<a class="res__link" href="${esc(item.repo)}" target="_blank" rel="noopener noreferrer">
           GitHub<span class="res__out" aria-hidden="true">↗</span>
         </a>`
      : '';

  return `<article class="res reveal">
      <div class="res__head">
        <h4 class="res__t">${esc(item.title)}</h4>
        <span class="res__host">${esc(item.host)}</span>
      </div>
      <p class="res__s">${bi(item.summary)}</p>
      <div class="res__links">
        <a class="res__link res__link--main" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
          ${pair('Hujjat', 'Documentation')}<span class="res__out" aria-hidden="true">↗</span>
        </a>
        ${repoButton}
      </div>
    </article>`;
}

export function resources(): string {
  const groups = RESOURCES.map(
    (group, i) => `<div class="phase">
        <div class="phase__head reveal">
          <span class="phase__n">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="phase__title">${bi(group.title)}</h3>
          <p class="phase__note">${bi(group.note)}</p>
        </div>
        <div class="res-list">${group.items.map(resourceCard).join('')}</div>
      </div>`,
  ).join('');

  return `<section class="section" id="sources">
      <div class="wrap">
        <div class="section__head reveal">
          <p class="eyebrow">04 — ${pair('Manbalar', 'Sources')}</p>
          <h2 class="section__title">
            <span lang="uz">Birlamchi manbalar</span>
            <span lang="en">Straight from the source</span>
          </h2>
          <p class="lede">
            <span lang="uz">Hujjat matni bu yerga ko'chirilmagan — bir oyda eskirardi va yuqori
            oqimda allaqachon yaxshiroq yuritiladi. Uning o'rniga har bir manba uchun havola va
            nima topishingiz haqida qisqa izoh. Barcha havolalar 2026-yil 12-avgustda ochilib
            tekshirilgan.</span>
            <span lang="en">The documentation is not copied in here — it would be stale within a
            month and it is already better maintained upstream. Instead: a link, and a short note
            on what you will find behind it. Every URL was opened and checked on 12 August 2026.</span>
          </p>
        </div>
        ${groups}
      </div>
    </section>`;
}
