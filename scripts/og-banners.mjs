// Vẽ banner chia sẻ link (1200×630) cho mọi trang: public/og/<slug>.jpg. Chạy: npm run build && npm run og
// Cách làm: dựng một trang tạm trên server nội bộ, Edge/Chrome headless vẽ từng banner bằng canvas
// (ảnh nền, icon, tiêu đề, mô tả của trang) rồi gửi ảnh JPG về server để lưu. Không cần thư viện ảnh nào.
// Đường dẫn trình duyệt: biến môi trường BROWSER, mặc định Edge trên Windows.
// Chạy từ PowerShell hoặc cmd: gọi từ Git Bash thì Edge headless thoát ngay mà không vẽ gì.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { ROOT, collectPages } from './lib/pages.mjs';

const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'public/og');
const BROWSER = process.env.BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
if (!fs.existsSync(path.join(DIST, 'img'))) { console.error('Chạy npm run build trước.'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv.slice(2); // npm run og -- <slug> ... để vẽ lại vài trang
const pages = collectPages().filter((p) => !only.length || only.includes(p.slug));

const PAGE = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="/nm/@fontsource/playfair-display/700.css">
<link rel="stylesheet" href="/nm/@fontsource-variable/inter/index.css">
<body style="margin:0;background:#000"><canvas id="c" width="1200" height="630"></canvas>
<script>
const PAGES = ${JSON.stringify(pages)};
const W = 1200, H = 630, GOLD = '#e8c374', GOLD2 = '#b08d57', TEXT = '#f1ece2', MUTED = '#a7adba';
const img = (src) => new Promise((ok) => { if (!src) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = '/img/' + src.replace(/^\\/?(img\\/)?/, ''); });
function rr(x, y, w, h, r, ctx) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function wrap(ctx, text, max) {
  const words = String(text).split(/\\s+/), lines = [];
  let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  return lines;
}
function clamp(ctx, lines, n, max) {
  if (lines.length <= n) return lines;
  const out = lines.slice(0, n); let last = out[n - 1];
  while (ctx.measureText(last + '…').width > max && last.includes(' ')) last = last.slice(0, last.lastIndexOf(' '));
  out[n - 1] = last + '…'; return out;
}
async function draw(p, logo, siteCover) {
  const c = document.getElementById('c'), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0b0f17'; ctx.fillRect(0, 0, W, H);
  const cover = await img(p.cover);
  const wide = cover && cover.naturalWidth / cover.naturalHeight > 1.25;
  const bg = wide ? cover : siteCover;
  if (bg) {
    const s = Math.max(W / bg.naturalWidth, H / bg.naturalHeight);
    const w = bg.naturalWidth * s, h = bg.naturalHeight * s;
    ctx.filter = wide ? 'saturate(1.05)' : 'blur(3px) saturate(.9)';
    ctx.drawImage(bg, (W - w) / 2, (H - h) / 2, w, h);
    ctx.filter = 'none';
  }
  // phủ tối bên trái cho chữ dễ đọc
  let g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(8,11,18,.96)'); g.addColorStop(.55, 'rgba(8,11,18,.82)'); g.addColorStop(1, 'rgba(8,11,18,.35)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, H * .55, 0, H);
  g.addColorStop(0, 'rgba(8,11,18,0)'); g.addColorStop(1, 'rgba(8,11,18,.7)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // khung vàng
  ctx.strokeStyle = 'rgba(232,195,116,.55)'; ctx.lineWidth = 2; rr(22, 22, W - 44, H - 44, 18, ctx); ctx.stroke();

  // icon bên phải
  const icon = wide && p.icon === p.cover ? null : await img(p.icon);
  const right = icon ? 330 : 0;
  if (icon) {
    const box = 280, x = W - 70 - box, y = (H - box) / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(232,195,116,.35)'; ctx.shadowBlur = 40;
    rr(x, y, box, box, 36, ctx); ctx.fillStyle = 'rgba(20,26,38,.88)'; ctx.fill();
    ctx.restore();
    ctx.strokeStyle = GOLD2; ctx.lineWidth = 3; rr(x, y, box, box, 36, ctx); ctx.stroke();
    const pad = 26, s = Math.min((box - pad * 2) / icon.naturalWidth, (box - pad * 2) / icon.naturalHeight);
    const w = icon.naturalWidth * s, h = icon.naturalHeight * s;
    ctx.save(); rr(x + 6, y + 6, box - 12, box - 12, 30, ctx); ctx.clip();
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(icon, x + (box - w) / 2, y + (box - h) / 2, w, h);
    ctx.restore();
  }

  // thương hiệu
  const X = 70;
  if (logo) { ctx.save(); rr(X, 62, 54, 54, 12, ctx); ctx.clip(); ctx.drawImage(logo, X, 62, 54, 54); ctx.restore(); }
  ctx.fillStyle = GOLD; ctx.font = '700 28px "Playfair Display"'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('Sword x Staff', X + 68, 88);
  ctx.fillStyle = MUTED; ctx.font = '600 16px "Inter Variable"'; ctx.letterSpacing = '3px';
  ctx.fillText('BY GUILD HORIZON', X + 68, 111); ctx.letterSpacing = '0px';

  // nhãn mục
  ctx.font = '700 18px "Inter Variable"';
  const lab = String(p.label || '').toUpperCase(); ctx.letterSpacing = '2px';
  const lw = ctx.measureText(lab).width + 32;
  rr(X, 170, lw, 38, 19, ctx); ctx.fillStyle = 'rgba(232,195,116,.14)'; ctx.fill();
  ctx.strokeStyle = 'rgba(232,195,116,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = GOLD; ctx.fillText(lab, X + 16, 196); ctx.letterSpacing = '0px';

  // tiêu đề: thu nhỏ tới khi vừa 3 dòng
  const maxW = W - X - 70 - right;
  let size = 74, lines;
  for (; size >= 40; size -= 2) { ctx.font = '700 ' + size + 'px "Playfair Display"'; lines = wrap(ctx, p.title, maxW); if (lines.length <= 3) break; }
  lines = clamp(ctx, lines, 3, maxW);
  ctx.fillStyle = TEXT;
  let y = 232 + size;
  for (const l of lines) { ctx.fillText(l, X, y); y += size * 1.15; }

  // mô tả
  if (p.desc) {
    ctx.font = '400 25px "Inter Variable"'; ctx.fillStyle = MUTED;
    const dl = clamp(ctx, wrap(ctx, p.desc, maxW), 2, maxW);
    y += 8;
    for (const l of dl) { if (y > H - 70) break; ctx.fillText(l, X, y); y += 36; }
  }
  // tên miền
  ctx.font = '700 20px "Inter Variable"'; ctx.fillStyle = GOLD2; ctx.fillText('sxssea.xyz', X, H - 52);
  return new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.86));
}
(async () => {
  await document.fonts.load('700 40px "Playfair Display"', 'Đồng hành ắ');
  await document.fonts.load('400 20px "Inter Variable"', 'Đồng hành ắ');
  await document.fonts.load('700 20px "Inter Variable"', 'ĐỒNG HÀNH');
  const [logo, siteCover] = await Promise.all([img('logo.webp'), img('sword-x-staff-cover.webp')]);
  for (const p of PAGES) {
    const blob = await draw(p, logo, siteCover);
    await fetch('/save/' + p.slug, { method: 'POST', body: blob });
  }
  document.body.setAttribute('data-done', PAGES.length);
})();
</script>`;

const TYPES = { '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
let saved = 0;
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (req.method === 'POST' && url.startsWith('/save/')) {
    const slug = path.basename(url);
    const chunks = [];
    req.on('data', (d) => chunks.push(d));
    req.on('end', () => { fs.writeFileSync(path.join(OUT, slug + '.jpg'), Buffer.concat(chunks)); saved++; res.end('ok'); });
    return;
  }
  if (url === '/__og') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(PAGE); }
  const base = url.startsWith('/nm/') ? path.join(ROOT, 'node_modules', url.slice(4)) : path.join(DIST, url);
  if (!fs.existsSync(base) || fs.statSync(base).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(base)] || 'application/octet-stream' });
  fs.createReadStream(base).pipe(res);
});
server.listen(0, () => {
  const port = server.address().port;
  // virtual-time-budget: trình duyệt chờ mọi tải ảnh/gửi ảnh xong rồi mới thoát
  // (spawn bất đồng bộ: server này phải còn trả lời được trình duyệt trong lúc chờ)
  const b = spawn(BROWSER, ['--headless=new', '--disable-gpu', '--user-data-dir=' + path.join(os.tmpdir(), 'sxs-og-browser'), '--no-first-run', '--hide-scrollbars', '--virtual-time-budget=600000', '--dump-dom', `http://localhost:${port}/__og`], { stdio: process.env.OG_DEBUG ? 'inherit' : 'ignore' });
  b.on('error', (e) => { console.error('Không chạy được trình duyệt:', e.message); process.exit(1); });
  b.on('exit', () => {
    server.close();
    console.log(`og-banners: ${saved}/${pages.length} banner -> public/og/`);
    if (saved < pages.length) process.exitCode = 1;
  });
});
