import type { DesignStyle } from './types';

/**
 * Eighteen styles, ordered so neighbours contrast rather than blur together.
 * Every one of them renders the same payment card in the specimen grid — that
 * shared skeleton is the whole point of the catalogue.
 */
export const STYLES: DesignStyle[] = [
  {
    id: 'skeuomorphism',
    name: 'Skeuomorphism',
    era: '2007–2013',
    family: 'depth',
    summary: {
      uz: "Ekrandagi element haqiqiy buyumga o'xshatiladi: charm, metall, tikuv, qavariq tugma. Foydalanuvchi nimani bosishni o'ylab o'tirmaydi.",
      en: 'Interface elements imitate physical objects — leather, metal, stitching, a button that visibly sticks out. Nobody has to guess what is tappable.',
    },
    traits: [
      { uz: 'Tekstura', en: 'Texture' },
      { uz: 'Qavariq soya', en: 'Bevel' },
      { uz: 'Gradient yorug‘lik', en: 'Gradient light' },
    ],
    prompt:
      'Design a [SCREEN] in skeuomorphism. Every surface imitates a real material: brushed metal, stitched leather, or felt, rendered with a subtle noise texture. Light comes from directly above — top edges get a 1px highlight, bottom edges a 1px dark line, and each raised element casts a short drop shadow. Buttons are visibly convex and press inward on active. Use warm greys and browns; keep the palette to three materials so it reads as a product, not a collage.',
  },
  {
    id: 'flat',
    name: 'Flat Design',
    era: '2012–2016',
    family: 'system',
    summary: {
      uz: "Skeuomorfizmga javob: hech qanday soya, gradient va tekstura yo'q. Faqat toza rang, shakl va tipografiya ishlaydi.",
      en: 'The reaction to skeuomorphism: no shadows, no gradients, no texture. Colour, shape and type carry the entire interface.',
    },
    traits: [
      { uz: 'Nol soya', en: 'Zero shadow' },
      { uz: 'To‘yingan rang', en: 'Saturated colour' },
      { uz: 'Geometrik ikonka', en: 'Geometric icons' },
    ],
    prompt:
      'Design a [SCREEN] in flat design. Absolutely no gradients, shadows, bevels or texture — depth comes only from colour contrast and spacing. Use four saturated hues plus white and near-black. Shapes are pure rectangles and circles; icons are single-weight geometric glyphs. Radius is either 0 or a consistent small value, never mixed. Because there is no elevation, every interactive element must be distinguished by a solid colour fill that appears nowhere else.',
  },
  {
    id: 'material',
    name: 'Material Design',
    era: '2014–',
    family: 'depth',
    summary: {
      uz: "Flat'ning tozaligi va fizikaning qoidalari. Har bir yuza — qog'oz varag'i, uning balandligi (elevation) soya orqali ko'rsatiladi.",
      en: "Flat's clarity governed by physics. Every surface is a sheet of paper whose height above the ground is expressed as a shadow.",
    },
    traits: [
      { uz: 'Elevation', en: 'Elevation' },
      { uz: 'Grid 8dp', en: '8dp grid' },
      { uz: 'Ripple effekt', en: 'Ripple' },
    ],
    prompt:
      'Design a [SCREEN] in Material Design. Surfaces are opaque sheets at defined elevations (0, 1, 3, 6, 8dp), each with the matching two-part shadow — a tight key shadow plus a wide ambient one. Snap all spacing to an 8dp grid, 4dp for type alignment. One primary colour, one secondary, and a surface tone that shifts with elevation. Include a filled primary button with uppercase label and a ripple that starts at the pointer. Radius 4dp, consistent everywhere.',
  },
  {
    id: 'neumorphism',
    name: 'Neumorphism',
    era: '2019–2021',
    family: 'depth',
    summary: {
      uz: "Elementlar fon bilan bir xil rangda bo'lib, ikki tomonlama yumshoq soya orqali fondan 'bo'rtib' chiqadi. Chiroyli, lekin kontrast past.",
      en: 'Controls share the exact background colour and are pushed out of it by a paired soft shadow — one light, one dark. Beautiful, and frequently unreadable.',
    },
    traits: [
      { uz: 'Ikki soya', en: 'Dual shadow' },
      { uz: 'Bir xil fon', en: 'Monochrome ground' },
      { uz: 'Past kontrast', en: 'Low contrast' },
    ],
    prompt:
      'Design a [SCREEN] in neumorphism. Background and controls share one mid-tone colour (around #E0E5EC). Each raised element carries two shadows: light from the top-left, dark from the bottom-right, both large-radius and low-opacity. Pressed states invert to inset shadows. Radius 12–20px, generous. Critical constraint: text and icons must still hit 4.5:1 contrast — darken the foreground rather than relying on the shadow, and never use this treatment for primary actions alone.',
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    era: '2020–',
    family: 'depth',
    summary: {
      uz: "Yarim shaffof, orqasi xiralashgan 'muzli shisha' qatlam. Fon rangli bo'lsa, chuqurlik his qilinadi.",
      en: 'A translucent frosted pane that blurs whatever sits behind it. Depth only reads when the ground underneath is genuinely colourful.',
    },
    traits: [
      { uz: 'Backdrop blur', en: 'Backdrop blur' },
      { uz: 'Nozik yorug‘ chegara', en: 'Light hairline' },
      { uz: 'Rangli fon', en: 'Colourful ground' },
    ],
    prompt:
      'Design a [SCREEN] in glassmorphism. Ground: a saturated multi-stop gradient or a blurred photograph — never a flat colour, or the effect disappears. Panels use rgba(255,255,255,0.10) fill with backdrop-filter: blur(20px) saturate(160%), plus a 1px rgba(255,255,255,0.25) border weighted toward the top edge. Radius 16–24px. Maximum two glass layers; never stack glass on glass. Verify text contrast against the brightest point of the ground and add a dark scrim under it if it fails.',
  },
  {
    id: 'neo-brutalism',
    name: 'Neo-Brutalism',
    era: '2018–',
    family: 'expressive',
    summary: {
      uz: "Qalin qora chegara, siljigan qattiq soya, jiyrenkor ranglar. Silliqlikni ataylab rad etadi va shu bilan esda qoladi.",
      en: 'Thick black outlines, hard offset shadows, deliberately clashing colour. It refuses polish on purpose, and that is exactly why it sticks.',
    },
    traits: [
      { uz: '3px qora chegara', en: '3px black border' },
      { uz: 'Qattiq soya', en: 'Hard shadow' },
      { uz: 'Radius yo‘q', en: 'No radius' },
    ],
    prompt:
      'Design a [SCREEN] in neo-brutalism. Every block gets a 3px solid black border and a hard offset shadow (6px 6px 0 #000) with no blur. Radius 0, or a single deliberate exception. Backgrounds are loud unmixed colours — lime, hot pink, electric blue — placed next to each other without gradients. Type is heavy grotesque, oversized, sometimes set at an angle. Hover moves the element 2px toward its shadow rather than fading. Nothing is subtle and nothing is centred by default.',
  },
  {
    id: 'swiss',
    name: 'Swiss / International',
    era: '1950–',
    family: 'system',
    summary: {
      uz: "Qat'iy modul to'r, chap tekislash, bitta neytral shrift va bitta urg'u rang. Bezak emas — tartib orqali ishonch.",
      en: 'A strict modular grid, flush-left setting, one neutral typeface and one accent. Authority comes from order, not ornament.',
    },
    traits: [
      { uz: 'Modul to‘r', en: 'Modular grid' },
      { uz: 'Chap tekislash', en: 'Flush left' },
      { uz: 'Qizil urg‘u', en: 'Red accent' },
    ],
    prompt:
      'Design a [SCREEN] in the Swiss / International style. Build on a visible 12-column grid with a strict baseline rhythm; every element snaps to it. One neutral grotesque at three sizes only, always flush left and ragged right — never centred, never justified. Black, white, one grey, and a single red used sparingly for emphasis. Hairline rules (1px) separate zones instead of boxes or shadows. Generous margins. Photography is full-bleed and rectangular. No radius, no gradient, no decoration of any kind.',
  },
  {
    id: 'minimalism',
    name: 'Minimalism',
    era: '1990–',
    family: 'system',
    summary: {
      uz: "Kerakmasning hammasi olib tashlanadi. Bo'sh joy, nozik chiziqlar va tipografik ierarxiya butun ishni bajaradi.",
      en: 'Everything inessential is removed. Whitespace, hairlines and typographic hierarchy do all of the work.',
    },
    traits: [
      { uz: 'Ko‘p bo‘sh joy', en: 'Deep whitespace' },
      { uz: 'Nozik chiziq', en: 'Hairline rules' },
      { uz: 'Bitta urg‘u', en: 'One accent' },
    ],
    prompt:
      'Design a [SCREEN] in minimalism. Start from an empty page and add only what the task requires — if an element can be removed without losing meaning, remove it. Whitespace is the primary design material: at least 2× the padding you think you need. One typeface, two weights, three sizes. Colour is near-white, near-black, one grey; a single accent appears no more than twice per screen. Separators are 1px hairlines, not boxes. No shadows, no icons that merely decorate.',
  },
  {
    id: 'dark-mode',
    name: 'Dark Mode',
    era: '2018–',
    family: 'system',
    summary: {
      uz: "Qorong'i fon uslub emas, muhandislik masalasi: sof qora emas, to'yinganlik pasaytirilgan, chuqurlik soya emas — yorug'lik orqali.",
      en: 'A dark ground is an engineering problem, not a mood: never pure black, desaturated accents, and depth expressed by lightness instead of shadow.',
    },
    traits: [
      { uz: 'Sof qora emas', en: 'Not pure black' },
      { uz: 'Yuza = yorug‘lik', en: 'Surface = lightness' },
      { uz: 'Past to‘yinganlik', en: 'Desaturated' },
    ],
    prompt:
      'Design a [SCREEN] in a considered dark mode. Base is #0F1116-class near-black with a slight hue bias, never #000. Elevation is expressed by making surfaces lighter (#161920, #1C2029), not by shadow, which is invisible on dark. Desaturate accent colours by roughly 20% versus their light-theme values so they do not vibrate, and keep body text at #E8EAEE rather than pure white to reduce halation. Borders are low-contrast (#262B35). Verify every pairing at 4.5:1.',
  },
  {
    id: 'bento',
    name: 'Bento Grid',
    era: '2022–',
    family: 'system',
    summary: {
      uz: "Turli o'lchamdagi yumaloq plitkalar bir to'rga terilади — har bir plitka bitta fikrni aytadi. Bento qutisidan olingan.",
      en: 'Rounded tiles of varying size packed into one grid, each holding exactly one idea. Borrowed from the compartmented lunch box.',
    },
    traits: [
      { uz: 'Modul plitkalar', en: 'Modular tiles' },
      { uz: 'Katta radius', en: 'Large radius' },
      { uz: 'Bir plitka = bir fikr', en: 'One tile, one idea' },
    ],
    prompt:
      'Design a [SCREEN] as a bento grid. Lay out tiles of differing spans on a single 4- or 6-column grid with a consistent gap (16–24px). Each tile holds exactly one idea — one number, one chart, one control — and its internal padding stays identical across every tile regardless of span. Radius 16–24px, uniform. The largest tile is the primary message and sits top-left in reading order. Tiles never nest. On mobile the grid collapses to one column in priority order, not source order.',
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    era: '2021–',
    family: 'depth',
    summary: {
      uz: "Yumshoq, shishgan 3D shakllar — plastilinga o'xshaydi. Pastel ranglar va juda katta radius bilan do'stona kayfiyat beradi.",
      en: 'Soft inflated 3D shapes that look moulded from modelling clay. Pastel colour and very large radii make it read as friendly.',
    },
    traits: [
      { uz: 'Shishgan shakl', en: 'Inflated form' },
      { uz: 'Pastel', en: 'Pastel' },
      { uz: 'Ichki yorug‘lik', en: 'Inner light' },
    ],
    prompt:
      'Design a [SCREEN] in claymorphism. Every object looks inflated: radius 28–40px on shapes that are already chunky. Each element carries two inset highlights (top-left white, bottom-right coloured) plus a large soft outer shadow in a darker tint of its own hue — never grey. Palette is pastel with high lightness and low saturation: lilac, mint, peach. Illustrations use the same puffy 3D language. Keep text on solid pastel fills so it stays legible against the soft edges.',
  },
  {
    id: 'y2k',
    name: 'Y2K / Frutiger Aero',
    era: '1998–2007',
    family: 'retro',
    summary: {
      uz: "Yaltiroq gel tugmalar, xrom, akva-ko'k, suv pufakchalari va shaffoflik. Millenium optimizmining vizual tili.",
      en: 'Glossy gel buttons, chrome, aqua blue, water bubbles and translucency — the visual language of millennial optimism.',
    },
    traits: [
      { uz: 'Gel yaltirash', en: 'Gel gloss' },
      { uz: 'Xrom', en: 'Chrome' },
      { uz: 'Akva ko‘k', en: 'Aqua blue' },
    ],
    prompt:
      'Design a [SCREEN] in Y2K / Frutiger Aero. Buttons are glossy gel capsules: a vertical gradient from bright to deep, a white specular highlight covering the top 45% clipped to the shape, and a 1px chrome rim. Palette is aqua blue, silver and white with a lens-flare bloom. Backgrounds suggest water, sky or blurred glass. Add reflective chrome edges and small bubble motifs. Radius is fully rounded on controls. Everything looks wet, optimistic and lit from a light source just off-screen.',
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    era: '2014–',
    family: 'retro',
    summary: {
      uz: "Neon pushti va siyan, quyosh botishi gradienti, perspektivali to'r va 80-yillar nostaljiyasi. Estetika mazmundan ustun.",
      en: 'Neon magenta and cyan, sunset gradients, a perspective grid and 1980s nostalgia. Aesthetic deliberately outranks utility.',
    },
    traits: [
      { uz: 'Neon gradient', en: 'Neon gradient' },
      { uz: 'Perspektiv to‘r', en: 'Perspective grid' },
      { uz: 'Glow', en: 'Glow' },
    ],
    prompt:
      'Design a [SCREEN] in vaporwave. Ground is a deep indigo-to-magenta sunset gradient with a cyan perspective grid receding to a horizon line. Type glows: magenta and cyan text shadows offset in opposite directions, like chromatic aberration. Add a low sun disc with horizontal scan gaps. Palette is strictly hot pink, cyan, purple and black. Chrome or marble-statue imagery is on-idiom. Keep body copy on a solid panel so the glow never eats legibility.',
  },
  {
    id: 'memphis',
    name: 'Memphis',
    era: '1981–',
    family: 'expressive',
    summary: {
      uz: "Tasodifiy geometrik shakllar, zigzaglar, nuqtalar va bir-biriga to'g'ri kelmaydigan yorqin ranglar. Ataylab o'ynoqi va tartibsiz.",
      en: 'Scattered geometric confetti, squiggles, dots and colours that refuse to coordinate. Deliberately playful and unruly.',
    },
    traits: [
      { uz: 'Konfetti shakllar', en: 'Confetti shapes' },
      { uz: 'Zigzag va nuqta', en: 'Squiggles and dots' },
      { uz: 'Birlamchi ranglar', en: 'Primary colours' },
    ],
    prompt:
      'Design a [SCREEN] in the Memphis style. Scatter flat geometric confetti — squiggles, triangles, half-circles, dot grids — across the background at varied rotations, never aligned to the content grid. Palette is unmixed primaries plus black and cream, with no gradients. Shapes may overlap and bleed off the edges. Type is bold and can sit at a slight angle. Content panels stay solid and rectangular so the chaos surrounds the information instead of covering it.',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk HUD',
    era: '1982–',
    family: 'retro',
    summary: {
      uz: "Qora fonda neon, kesilgan burchaklar, monokenli shrift va texnik telemetriya. Interfeys o'zini mashina paneli qilib ko'rsatadi.",
      en: 'Neon on black, clipped corners, monospaced type and telemetry readouts. The interface presents itself as machine instrumentation.',
    },
    traits: [
      { uz: 'Kesilgan burchak', en: 'Clipped corners' },
      { uz: 'Neon glow', en: 'Neon glow' },
      { uz: 'Monoshrift', en: 'Monospace' },
    ],
    prompt:
      'Design a [SCREEN] as a cyberpunk HUD. Panels are clipped-corner polygons (clip-path, not radius) on near-black, outlined in 1px cyan with an outer glow. All labels are uppercase monospace with wide letter-spacing and a leading marker like ">" or "//". Add telemetry noise: tick marks, index numbers, a scanline overlay at 4% opacity. Accent in cyan with magenta for alerts only. Numbers use tabular figures. Keep the glow off body text — outline the container instead.',
  },
  {
    id: 'aurora',
    name: 'Aurora / Mesh Gradient',
    era: '2021–',
    family: 'depth',
    summary: {
      uz: "Bir necha xira rangli dog' bir-biriga qo'shilib, yumshoq shimoliy shafaq foni hosil qiladi. Chegarasiz, yumshoq va zamonaviy.",
      en: 'Several heavily blurred colour blobs bleed into one another to form a soft northern-lights ground. Borderless, gentle, contemporary.',
    },
    traits: [
      { uz: 'Blur dog‘lar', en: 'Blurred blobs' },
      { uz: 'Chegarasiz', en: 'Borderless' },
      { uz: 'Yumshoq o‘tish', en: 'Soft blend' },
    ],
    prompt:
      'Design a [SCREEN] with an aurora mesh gradient. Place three or four large radial colour blobs (analogous hues, 30–40% of viewport each) on a near-white or near-black ground, blurred 80–120px so no edge is visible. Content sits on subtle, borderless surfaces separated by lightness alone. No hard lines anywhere. Animate the blobs slowly — 20s or longer, low amplitude — and disable it under prefers-reduced-motion. Keep the gradient behind a solid or heavily tinted panel wherever body text sits.',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    era: '1920–',
    family: 'expressive',
    summary: {
      uz: "Jurnal maketi: katta serif sarlavha, ustunlar, buyuk harf va nozik chiziqlar. Matnning o'zi kompozitsiyaga aylanadi.",
      en: 'Magazine layout: a large serif display, real columns, a drop cap and fine rules. The text itself becomes the composition.',
    },
    traits: [
      { uz: 'Serif display', en: 'Serif display' },
      { uz: 'Ustunlar', en: 'Columns' },
      { uz: 'Buyuk harf', en: 'Drop cap' },
    ],
    prompt:
      'Design a [SCREEN] as an editorial spread. A high-contrast serif display face at a genuinely large size (72px+) anchors the page, paired with a quiet sans for captions and metadata. Set body copy in measured columns at 60–70 characters. Include a drop cap, a pull quote breaking the column, and hairline rules with generous space above and below. Palette is paper, ink and one editorial accent. Images are rectangular with tight captions in small caps. Hierarchy comes from scale contrast, not colour.',
  },
  {
    id: 'terminal',
    name: 'Terminal / TUI',
    era: '1970–',
    family: 'retro',
    summary: {
      uz: "Monoshrift, fosfor yashil matn, ASCII ramkalar va miltillovchi kursor. Har bir belgi bir xil kenglikda — to'r shundan tug'iladi.",
      en: 'Monospace, phosphor-green text, ASCII frames and a blinking cursor. Every glyph shares one width, and the grid falls out of that.',
    },
    traits: [
      { uz: 'Monoshrift to‘r', en: 'Monospace grid' },
      { uz: 'Fosfor yashil', en: 'Phosphor green' },
      { uz: 'ASCII ramka', en: 'ASCII frame' },
    ],
    prompt:
      'Design a [SCREEN] as a terminal UI. Everything is monospace on a character grid — spacing is measured in ch units, never pixels. Ground is near-black; text is phosphor green (#33FF66-class) with a faint text-shadow bloom, plus amber for warnings. Frames are drawn with box-drawing characters or 1px borders that align to the character cell. Include a status line and a blinking block cursor. No radius, no images, no colour beyond two. Selection inverts foreground and background.',
  },
];

export const FAMILY_LABELS: Record<string, { uz: string; en: string }> = {
  all: { uz: 'Hammasi', en: 'All' },
  depth: { uz: 'Chuqurlik', en: 'Depth' },
  system: { uz: 'Tizimli', en: 'Systematic' },
  expressive: { uz: 'Ifodali', en: 'Expressive' },
  retro: { uz: 'Retro', en: 'Retro' },
};
