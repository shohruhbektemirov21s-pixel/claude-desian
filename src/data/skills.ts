import type { PromptSkill } from './types';

/**
 * Twelve techniques, grouped by the moment in the job you actually reach for them.
 * The grouping is the structure — a numbered list would imply a sequence that
 * does not exist, since you revisit the brief phase every time the scope moves.
 */
export const SKILLS: PromptSkill[] = [
  /* ---------------------------------------------------------------- brief */
  {
    id: 'rccf',
    phase: 'brief',
    name: { uz: 'RKCF karkasi', en: 'The RCCF frame' },
    what: {
      uz: "So'rovni to'rt blokka bo'lish: Rol, Kontekst, Cheklov, Format. Modelga kim ekanini, nima uchun ishlayotganini, nimaga ruxsat yo'qligini va natija qanday ko'rinishi kerakligini aytadi.",
      en: 'Split the request into four blocks: Role, Context, Constraints, Format — who the model is, what the work serves, what it may not do, and what shape the answer takes.',
    },
    howToUse: {
      uz: "Har qanday yangi dizayn topshirig'ini shu bilan boshlang. Modeldan tushunarsiz natija kelsa, deyarli har doim shu to'rttadan biri yozilmay qolgan bo'ladi — qaysi biri yetishmayotganini toping va qo'shing.",
      en: 'Open every new design task with it. When an answer comes back wrong, one of the four blocks is almost always missing — find which and add it rather than rewriting the whole prompt.',
    },
    template: `Rol: Sen [10 yillik tajribaga ega mahsulot dizayneri]san.
Kontekst: [Mahsulot] uchun [ekran]. Auditoriya: [kim]. Vazifa: [bitta maqsad].
Cheklov: [brend ranglari] / [texnologiya] / [nima taqiqlangan].
Format: [bitta HTML fayl] — [nima bo'lishi kerak] bilan, tushuntirishsiz.`,
  },
  {
    id: 'tokens-first',
    phase: 'brief',
    name: { uz: 'Avval tokenlar', en: 'Tokens before layout' },
    what: {
      uz: "Maket haqida gapirishdan oldin rang, shrift, oraliq va radius qiymatlarini qat'iy belgilash. Model keyin shu tizim ichida ishlaydi.",
      en: 'Pin down colour, type, spacing and radius values before discussing any layout. The model then composes inside that system instead of inventing one per component.',
    },
    howToUse: {
      uz: "Ko'p ekranli ish yoki dizayn tizimi qurayotganda ishlating. Tokenlarni bir marta bering va keyingi har bir so'rovda 'o'sha tokenlardan foydalan' deb eslating — shunda ekranlar bir-biriga mos chiqadi.",
      en: 'Use it for anything multi-screen. Give the tokens once, then reference them in every follow-up — that single line is what keeps screen four consistent with screen one.',
    },
    template: `Avval faqat dizayn tokenlarini ber, maketni emas:
- Rang: ground / surface / border / text / muted / accent (light va dark uchun)
- Shrift: display + body + mono, 6 pog'onali o'lcham shkalasi
- Oraliq: 4px bazaga asoslangan shkala
- Radius va soya: 3 pog'ona
Men tasdiqlaganimdan keyingina komponentlarni shu tokenlar bilan qur.`,
  },
  {
    id: 'reference-anchor',
    phase: 'brief',
    name: { uz: 'Referens langari', en: 'Reference anchoring' },
    what: {
      uz: "'Zamonaviy', 'chiroyli', 'toza' kabi so'zlar hech narsa anglatmaydi. Ularning o'rniga aniq uslub nomi, davr yoki mahsulot nomini langar sifatida bering.",
      en: 'Words like "modern", "clean" and "sleek" carry no information. Replace them with a named style, a decade, or a specific product as the anchor.',
    },
    howToUse: {
      uz: "Yuqoridagi katalogdan uslub nomini oling va promptga qo'ying. Ikki langarni aralashtirish ham kuchli ishlaydi: 'Swiss to'r + neo-brutalist tugmalar'. Natija umumiy AI ko'rinishidan chiqib ketadi.",
      en: 'Lift a name from the catalogue above and drop it in. Crossing two anchors works even better — "Swiss grid, neo-brutalist buttons" — and reliably pulls the result off the generic AI default.',
    },
    template: `Uslub langari: [Swiss / International], [1960-yillar Braun katalogi] kayfiyatida.
Buni oling: [qat'iy to'r, chap tekislash, bitta qizil urg'u].
Buni olmang: [markazlashtirilgan matn, gradient, yumaloq karta].
"Zamonaviy" yoki "toza" deb talqin qilma — yuqoridagi langarga amal qil.`,
  },
  {
    id: 'negative',
    phase: 'brief',
    name: { uz: 'Negativ cheklovlar', en: 'Negative constraints' },
    what: {
      uz: "Modelga nima qilish kerakligini emas, nima qilmaslik kerakligini aytish. AI standart yechimlarga qaytib qolish odati bor — ularni nomma-nom taqiqlash kerak.",
      en: 'Tell the model what not to do. Generative tools fall back to a handful of default looks, and the only reliable cure is banning them by name.',
    },
    howToUse: {
      uz: "Natija 'AI qilgandek' chiqsa, aynan nima yoqmaganini ro'yxat qilib taqiqlang. Bu ro'yxatni saqlab qo'ying va har bir loyihada qayta ishlating — vaqt o'tib u sizning uslub qo'riqchingizga aylanadi.",
      en: 'When output looks machine-made, list precisely what bothered you and forbid it. Keep that list between projects — it slowly becomes your house style guard.',
    },
    template: `Taqiqlangan (bularni ishlatma):
- Binafsha-ko'k gradient, emoji sarlavhalar, hamma narsa markazda
- Har joyda bir xil yumaloq karta va chap tomonda rangli chiziq
- "Empowering", "seamless", "unlock" kabi marketing so'zlari
- Lorem ipsum — faqat haqiqiy matn ishlat
Agar shulardan biriga qaytsang, o'zing sezib boshqa yechim taklif qil.`,
  },

  /* ----------------------------------------------------------------- spec */
  {
    id: 'states',
    phase: 'spec',
    name: { uz: 'Barcha holatlar', en: 'Every state' },
    what: {
      uz: "Komponentning faqat 'oddiy' ko'rinishi emas, hamma holati: hover, focus, active, disabled, loading, bo'sh va xato holati.",
      en: 'Not just the resting look — hover, focus, active, disabled, loading, empty and error, specified up front.',
    },
    howToUse: {
      uz: "Komponent so'raganda holat ro'yxatini birga bering. Aks holda kod real ma'lumot bilan ishlaganda bo'sh ro'yxat yoki xato holatida buziladi — bu eng ko'p uchraydigan kamchilik.",
      en: 'Attach the list whenever you ask for a component. Skipping it is the single most common reason generated UI breaks the moment it meets real data.',
    },
    template: `[Komponent] uchun hamma holatni chiqar:
- default / hover / focus-visible / active / disabled
- loading (skeleton, spinner emas)
- bo'sh holat: nima yozilgan + qanday harakat taklif qilinadi
- xato holati: nima bo'ldi + qanday tuzatiladi (kechirim so'rashsiz)
Har birini alohida ko'rsat, faqat tasvirlab o'tma.`,
  },
  {
    id: 'a11y',
    phase: 'spec',
    name: { uz: 'Kontrast va fokus', en: 'Contrast and focus' },
    what: {
      uz: "Kontrast nisbati, klaviatura fokusi, harakatni kamaytirish va semantik teglar bo'yicha aniq talab.",
      en: 'A hard requirement on contrast ratio, keyboard focus, reduced motion and semantic markup.',
    },
    howToUse: {
      uz: "Ayniqsa past kontrastli uslublarda (neumorfizm, glassmorfizm) majburiy. Modeldan raqamni tekshirishni so'rang — shunchaki 'accessible qil' deyish yetarli emas.",
      en: 'Non-negotiable for the low-contrast styles — neumorphism, glassmorphism. Ask for the ratio to be checked numerically; "make it accessible" on its own changes nothing.',
    },
    template: `Accessibility talablari:
- Matn/fon kontrasti kamida 4.5:1, katta matn 3:1 — qiymatlarni hisoblab tekshir
- :focus-visible har bir interaktiv elementda ko'rinadigan halqa
- prefers-reduced-motion: barcha animatsiyani o'chir
- Semantik teg: button, nav, main (div emas), alt matnlar to'liq
- Rang yagona signal bo'lmasin — belgi yoki matn ham qo'sh`,
  },
  {
    id: 'responsive',
    phase: 'spec',
    name: { uz: 'Responsiv brief', en: 'Responsive brief' },
    what: {
      uz: "Qaysi kenglikda nima o'zgarishini aytib berish — shunchaki 'responsiv qil' emas, balki har bir breakpointda maket qanday qayta terilishi.",
      en: 'State what changes at which width — not "make it responsive", but how the layout actually re-forms at each breakpoint.',
    },
    howToUse: {
      uz: "Mobil versiyada tartib manba tartibidan farq qilsa, buni alohida yozing. Model o'zi tахmin qilsa, eng muhim element pastga tushib ketadi.",
      en: 'Spell it out whenever mobile priority differs from source order — left to guess, the model pushes your most important element to the bottom.',
    },
    template: `Responsiv xatti-harakat:
- ≥1200px: [3 ustun, yon panel ochiq]
- 768–1199px: [2 ustun, yon panel yig'iladi]
- <768px: [1 ustun; tartib: sarlavha → asosiy raqam → grafik → jadval]
Jadval va kod bloklari o'z konteyneri ichida gorizontal scroll qilsin,
sahifa tanasi hech qachon yon tomonga siljimasin.`,
  },
  {
    id: 'motion',
    phase: 'spec',
    name: { uz: 'Animatsiya briefi', en: 'Motion brief' },
    what: {
      uz: "Har bir animatsiya uchun to'rt narsa: nima uni ishga tushiradi, davomiyligi, easing egri chizig'i va nima uchun kerakligi.",
      en: 'Four things per animation: what triggers it, how long it runs, which easing curve, and what it is for.',
    },
    howToUse: {
      uz: "'Animatsiyali qil' deb so'rasangiz, hamma narsa bir vaqtda sakraydi. Aniq qiymat bering — 150ms mikro-javob, 300ms element kirishi, 600ms sahifa o'tishi.",
      en: 'Ask for "some animation" and everything bounces at once. Give numbers: 150ms for micro-feedback, 300ms for entrances, 600ms for page transitions.',
    },
    template: `Animatsiya:
- Trigger: [scroll ko'rinishga kirganda] → opacity 0→1, translateY 12px→0
- Davomiyligi: 420ms, easing: cubic-bezier(.16,1,.3,1)
- Ketma-ketlik: elementlar orasida 60ms kechikish (stagger)
- Hover: 150ms, faqat transform va opacity (layout xossalari emas)
- prefers-reduced-motion: reduce → hamma o'tish 0ms, holat darhol ko'rinsin`,
  },
  {
    id: 'microcopy',
    phase: 'spec',
    name: { uz: 'Mikromatn qoidalari', en: 'Microcopy rules' },
    what: {
      uz: "Tugma, xato va bo'sh holat matnlari uchun ton va tuzilma qoidalari. Matn ham dizayn materiali.",
      en: 'Tone and structure rules for button labels, errors and empty states. Words are design material, not filler.',
    },
    howToUse: {
      uz: "Interfeys so'raganda qoidalarni birga bering, keyin tuzatishdan ko'ra arzon. Tugma nima qilishini aytsin ('Chop etish'), natija esa tasdiqlasin ('Chop etildi').",
      en: 'Ship the rules with the request — cheaper than editing afterwards. A control says what happens ("Publish"); the confirmation says it did ("Published").',
    },
    template: `Matn qoidalari:
- Tugma aniq harakatni aytsin: "Saqlash" — "OK" yoki "Yuborish" emas
- Xato: nima bo'ldi + qanday tuzatish. Kechirim so'rash va "Xatolik yuz berdi" yo'q
- Bo'sh holat: nima uchun bo'sh + keyingi qadam tugmasi
- Foydalanuvchi tilida yoz: "bildirishnoma", "webhook konfiguratsiyasi" emas
- Faol nisbat, qisqa gap. Aqlli emas — aniq bo'l`,
  },

  /* -------------------------------------------------------------- iterate */
  {
    id: 'one-variable',
    phase: 'iterate',
    name: { uz: 'Bitta o‘zgaruvchi', en: 'One variable at a time' },
    what: {
      uz: "Har bir iteratsiyada faqat bitta narsani o'zgartirish so'raladi — qolgan hamma narsa qotib turadi.",
      en: 'Each round changes exactly one thing; everything else is explicitly frozen.',
    },
    howToUse: {
      uz: "Bir vaqtda beshta o'zgarish so'rasangiz, yaxshi bo'lgan qismlar ham buziladi va qaysi o'zgarish yordam berganini bilmaysiz. 'Qolganini o'zgartirma' jumlasi eng muhim qism.",
      en: 'Ask for five changes at once and the parts that already worked get rewritten too, with no way to tell which change helped. The freeze sentence is the load-bearing half.',
    },
    template: `Faqat bitta narsani o'zgartir: [sarlavha o'lchami va og'irligi].
Qolgan hamma narsa — maket, ranglar, oraliqlar, matn — aynan hozirgidek qolsin.
Uchta variant ber, farqini bir jumlada tushuntir.`,
  },
  {
    id: 'screenshot-critique',
    phase: 'iterate',
    name: { uz: 'Skrinshot tanqidi', en: 'Screenshot critique' },
    what: {
      uz: "Tayyor ekranning rasmini modelga berib, uni tuzatish emas, avval tanqid qilishni so'rash.",
      en: 'Hand the model an image of the finished screen and ask it to critique before it touches anything.',
    },
    howToUse: {
      uz: "Ikki bosqichda ishlating: avval 'faqat muammolarni ro'yxat qil, kod yozma', keyin ro'yxatdan o'zingiz tanlaganini tuzattiring. Bu modelning o'z ishini maqtashiga yo'l qo'ymaydi.",
      en: 'Run it in two passes: first "list the problems, write no code", then fix only the items you pick. Splitting it stops the model from praising its own output.',
    },
    template: `Mana tayyor ekran rasmi. Hozircha kod yozma.
Faqat muammolarni ro'yxat qil, eng jiddiysidan boshlab:
ierarxiya, oraliq ritmi, tekislash, kontrast, matn sifati.
Har biri uchun: nima noto'g'ri + nega muhim. Maqtov yozma.
Men qaysilarini tuzatishni tanlaganimdan keyin kodni o'zgartir.`,
  },

  /* ----------------------------------------------------------------- ship */
  {
    id: 'output-contract',
    phase: 'ship',
    name: { uz: 'Chiqishni qulflash', en: 'Lock the output' },
    what: {
      uz: "Natija qanday shaklda kelishini qat'iy belgilash: nechta fayl, qaysi texnologiya, qanday bog'liqliklarga ruxsat bor.",
      en: 'Fix the shape of the deliverable: how many files, which technology, which dependencies are allowed at all.',
    },
    howToUse: {
      uz: "Kod so'raganda har doim qo'shing. Ayniqsa muhit cheklovli bo'lsa (masalan Artifact tashqi CDN'ni bloklaydi) — buni oldindan aytmasangiz, model tashqi kutubxona ulaydi va sahifa jimgina buziladi.",
      en: 'Attach it to every code request. It matters most where the runtime is restricted — an Artifact blocks external CDNs, and unless you say so the model links one and the page fails silently.',
    },
    template: `Chiqish shartnomasi:
- Bitta [.html / .tsx] fayl, boshqa hech narsa
- Tashqi bog'liqlik yo'q: CDN, webfont, tashqi rasm ishlatma — hammasini ichkariga joyla
- CSS o'zgaruvchilari orqali tema: light va dark ikkalasi ham ishlasin
- Tushuntirish matni yozma, faqat kod
- Tugallanmagan joy qoldirma: "// bu yerga qo'shiladi" degan izohlar bo'lmasin`,
  },
];

export const PHASE_LABELS: Record<string, { uz: string; en: string; note: { uz: string; en: string } }> = {
  brief: {
    uz: 'Brief',
    en: 'Brief',
    note: {
      uz: "Ish boshlanishida — modelga yo'nalish beradi",
      en: 'At the start — these set the direction',
    },
  },
  spec: {
    uz: 'Spetsifikatsiya',
    en: 'Specification',
    note: {
      uz: "Tafsilotlar — aynan shu yerda ko'pchilik natija buziladi",
      en: 'The details — where most generated UI actually falls apart',
    },
  },
  iterate: {
    uz: 'Iteratsiya',
    en: 'Iteration',
    note: {
      uz: "Birinchi natijadan keyin — nazoratni qo'ldan bermaslik uchun",
      en: 'After the first result — how you keep control of the revision',
    },
  },
  ship: {
    uz: 'Yetkazish',
    en: 'Ship',
    note: {
      uz: 'Kod olishdan oldin — natija shaklini qulflaydi',
      en: 'Before you take the code — it locks the deliverable shape',
    },
  },
};
