import type { Bilingual } from './types';

/**
 * The Claude chapter.
 *
 * The catalogue above is model-agnostic — a good prompt is a good prompt. This
 * section is not: it covers the things that are specifically true of working
 * with Claude on interface work, and the failure modes that only show up there.
 */

export interface FlowStep {
  title: Bilingual;
  detail: Bilingual;
}

/** The order the work actually happens in — six moves, start to delivery. */
export const FLOW: FlowStep[] = [
  {
    title: { uz: 'Langar tanlang', en: 'Pick the anchor' },
    detail: {
      uz: "Yuqoridagi katalogdan uslub oling. Nomsiz brief har doim bir xil umumiy natijaga olib keladi.",
      en: 'Take a style from the catalogue. An unnamed brief always lands on the same generic default.',
    },
  },
  {
    title: { uz: 'Tokenlarni qulflang', en: 'Lock the tokens' },
    detail: {
      uz: "Rang, shrift, oraliq va radiusni maketdan oldin so'rang. Keyingi hamma ekran shu tizim ichida qoladi.",
      en: 'Ask for colour, type, spacing and radius before any layout. Every later screen stays inside that system.',
    },
  },
  {
    title: { uz: 'Bitta ekran', en: 'One screen first' },
    detail: {
      uz: "Butun ilovani emas, eng murakkab bitta ekranni so'rang. U to'g'ri chiqsa, qolgani shablon bo'ladi.",
      en: 'Ask for your hardest single screen, not the whole app. Get that right and the rest is a template.',
    },
  },
  {
    title: { uz: 'Holatlarni qo‘shing', en: 'Add the states' },
    detail: {
      uz: "Hover, focus, loading, bo'sh va xato. Real ma'lumot kelganda aynan shu yerda hamma narsa buziladi.",
      en: 'Hover, focus, loading, empty, error. This is exactly where generated UI meets real data and breaks.',
    },
  },
  {
    title: { uz: 'Skrinshot bilan tanqid', en: 'Critique the screenshot' },
    detail: {
      uz: "Rasmini qaytadan bering va 'kod yozma, faqat muammolarni sana' deng. Ikki bosqich bitta bosqichdan aniqroq.",
      en: 'Hand the render back and say "no code, list the problems". Two passes beat one every time.',
    },
  },
  {
    title: { uz: 'Chiqishni qulflang', en: 'Lock the output' },
    detail: {
      uz: "Nechta fayl, qaysi texnologiya, tashqi bog'liqlik bormi — yetkazishdan oldin aniq ayting.",
      en: 'How many files, which stack, which dependencies — state it before you take delivery.',
    },
  },
];

export interface GuideNote {
  id: string;
  tone: 'plain' | 'warn';
  title: Bilingual;
  body: Bilingual;
  points?: Bilingual[];
}

