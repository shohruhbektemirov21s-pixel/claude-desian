/** Every user-facing string ships in both languages. */
export interface Bilingual {
  uz: string;
  en: string;
}

/**
 * The four families the catalogue sorts into. A style belongs to exactly one —
 * the grouping is a filter, not a tag cloud, so overlap would make it useless.
 */
export type StyleFamily = 'depth' | 'system' | 'expressive' | 'retro';

export interface DesignStyle {
  /** slug — also the specimen modifier class and the image file name */
  id: string;
  name: string;
  /** the years the style was dominant; `→` means still in use */
  era: string;
  family: StyleFamily;
  summary: Bilingual;
  /** three or four defining moves, shown as chips */
  traits: Bilingual[];
  /** copy-paste prompt, English by design — see the note above the prompt list */
  prompt: string;
}

export type SkillPhase = 'brief' | 'spec' | 'iterate' | 'ship';

export interface PromptSkill {
  id: string;
  name: Bilingual;
  phase: SkillPhase;
  /** what the technique actually is, in one sentence */
  what: Bilingual;
  /** when to reach for it and what it buys you */
  howToUse: Bilingual;
  /** fill-in-the-blank template the reader can copy */
  template: string;
}
