// Забирает JSON-ленту Behold, скачивает картинки в img/ig/ и пишет data/instagram.json.
// Картинки храним у себя: ссылки Instagram со временем протухают, а сайт должен грузиться быстро.
import { mkdir, writeFile, readdir, unlink } from 'node:fs/promises';

const FEED = process.env.BEHOLD_FEED_URL;
const MAX = 12;
const IMG_DIR = 'img/ig';

const res = await fetch(FEED, { headers: { accept: 'application/json' } });
if (!res.ok) throw new Error(`Feed HTTP ${res.status}`);
const feed = await res.json();
const raw = Array.isArray(feed) ? feed : (feed.posts || []);
if (!raw.length) { console.log('Feed is empty, keeping the current posts.'); process.exit(0); }

await mkdir(IMG_DIR, { recursive: true });
await mkdir('data', { recursive: true });

const pick = p => {
  const s = p.sizes?.medium || p.sizes?.large || p.sizes?.small;
  if (s?.mediaUrl) return { url: s.mediaUrl, w: s.width, h: s.height };
  const c = p.children?.[0]?.sizes?.medium;
  if (c?.mediaUrl) return { url: c.mediaUrl, w: c.width, h: c.height };
  const url = p.mediaType === 'VIDEO' ? p.thumbnailUrl : p.mediaUrl;
  return url ? { url, w: 0, h: 0 } : null;
};

const posts = [];
for (const p of raw) {
  if (posts.length >= MAX) break;
  const src = pick(p);
  if (!src) continue;
  const id = String(p.id).replace(/[^\w-]/g, '');
  const file = `${IMG_DIR}/${id}.jpg`;
  try {
    const r = await fetch(src.url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await writeFile(file, Buffer.from(await r.arrayBuffer()));
  } catch (e) { console.warn(`Skip ${id}: ${e.message}`); continue; }
  // Хэштеги на сайте не показываем
  const text = (p.prunedCaption ?? p.caption ?? '').replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();
  posts.push({
    id, img: file, w: src.w || 0, h: src.h || 0,
    link: p.permalink,
    type: p.isReel ? 'reel' : p.mediaType === 'VIDEO' ? 'video' : p.mediaType === 'CAROUSEL_ALBUM' ? 'carousel' : 'image',
    caption: text.length > 160 ? text.slice(0, 157).trimEnd() + '…' : text,
    alt: p.altText || '',
    date: p.timestamp ? new Date(p.timestamp).toISOString() : '',
  });
}
if (!posts.length) { console.log('No downloadable posts, keeping the current ones.'); process.exit(0); }

// Убираем картинки постов, которых больше нет в ленте
const keep = new Set(posts.map(p => p.img.split('/').pop()));
for (const f of await readdir(IMG_DIR)) if (!keep.has(f)) await unlink(`${IMG_DIR}/${f}`);

const out = { username: feed.username || 'aroma_candle.az', posts };
await writeFile('data/instagram.json', JSON.stringify(out, null, 1) + '\n');
console.log(`Saved ${posts.length} posts.`);
