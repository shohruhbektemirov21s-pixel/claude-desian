import type { Bilingual } from '../data/types';

/**
 * Markup helpers.
 *
 * Everything here returns a string. The page is built once, as HTML, and handed
 * to the parser in a single assignment — no virtual DOM, no per-node churn. The
 * only thing that changes afterwards is a handful of attributes.
 */

/** Escapes anything that reaches innerHTML. All copy is authored, but prompts
 *  and templates contain angle brackets and quotes, so this is not optional. */
export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Both languages ship in the document; CSS hides one half based on the root
 * class. A language switch is therefore one className write, not a re-render —
 * and the page stays readable with JavaScript off.
 */
export function bi(text: Bilingual, tag = 'span'): string {
  return `<${tag} lang="uz">${esc(text.uz)}</${tag}><${tag} lang="en">${esc(text.en)}</${tag}>`;
}

/** Same idea for literal pairs that do not come from the data files. */
export function pair(uz: string, en: string, tag = 'span'): string {
  return bi({ uz, en }, tag);
}

/** The copy button, shared by prompts and templates. Both icons ship; CSS
 *  swaps them on the data-state the click handler sets. */
export function copyButton(uz: string, en: string): string {
  return `<button class="copy" type="button" data-copy>
      <svg class="copy__icon copy__icon--copy" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
        <path d="M10.5 3.5v-1a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h1" />
      </svg>
      <svg class="copy__icon copy__icon--done" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8.5 6.5 12 13 4.5" />
      </svg>
      ${pair(uz, en)}
    </button>`;
}
