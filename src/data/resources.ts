import type { Bilingual } from './types';

/**
 * Sources.
 *
 * Every URL below was fetched and confirmed to resolve on 2026-08-12, not
 * recalled from memory — several had moved (the Claude Code docs from
 * docs.claude.com to code.claude.com, the cookbook repo from anthropic-cookbook
 * to claude-cookbooks), and a link that 404s is worse than no link at all.
 *
 * The format is deliberate: a canonical link plus two or three sentences on what
 * you will find there. Copying documentation into this page would leave it stale
 * within a month and would duplicate something already better maintained
 * upstream. Summaries age slowly; page contents do not.
 */

export interface Resource {
  title: string;
  /** shown as a small monospace label — the domain does most of the sourcing work */
  host: string;
  url: string;
  /** the source repository, where the project has one */
  repo?: string;
  summary: Bilingual;
}

export interface ResourceGroup {
  id: string;
  title: Bilingual;
  note: Bilingual;
  items: Resource[];
}

export const RESOURCES: ResourceGroup[] = [
  {
    id: 'claude-code',
    title: { uz: 'Claude Code hujjatlari', en: 'Claude Code documentation' },
    note: {
      uz: 'Rasmiy hujjat — sozlash, kengaytirish va avtomatlashtirish',
      en: 'Official docs — configuring, extending, automating',
    },
    items: [
      {
        title: 'Overview',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/overview',
        repo: 'https://github.com/anthropics/claude-code',
        summary: {
          uz: "Claude Code — kodni o'qiydigan, fayllarni tahrirlaydigan va buyruqlarni ishga tushiradigan agent. Terminal, VS Code, JetBrains, desktop ilova va brauzerda ishlaydi; CLAUDE.md, sozlamalar va MCP serverlari hamma yuzada bir xil qoladi. GitHub repo esa changelog, issue va misollar uchun.",
          en: 'Claude Code reads a codebase, edits files and runs commands. It runs in the terminal, VS Code, JetBrains, a desktop app and the browser — and your CLAUDE.md, settings and MCP servers follow you across all of them. The GitHub repo carries the changelog, issues and examples.',
        },
      },
      {
        title: 'CLAUDE.md va xotira / Memory',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/memory',
        summary: {
          uz: "Loyiha ildizidagi CLAUDE.md har bir sessiya boshida o'qiladi — kod standartlari, arxitektura qarorlari va tekshiruv ro'yxatini shu yerga yozasiz. Bundan tashqari Claude ish davomida avtomatik xotira yig'adi: build buyruqlari, debug xulosalari.",
          en: 'A CLAUDE.md at the project root is read at the start of every session — coding standards, architecture decisions, review checklists live there. Claude also builds auto memory as it works, keeping things like build commands and debugging findings across sessions.',
        },
      },
      {
        title: 'Skills',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/skills',
        repo: 'https://github.com/anthropics/skills',
        summary: {
          uz: "Takrorlanadigan ish oqimini papkaga o'rab qo'yish: ko'rsatmalar, skriptlar va resurslar. Jamoada ulashiladi va /nom ko'rinishida chaqiriladi. anthropics/skills repo'sida rasmiy spetsifikatsiya, shablon va tayyor misollar bor.",
          en: 'A skill packages a repeatable workflow — instructions, scripts and resources in one folder — that your team can share and invoke as /name. The anthropics/skills repo holds the specification, a template, and a set of working examples.',
        },
      },
      {
        title: 'Slash buyruqlar / Slash commands',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/commands',
        summary: {
          uz: "Sessiya ichidagi buyruqlar va o'zingiz yozadigan maxsus buyruqlar. Har biri oddiy markdown fayl — ya'ni ular git'da saqlanadi va jamoa bilan birga o'zgaradi.",
          en: 'The built-in in-session commands, plus the custom ones you write yourself. Each is a plain markdown file, which means they live in git and evolve with the team.',
        },
      },
      {
        title: 'Hooks',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/hooks',
        summary: {
          uz: "Claude biror amal bajarishidan oldin yoki keyin ishga tushadigan shell buyruqlari: har tahrirdan keyin avtomatik formatlash, commit'dan oldin lint. Bu qismni Claude emas, harness bajaradi — shuning uchun 'har safar shunday qil' talablari sozlamalar orqali hal qilinadi.",
          en: 'Shell commands that fire before or after a Claude action — auto-format after each edit, lint before a commit. The harness runs these, not the model, which is why "always do X" rules belong in settings rather than in a prompt.',
        },
      },
      {
        title: 'MCP',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/mcp',
        summary: {
          uz: "Model Context Protocol — AI vositalarini tashqi manbalarga ulash uchun ochiq standart. Shu orqali Claude Figma faylini o'qishi, Jira tiketini yangilashi yoki o'z ichki API'ingizga murojaat qilishi mumkin.",
          en: 'The Model Context Protocol is an open standard for connecting AI tools to outside sources. Through it Claude can read a Figma file, update a Jira ticket, or reach your own internal API.',
        },
      },
      {
        title: 'Sub-agents',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/sub-agents',
        summary: {
          uz: "Bitta topshiriqning turli qismlarini bir vaqtda bajaradigan bir nechta agent. Yetakchi agent ishni bo'ladi, natijalarni yig'adi. Katta refaktoring yoki keng qamrovli audit uchun.",
          en: 'Several agents working different parts of one task at once, with a lead agent splitting the work and merging the results. Worth it for large refactors and broad audits.',
        },
      },
      {
        title: 'Best practices',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/best-practices',
        summary: {
          uz: "Kundalik ishda nima ishlashi haqidagi rasmiy to'plam: kontekstni qanday berish, rejadan qachon foydalanish, katta o'zgarishni qanday bo'lakka bo'lish.",
          en: 'The official collection of what actually works day to day: how to supply context, when to plan first, how to break a large change into reviewable pieces.',
        },
      },
      {
        title: 'Settings',
        host: 'code.claude.com',
        url: 'https://code.claude.com/docs/en/settings',
        summary: {
          uz: "settings.json orqali sozlash: ruxsatlar, muhit o'zgaruvchilari, hook'lar va model tanlovi. Loyiha, foydalanuvchi va tashkilot darajalari alohida.",
          en: 'Everything settings.json controls: permissions, environment variables, hooks and model choice — with separate project, user and organisation layers.',
        },
      },
    ],
  },

  {
    id: 'prompting',
    title: { uz: 'Prompt muhandisligi', en: 'Prompt engineering' },
    note: {
      uz: "Yuqoridagi 12 texnikaning rasmiy manbasi",
      en: 'The official source behind the twelve techniques above',
    },
    items: [
      {
        title: 'Prompting best practices',
        host: 'platform.claude.com',
        url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
        summary: {
          uz: "Barcha texnikalar bitta jonli sahifada: aniqlik, misollar, XML teglar bilan tuzilma, rol berish, fikrlash va promptlarni zanjirlash. Anthropic buni yagona manba sifatida yuritadi — avval shu yerdan boshlang.",
          en: 'Every technique in one living page: clarity, examples, XML structuring, role prompting, thinking, and prompt chaining. Anthropic maintains it as the single reference — start here.',
        },
      },
      {
        title: 'Prompt engineering overview',
        host: 'platform.claude.com',
        url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
        summary: {
          uz: "Promptni yaxshilashdan oldin nima kerakligi: muvaffaqiyat mezoni, uni o'lchash usuli va birinchi qoralama. Ba'zi muammolar prompt bilan emas, boshqa model yoki boshqa arxitektura bilan hal bo'lishini ham aytadi.",
          en: 'What must exist before you tune a prompt: a success criterion, a way to measure it, and a first draft. It is also honest that some problems are solved by a different model or architecture, not by wording.',
        },
      },
      {
        title: 'Interactive tutorial',
        host: 'github.com',
        url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial',
        repo: 'https://github.com/anthropics/prompt-eng-interactive-tutorial',
        summary: {
          uz: "To'qqiz bobli amaliy kurs, har bir bobda mashqlar: boshlang'ich uchta, o'rta to'rtta, murakkab ikkita bob va ilova. O'qib emas, yozib o'rganish uchun.",
          en: 'A nine-chapter course with exercises throughout — three beginner chapters, four intermediate, two advanced, plus an appendix. Built for learning by writing rather than reading.',
        },
      },
      {
        title: 'Claude Cookbooks',
        host: 'github.com',
        url: 'https://github.com/anthropics/claude-cookbooks',
        repo: 'https://github.com/anthropics/claude-cookbooks',
        summary: {
          uz: "Ishlaydigan retseptlar to'plami: klassifikatsiya, RAG, tool use, vision, prompt kesh va avtomatik baholash. Nusxa olib loyihaga qo'yish uchun mo'ljallangan kod.",
          en: 'A set of working recipes: classification, RAG, tool use, vision, prompt caching and automated evaluation. The code is written to be lifted straight into a project.',
        },
      },
      {
        title: 'Best practices for prompt engineering',
        host: 'claude.com',
        url: 'https://claude.com/blog/best-practices-for-prompt-engineering',
        summary: {
          uz: "Modeldan qat'i nazar amal qiladigan umumiy hunar haqidagi maqola — rasmiy hujjat aynan shunga havola qiladi.",
          en: 'The essay on the general craft, model-independent — and the piece the official documentation itself points to.',
        },
      },
    ],
  },

  {
    id: 'design-systems',
    title: { uz: 'Dizayn tizimlari va standartlar', en: 'Design systems and standards' },
    note: {
      uz: 'Katalogdagi uslublarning rasmiy spetsifikatsiyalari',
      en: 'The official specifications behind the catalogue',
    },
    items: [
      {
        title: 'Material Design 3',
        host: 'm3.material.io',
        url: 'https://m3.material.io/',
        repo: 'https://github.com/material-components/material-web',
        summary: {
          uz: "Katalogdagi 18 uslubdan yagona bittasi to'liq rasmiy spetsifikatsiyaga ega — elevation qiymatlari, harakat egri chiziqlari, rang tizimi va tokenlar shu yerda raqam bilan berilgan. Web komponentlar Google'ning rasmiy implementatsiyasi (hozir maintenance rejimida).",
          en: 'Of the eighteen styles in the catalogue this is the only one with a complete official specification — elevation values, motion curves, colour roles and tokens are all given as numbers. The web components are Google\'s own implementation, currently in maintenance mode.',
        },
      },
      {
        title: 'Human Interface Guidelines',
        host: 'developer.apple.com',
        url: 'https://developer.apple.com/design/human-interface-guidelines',
        summary: {
          uz: "Apple platformalari uchun rasmiy qo'llanma: iOS, macOS, watchOS, tvOS. Skeuomorfizmdan flat'ga o'tish aynan shu hujjatda qayd etilgan — tarixni birlamchi manbadan o'qish uchun ham qiziq.",
          en: "Apple's official guidance for iOS, macOS, watchOS and tvOS. The move from skeuomorphism to flat is recorded in this very document, which makes it worth reading as primary-source history too.",
        },
      },
      {
        title: 'IBM Carbon',
        host: 'carbondesignsystem.com',
        url: 'https://www.carbondesignsystem.com',
        repo: 'https://github.com/carbon-design-system/carbon',
        summary: {
          uz: "Ochiq kodli to'liq dizayn tizimi: komponentlar, Sass uslublari, dizayn tokenlari va ikonkalar bitta repo'da. Token tizimi qanday tuzilishini o'rganish uchun eng yaxshi ochiq namuna.",
          en: 'A complete open-source design system — components, Sass styles, design tokens and icons in one repository. The clearest open example of how a token system is actually structured.',
        },
      },
      {
        title: 'ARIA Authoring Practices',
        host: 'w3.org',
        url: 'https://www.w3.org/WAI/ARIA/apg/',
        repo: 'https://github.com/w3c/aria-practices',
        summary: {
          uz: "Keng tarqalgan komponentlarga (modal, tab, combobox, menyu) to'g'ri semantika va klaviatura xatti-harakatini berish namunalari. Promptga 'APG naqshiga amal qil' deb yozsangiz, natija sezilarli yaxshilanadi.",
          en: 'Reference patterns giving common widgets — dialogs, tabs, comboboxes, menus — correct semantics and keyboard behaviour. Adding "follow the APG pattern" to a prompt measurably improves what comes back.',
        },
      },
      {
        title: 'How to Meet WCAG 2.2',
        host: 'w3.org',
        url: 'https://www.w3.org/WAI/WCAG22/quickref/',
        summary: {
          uz: "Barcha talablar filtrlanadigan ro'yxat ko'rinishida. 4.5:1 kontrast qoidasi ham shu yerdan — past kontrastli uslublar (neumorfizm, glassmorfizm) bilan ishlaganda ochib qo'yish kerak bo'lgan sahifa.",
          en: 'Every requirement as a filterable checklist. The 4.5:1 contrast rule comes from here — the page to keep open whenever you are working in a low-contrast style like neumorphism or glassmorphism.',
        },
      },
    ],
  },
];

/** Used by the hero counter, so the number can never drift from the list. */
export const RESOURCE_COUNT = RESOURCES.reduce((n, group) => n + group.items.length, 0);
