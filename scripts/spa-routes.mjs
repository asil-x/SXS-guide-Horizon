// Chạy sau `vite build` (npm run build). Host tĩnh không tự trả index.html cho đường dẫn như /guides/abc,
// nên script này tạo sẵn dist/<đường dẫn>/index.html cho mọi trang (kèm tiêu đề, mô tả và banner riêng khi chia sẻ link),
// dist/404.html cho đường dẫn lạ, và dist/sitemap.xml đầy đủ.
// Banner chia sẻ: public/og/<slug>.jpg, vẽ bằng `npm run og` (scripts/og-banners.mjs). Trang chưa có banner dùng og-image.jpg.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SITE, collectPages } from './lib/pages.mjs';

const DIST = path.join(ROOT, 'dist');
const SUFFIX = ' | Sword x Staff Guide - Guild Horizon';
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const set = (out, re, v) => out.replace(re, `$1${esc(v)}$2`);

const pages = collectPages();
let withBanner = 0;

function pageHtml({ route, slug, title, desc }) {
  let out = html;
  // Host trả trang ở dạng thư mục (/guides/abc/), nên link chuẩn có dấu / ở cuối để khỏi bị chuyển hướng.
  const url = SITE + route + '/';
  if (title) {
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(title + SUFFIX)}</title>`);
    out = set(out, /(<meta property="og:title" content=")[^"]*(")/, title);
    out = set(out, /(<meta name="twitter:title" content=")[^"]*(")/, title);
    out = set(out, /(<meta property="og:image:alt" content=")[^"]*(")/, title);
  }
  if (desc) {
    out = set(out, /(<meta name="description" content=")[^"]*(")/, desc);
    out = set(out, /(<meta property="og:description" content=")[^"]*(")/, desc);
    out = set(out, /(<meta name="twitter:description" content=")[^"]*(")/, desc);
  }
  if (fs.existsSync(path.join(DIST, 'og', slug + '.jpg'))) {
    withBanner++;
    const img = `${SITE}/og/${slug}.jpg`;
    out = set(out, /(<meta property="og:image" content=")[^"]*(")/, img);
    out = set(out, /(<meta property="og:image:secure_url" content=")[^"]*(")/, img);
    out = set(out, /(<meta name="twitter:image" content=")[^"]*(")/, img);
  }
  out = set(out, /(<link rel="canonical" href=")[^"]*(")/, url);
  return set(out, /(<meta property="og:url" content=")[^"]*(")/, url);
}

for (const p of pages) {
  const dir = path.join(DIST, p.route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml(p));
}
fs.writeFileSync(path.join(DIST, '404.html'), html);

const today = new Date().toISOString().slice(0, 10);
const urls = [{ route: '', pr: '1.0' }, ...pages.map((p) => ({ route: p.route + '/', pr: p.route.startsWith('/guides/') ? '0.8' : '0.6' }))];
fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${SITE}${u.route || '/'}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${u.pr}</priority></url>`).join('\n') +
  '\n</urlset>\n');
const missing = pages.length - withBanner;
console.log(`spa-routes: ${pages.length} trang (${withBanner} có banner riêng${missing ? ', ' + missing + ' dùng ảnh chung, chạy npm run og' : ''}), 404.html, sitemap ${urls.length} URL`);