export const NOTES: GuideNote[] = [
  {
    id: 'context',
    tone: 'plain',
    title: { uz: "Kontekstni ayamang", en: 'Spend the context' },
    body: {
      uz: "Claude'ning kontekst oynasi katta — mavjud CSS'ingizni, token faylini yoki komponent kodini to'liq qo'ying. Qisqartirilgan parcha o'rniga to'liq fayl bering, shunda model mavjud uslubga moslashadi, o'zinikini o'ylab topmaydi.",
      en: "Claude's context window is large — paste the whole CSS file, the token sheet, the existing component. A complete file beats a trimmed snippet: the model matches what you already have instead of inventing a parallel system.",
    },
    points: [
      {
        uz: "Mavjud loyihada: 'quyidagi tokenlardan foydalan, yangisini yaratma' deb yozing",
        en: 'In an existing project: "use these tokens, do not invent new ones"',
      },
      {
        uz: "Uzun suhbatda tokenlarni har 4–5 xabarda bir marta eslatib turing",
        en: 'In a long thread, restate the tokens every four or five messages',
      },
    ],
  },
  {
    id: 'artifact',
    tone: 'warn',
    title: { uz: 'Artifact — yopiq muhit', en: 'Artifacts are sandboxed' },
    body: {
      uz: "Claude ichida ochiladigan Artifact sahifasi tashqi so'rovlarni bloklaydi: CDN skript, tashqi shrift, tashqaridagi rasm — hech biri yuklanmaydi. Buni oldindan aytmasangiz, model odat bo'yicha CDN ulaydi va sahifa jimgina bo'sh chiqadi.",
      en: 'An Artifact page blocks every external request: CDN scripts, web fonts, remote images. Say nothing and the model links a CDN out of habit, and the page comes back silently blank.',
    },
    points: [
      { uz: 'Barcha CSS va JS sahifa ichida bo‘lsin', en: 'Inline all CSS and JS' },
      { uz: 'Rasm kerak bo‘lsa — data: URI yoki SVG', en: 'Images as data: URIs or inline SVG' },
      { uz: 'Shrift o‘rniga tizim shriftlari stack’i', en: 'System font stacks instead of web fonts' },
    ],
  },
  {
    id: 'images',
    tone: 'plain',
    title: { uz: 'Rasm — eng kuchli brief', en: 'An image is the strongest brief' },
    body: {
      uz: "Claude rasmni ko'radi. Referens skrinshot, qo'lda chizilgan eskiz yoki hatto rasm ustiga qizil qalam bilan qo'yilgan izohlar — bularning har biri uzun matnli tavsifdan aniqroq ishlaydi. Ikkita rasm bering: 'shunday bo'lsin' va 'bunday bo'lmasin'.",
      en: 'Claude reads images. A reference screenshot, a napkin sketch, or a render with red pen marks on it carries more signal than a paragraph of description. Give two: the one to move toward and the one to avoid.',
    },
  },
  {
    id: 'iterate',
    tone: 'plain',
    title: { uz: "Tuzatish emas, qayta so'rash", en: 'Re-ask instead of patching' },
    body: {
      uz: "Uchta-to'rtta tuzatishdan keyin natija chalkashadi: eski qarorlar yangilari bilan urishadi. Shunda promptni boshidan, o'rganganlaringizni qo'shib qayta yozing — bu yamoqlashdan tez va toza chiqadi.",
      en: "After three or four patches the result gets muddled — old decisions fight new ones. Rewrite the prompt from scratch with what you have learned. It is faster and cleaner than another round of patching.",
    },
    points: [
      { uz: "Har iteratsiyada bitta o'zgaruvchi, qolgani muzlatilgan", en: 'One variable per round, everything else frozen' },
      { uz: "Yoqqan qismni alohida saqlang — keyingi promptga langar qilib qo'ying", en: 'Save what worked and paste it into the next prompt as an anchor' },
    ],
  },
  {
    id: 'review',
    tone: 'plain',
    title: { uz: "O'z ishini tekshirtiring", en: 'Make it check its own work' },
    body: {
      uz: "Kod tayyor bo'lgach, ro'yxat bo'yicha o'zini tekshirishni so'rang: kontrast nisbatlari, fokus halqasi, 360px kenglikda maket, bo'sh holat, prefers-reduced-motion. Model o'z kodidagi kamchilikni topishga ancha qobiliyatli — faqat aniq ro'yxat kerak.",
      en: 'When the code is done, ask it to audit itself against a list: contrast ratios, focus rings, layout at 360px, empty states, prefers-reduced-motion. Claude is good at finding gaps in its own output — it just needs an explicit checklist.',
    },
  },
  {
    id: 'limits',
    tone: 'warn',
    title: { uz: 'Nimani kutmaslik kerak', en: 'What not to expect' },
    body: {
      uz: "Ba'zi narsalar prompt bilan hal bo'lmaydi va vaqtni behuda sarflamaslik uchun buni oldindan bilgan ma'qul.",
      en: 'A few things do not yield to better prompting, and knowing which ones saves an afternoon.',
    },
    points: [
      {
        uz: "Piksel-aniq brend nusxasi — yaqinlashadi, lekin oxirgi 10% qo'lda",
        en: 'Pixel-exact brand replication — it gets close; the last 10% is manual',
      },
      {
        uz: "Haqiqiy fotosurat yaratish — Claude rasm chizmaydi, joy qoldiradi",
        en: 'Real photography — Claude does not generate images, it leaves placeholders',
      },
      {
        uz: "Sizning ma'lumotlaringiz ustidagi qaror — nima muhimligini o'zingiz aytasiz",
        en: 'Deciding what matters in your data — that judgement stays yours',
      },
    ],
  },
];
