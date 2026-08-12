/**
 * Uslub Arxivi — reference image fetcher
 *
 * Runtime image CDNs proved too slow to rely on (one request took 62s), so every
 * photo is pulled once at build time into public/img/styles/ and shipped with the
 * site. Re-run with `npm run images` to refresh; existing files are skipped.
 *
 * Source: picsum.photos — the Unsplash archive, addressed by seed so the same
 * seed always returns the same photo. Keyword services were tried first and
 * rejected: they returned off-topic frames with credit watermarks burned in.
 *
 * The photos are backdrops, not illustrations. Each card grades its own copy
 * through CSS filters and blend modes so the texture takes on that style's
 * palette, which is why an abstract archive beats literal keyword matching.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'img', 'styles');

/** file name -> picsum seed. Seeds are curated: each one was pulled and eyeballed. */
const SHOTS = [
  ['skeuomorphism', 'leatherbound'],
  ['flat', 'colorfield'],
  ['material', 'paperstack'],
  ['neumorphism', 'plasterwall'],
  ['glassmorphism', 'prismlight'],
  ['neo-brutalism', 'concreteslab'],
  ['swiss', 'gridposter'],
  ['minimalism', 'quietroom'],
  ['dark-mode', 'nightcity'],
  ['bento', 'modulargrid'],
  ['claymorphism', 'pastelclay'],
  ['y2k', 'chromeshine'],
  ['vaporwave', 'sunsethaze'],
  ['memphis', 'confetti'],
  ['cyberpunk', 'neonalley'],
  ['aurora', 'polarsky'],
  ['editorial', 'presslead'],
  ['terminal', 'phosphor'],
  ['hero', 'duskwash'],
];

const W = 900;
const H = 600;
const TIMEOUT = 25_000;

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

async function fetchOne([id, seed]) {
  const dest = join(OUT, `${id}.jpg`);
  if (await exists(dest)) return { id, status: 'cached' };

  const url = `https://picsum.photos/seed/${seed}/${W}/${H}`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const buf = await grab(url);
      await writeFile(dest, buf);
      return { id, status: 'ok', kb: Math.round(buf.length / 1024) };
    } catch {
      /* transient — picsum throttles bursts, so just try again */
    }
  }
  return { id, status: 'FAILED' };
}

/** Small concurrency pool — these hosts throttle hard when hit all at once. */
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

await mkdir(OUT, { recursive: true });
const results = await pool(SHOTS, 4, fetchOne);

let failed = 0;
for (const r of results) {
  if (r.status === 'FAILED') failed++;
  console.log(`${r.status.padEnd(7)} ${r.id}${r.kb ? ` (${r.kb}KB)` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} images ready in public/img/styles`);
if (failed) {
  console.log('Cards without a photo fall back to their CSS gradient — the site still builds.');
}
