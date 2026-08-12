/**
 * Uslub Arxivi — gallery image fetcher (120 tiles)
 *
 * Same contract as fetch-images.mjs: pull once at build time, ship the files,
 * skip anything already on disk. Re-run with `npm run images:gallery`.
 *
 * The slug list is generated alongside src/data/gallery.ts rather than typed
 * here, so a rename in the data file cannot leave an orphaned image behind.
 *
 * Tiles are small on screen, so these are fetched at 560×380 — a third of the
 * bytes of the home-page shots, across six times as many files.
 */
import { mkdir, writeFile, access, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const OUT = join(ROOT, 'public', 'img', 'gallery');

const W = 560;
const H = 380;
const TIMEOUT = 25_000;
const CONCURRENCY = 6;

async function grab(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { redirect: 'follow', signal: ctl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 4096) throw new Error('suspiciously small');
    return buf;
  } finally {
    clearTimeout(timer);
  }
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function fetchOne(slug) {
  const dest = join(OUT, `${slug}.jpg`);
  if (await exists(dest)) return { slug, status: 'cached' };

  /* The slug is the seed: the same name always resolves to the same photo, so
     the page looks identical on every machine that runs this. */
  const url = `https://picsum.photos/seed/${encodeURIComponent(slug)}/${W}/${H}`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const buf = await grab(url);
      await writeFile(dest, buf);
      return { slug, status: 'ok', kb: Math.round(buf.length / 1024) };
    } catch {
      /* transient — the host throttles bursts, so back off briefly and retry */
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
  return { slug, status: 'FAILED' };
}

async function pool(items, limit, worker) {
  const out = [];
  let cursor = 0;
  const runners = Array.from({ length: limit }, async () => {
    while (cursor < items.length) {
      const i = cursor++;
      out[i] = await worker(items[i]);
    }
  });
  await Promise.all(runners);
  return out;
}

const slugs = JSON.parse(await readFile(join(HERE, 'gallery-slugs.json'), 'utf8'));

await mkdir(OUT, { recursive: true });
const results = await pool(slugs, CONCURRENCY, fetchOne);

let failed = 0;
let fetched = 0;
let bytes = 0;
for (const r of results) {
  if (r.status === 'FAILED') failed++;
  if (r.status === 'ok') {
    fetched++;
    bytes += r.kb ?? 0;
  }
}

console.log(`${results.length - failed}/${results.length} images ready in public/img/gallery`);
console.log(`${fetched} newly fetched (${Math.round(bytes / 1024)} MB), ${results.length - fetched - failed} already cached`);
if (failed) {
  console.log('Failed slugs:', results.filter((r) => r.status === 'FAILED').map((r) => r.slug).join(', '));
  console.log('Tiles without a photo fall back to their generated gradient — the page still builds.');
}
