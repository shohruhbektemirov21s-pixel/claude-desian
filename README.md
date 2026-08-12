# Uslub Arxivi

UI/UX uslublar arxivi: bitta interfeys 18 xil uslubda **jonli render qilinadi**, har biri uchun
tayyor prompt beriladi. Yoniga 12 ta prompt texnikasi, Claude bilan ishlash qo'llanmasi, tekshirilgan
manbalar ro'yxati va 120 ta uslub nomidan iborat lug'at sahifasi qo'shilgan.

*An archive of UI styles: one interface rendered live in eighteen of them, each with the prompt that
reproduces it — plus twelve prompting techniques, a chapter on working with Claude, a list of
verified sources, and a 120-name vocabulary page.*

Sayt ikki tilli (o'zbek / ingliz), light va dark mavzuni qo'llab-quvvatlaydi, hech qanday runtime
bog'liqliksiz ishlaydi: freymvork yo'q, tashqi shrift yo'q, CDN yo'q.

---

## Nima bor

| Bo'lim | Tavsif |
| --- | --- |
| **Katalog** (`#catalog`) | 18 ta uslub. Har bir kartada **aynan bir xil** to'lov vidjeti turadi — faqat CSS skini almashadi. Shu qotirilgan skelet butun sahifaning asosiy dalili: har xil komponentda ko'rsatilsa, taqqoslash ma'nosini yo'qotadi. |
| **Prompt skillari** (`#skills`) | 12 ta texnika, ish jarayonining qaysi bosqichida kerakligiga qarab guruhlangan (brief → spetsifikatsiya → iteratsiya → yetkazish). Har birida nusxa olinadigan shablon. |
| **Claude bilan** (`#guide`) | 6 qadamli ish oqimi va faqat Claude bilan ishlaganda uchraydigan tuzoqlar (masalan, Artifact muhitida tashqi CDN bloklanadi). |
| **Manbalar** (`#sources`) | 19 ta rasmiy hujjat: Claude Code, prompt muhandisligi, dizayn tizimlari. Havola + qisqa izoh; matn ko'chirilmagan, chunki u tez eskiradi. |
| **120 uslub** (`gallery.html`) | Uslub nomlari lug'ati, 12 guruhga bo'lingan. Har bir plitkaning **Prompt** tugmasi quruq nomni emas, cheklov va holatlar qatori bilan tayyor qoralamani nusxalaydi. |

## Ishga tushirish

```bash
npm install
npm run dev          # http://localhost:5173
```

| Buyruq | Nima qiladi |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc --noEmit` + ikkala sahifani yig'ish → `dist/` |
| `npm run preview` | Yig'ilgan natijani ko'rish |
| `npm run typecheck` | Faqat tiplarni tekshirish |
| `npm run images` | Bosh sahifaning 19 ta fonini yuklash (mavjudlari o'tkazib yuboriladi) |
| `npm run images:gallery` | Galereya uchun 120 ta rasmni yuklash |

Rasmlar build vaqtida bir marta yuklanadi va repo bilan birga tarqaladi — runtime CDN'ga tayanmaydi.
Har bir rasm slug bo'yicha seed qilingan, shuning uchun bir xil nom har doim bir xil rasmni beradi.

## Tuzilishi

```
src/
  data/        styles.ts (18 uslub) · skills.ts (12 texnika) · guide.ts · resources.ts · gallery.ts (120 nom)
  ui/          chrome.ts (header/footer) · sections.ts · gallery-page.ts · specimen.ts · dom.ts · behaviour.ts
  styles/      base.css (tokenlar) · site.css (qobiq) · specimen.css (18 skin) · gallery.css
  main.ts      bosh sahifa kirish nuqtasi
  gallery.ts   galereya kirish nuqtasi
scripts/       rasm yuklovchilar
```

Ikkita muhim yechim:

1. **Ikki til CSS bilan hal qilingan.** Ikkala til ham hujjatda turadi, `<html class="lang-uz">`
   qaysi yarmini ko'rsatishni belgilaydi. Til almashtirish — bitta klass yozuvi, qayta render emas.
2. **Hech narsa qayta render qilinmaydi.** Sahifa bir marta string sifatida quriladi; keyin faqat
   atributlar o'zgaradi — tema `data-theme`, saralash esa bitta klass.

## Uslub

Saytning o'z qobig'i **glassmorphism** uslubida qurilgan, uslubning o'z qoidalariga rioya qilgan
holda: fon haqiqiy rangli (tekis fonda shisha effekti umuman ko'rinmaydi), chegara yuqori qirrada
yorqinroq, va shisha ustiga shisha qo'yilmaydi — kod bloklari tint, namuna sahnalari esa butunlay
noshaffof.

---

Rasmlar: [picsum.photos](https://picsum.photos) (Unsplash arxivi, seed bo'yicha).
