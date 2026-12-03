// Danh sách mọi trang có đường dẫn riêng (bài viết, dữ liệu, giới thiệu) kèm tiêu đề, mô tả, ảnh bìa và icon.
// Dùng chung cho scripts/spa-routes.mjs (tạo index.html từng trang) và scripts/og-banners.mjs (vẽ banner chia sẻ).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SITE = 'https://sxssea.xyz';

const field = (src, key) => {
  const m = new RegExp(`\\b${key}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`).exec(src);
  return m ? m[2].replace(/\\(.)/g, '$1') : null;
};

const CAT = { class: 'Build class', guide: 'Hướng dẫn', tool: 'Công cụ' };
const DB_TITLE = { skills: 'Kỹ năng', fantomons: 'Fantomon', companions: 'Đồng hành', items: 'Vật phẩm', relics: 'Cổ vật' };
const DB_FULL = { 'destiny-fruit': { title: 'Tỉ lệ rơi Destiny Fruit', desc: 'Tỉ lệ rơi Destiny Fruit theo độ hiếm và từng loại phần thưởng.' } };
const DB_DESC = {
  skills: 'Tra cứu skill của mọi class: mô tả, nguyên tố, độ hiếm.',
  fantomons: 'Tra cứu Fantomon: chỉ số, skill và cách nuôi.',
  companions: 'Tra cứu 90 đồng hành: chỉ số Affinity theo level, quà thích và skill khi chiến đấu theo từng class.',
  items: 'Tra cứu vật phẩm và nguồn kiếm.',
  relics: 'Tra cứu cổ vật: chỉ số theo level và sao, bộ và nơi rơi.',
};

/** slug: tên file banner (public/og/<slug>.jpg). */
export function collectPages() {
  const pages = [];
  for (const f of fs.readdirSync(path.join(ROOT, 'src/guides')).filter((f) => f.endsWith('.jsx'))) {
    const src = fs.readFileSync(path.join(ROOT, 'src/guides', f), 'utf8');
    if (/\bdraft:\s*true/.test(src)) continue;
    const slug = f.replace(/\.jsx$/, '');
    pages.push({
      route: '/guides/' + slug, slug, title: field(src, 'title'), desc: field(src, 'desc'),
      cover: field(src, 'cover'), icon: field(src, 'icon') || field(src, 'cover'), label: CAT[field(src, 'category')] || 'Hướng dẫn',
    });
  }
  const site = fs.readFileSync(path.join(ROOT, 'src/lib/site.js'), 'utf8');
  const dbBlock = /DB_KINDS\s*=\s*\[([\s\S]*?)\];/.exec(site)[1];
  for (const m of dbBlock.matchAll(/key:\s*'([^']+)',\s*icon:\s*'([^']+)'/g)) {
    const [, key, icon] = m;
    pages.push({
      route: '/db/' + key, slug: 'db-' + key, icon, cover: null, label: 'Dữ liệu',
      ...(DB_FULL[key] || { title: 'Dữ liệu ' + (DB_TITLE[key] || key), desc: DB_DESC[key] || null }),
    });
  }
  pages.push({ route: '/about', slug: 'about', title: 'Về chúng tôi', desc: 'Guild Horizon, một guild nhỏ ở server Setting Off, và cuốn cẩm nang Sword x Staff tiếng Việt.', icon: 'logo.webp', cover: null, label: 'Guild Horizon' });
  return pages;
}
