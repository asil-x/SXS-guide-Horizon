// Game chạy nhảy nhỏ để giết thời gian trong lúc web đang cập nhật (kiểu game khi mất mạng).
// Nhân vật là chú khủng long chibi vẽ bằng canvas; chướng ngại vật là Fantomon của game (Mandragora, Boaro, Falko bay).
// Điều khiển: Space / ↑ / chạm để nhảy, ↓ để cúi. Kỷ lục lưu trong trình duyệt (nếu được).
import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n/index.jsx';

const H = 220;          // chiều cao canvas (px CSS)
const GROUND = 186;     // y mặt đất
const GRAV = 2300;      // px/s²
const JUMP = 760;       // vận tốc nhảy
const KEY = 'sxs.runner.best';

const loadImg = (src) => { const i = new Image(); i.src = src; return i; };

/** Vẽ khủng long chibi tại (x, y = chân), frame chạy 0/1, ducking: cúi. */
function drawDino(ctx, x, y, frame, ducking, dead) {
  const body = '#e8c374', dark = '#b08d57', belly = '#f6e7c1';
  ctx.save();
  ctx.translate(x, y);
  if (ducking) ctx.scale(1.15, 0.72);
  // đuôi
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.moveTo(-18, -26); ctx.quadraticCurveTo(-40, -30, -44, -16); ctx.quadraticCurveTo(-30, -18, -14, -14); ctx.fill();
  // gai lưng
  ctx.fillStyle = dark;
  for (const [sx, sy] of [[-10, -44], [0, -50], [10, -52]]) { ctx.beginPath(); ctx.moveTo(sx - 5, sy + 6); ctx.lineTo(sx, sy - 4); ctx.lineTo(sx + 5, sy + 6); ctx.fill(); }
  // thân
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -26, 22, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = belly;
  ctx.beginPath(); ctx.ellipse(6, -20, 12, 11, 0, 0, Math.PI * 2); ctx.fill();
  // đầu
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(18, -50, 17, 14, -0.1, 0, Math.PI * 2); ctx.fill();
  // mắt
  if (dead) {
    ctx.strokeStyle = '#2a1d0e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(19, -57); ctx.lineTo(25, -51); ctx.moveTo(25, -57); ctx.lineTo(19, -51); ctx.stroke();
  } else {
    ctx.fillStyle = '#2a1d0e'; ctx.beginPath(); ctx.arc(22, -54, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(23, -55, 1.1, 0, Math.PI * 2); ctx.fill();
  }
  // má hồng + miệng
  ctx.fillStyle = 'rgba(240,120,110,.55)'; ctx.beginPath(); ctx.ellipse(27, -46, 3.5, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a5520'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(30, -46, 3, 0.2, Math.PI - 0.6); ctx.stroke();
  // tay
  ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(16, -26, 5, 3, 0.6, 0, Math.PI * 2); ctx.fill();
  // chân (2 khung hình)
  ctx.fillStyle = dark;
  const a = frame ? 4 : -4;
  ctx.beginPath(); ctx.roundRect(-10 + a, -10, 9, 12, 3); ctx.fill();
  ctx.beginPath(); ctx.roundRect(4 - a, -10, 9, 12, 3); ctx.fill();
  ctx.restore();
}

export default function RunnerGame() {
  const t = useT();
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [state, setState] = useState('idle'); // idle | run | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; } });
  const G = useRef(null);
  const input = useRef({ jump: false, duck: false });

  useEffect(() => {
    const imgs = { mandragora: loadImg('/img/pets/mandragora.png'), boaro: loadImg('/img/pets/boaro.png'), falko: loadImg('/img/pets/falko.png') };
    const c = canvas.current, ctx = c.getContext('2d');
    let W = 600, raf = 0, last = 0;
    const resize = () => {
      W = wrap.current.clientWidth;
      const dpr = window.devicePixelRatio || 1;
      c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(wrap.current);

    const fresh = () => ({ y: 0, vy: 0, speed: 330, dist: 0, obs: [], next: 1.1, t: 0, over: false, hills: [0, 260, 540, 820].map((x) => ({ x, h: 20 + Math.random() * 26 })), stars: Array.from({ length: 24 }, () => ({ x: Math.random() * 1600, y: 10 + Math.random() * 110, r: Math.random() * 1.4 + .3 })) });
    G.current = fresh();

    const spawn = (g) => {
      const flyer = g.dist > 2200 && Math.random() < 0.3;
      if (flyer) {
        const high = Math.random() < 0.5;
        g.obs.push({ kind: 'falko', x: W + 40, w: 46, h: 40, y: GROUND - (high ? 92 : 48), fly: true });
      } else {
        const big = Math.random() < 0.4;
        const pair = !big && g.dist > 1200 && Math.random() < 0.3;
        g.obs.push({ kind: big ? 'boaro' : 'mandragora', x: W + 40, w: big ? 54 : 36, h: big ? 52 : 46, y: GROUND, fly: false });
        if (pair) g.obs.push({ kind: 'mandragora', x: W + 80, w: 36, h: 46, y: GROUND, fly: false });
      }
      g.next = (0.9 + Math.random() * 0.9) * (330 / g.speed) * 1.4;
    };

    const draw = (g, ducking) => {
      ctx.clearRect(0, 0, W, H);
      // sao
      ctx.fillStyle = 'rgba(232,195,116,.55)';
      for (const s of g.stars) { const x = ((s.x - g.dist * 0.05) % 1600 + 1600) % 1600; if (x < W) { ctx.beginPath(); ctx.arc(x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); } }
      // đồi xa
      ctx.fillStyle = 'rgba(176,141,87,.12)';
      for (const h of g.hills) { const x = ((h.x - g.dist * 0.25) % 1100 + 1100) % 1100 - 100; ctx.beginPath(); ctx.ellipse(x, GROUND, 120, h.h, 0, Math.PI, 0); ctx.fill(); }
      // mặt đất
      ctx.strokeStyle = 'rgba(232,195,116,.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, GROUND + 1); ctx.lineTo(W, GROUND + 1); ctx.stroke();
      ctx.fillStyle = 'rgba(232,195,116,.35)';
      for (let i = 0; i < 30; i++) { const x = ((i * 53 - g.dist) % (W + 60) + W + 60) % (W + 60); ctx.fillRect(x, GROUND + 7 + (i % 3) * 4, 6 + (i % 4) * 3, 2); }
      // chướng ngại
      for (const o of g.obs) {
        const im = imgs[o.kind];
        const bob = o.fly ? Math.sin(g.t * 10 + o.x * 0.05) * 3 : 0;
        if (im.complete && im.naturalWidth) {
          ctx.save();
          if (o.kind === 'falko' || o.kind === 'boaro') { ctx.translate(o.x + o.w, 0); ctx.scale(-1, 1); ctx.drawImage(im, 0, o.y - o.h + bob, o.w, o.h); }
          else ctx.drawImage(im, o.x, o.y - o.h + bob, o.w, o.h);
          ctx.restore();
        } else { ctx.fillStyle = '#b08d57'; ctx.fillRect(o.x, o.y - o.h, o.w, o.h); }
      }
      // khủng long
      const run = g.y === 0 && !g.over ? Math.floor(g.t * 12) % 2 : 0;
      drawDino(ctx, 70, GROUND - g.y, run, ducking && g.y === 0, g.over);
    };

    const frame = (now) => {
      const g = G.current;
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      if (g.running && !g.over) {
        const inp = input.current;
        if (inp.jump && g.y === 0) { g.vy = JUMP; inp.jump = false; }
        g.vy -= GRAV * dt * (inp.duck && g.y > 0 ? 2.2 : 1);
        g.y = Math.max(0, g.y + g.vy * dt);
        if (g.y === 0) g.vy = 0;
        g.t += dt; g.speed = Math.min(820, g.speed + 9 * dt); g.dist += g.speed * dt;
        g.next -= dt; if (g.next <= 0) spawn(g);
        for (const o of g.obs) o.x -= g.speed * dt;
        g.obs = g.obs.filter((o) => o.x + o.w > -20);
        // va chạm (hộp thu nhỏ cho dễ chịu)
        const ducking = inp.duck && g.y === 0;
        const dx0 = 70 - 18, dx1 = 70 + 30, dyTop = GROUND - g.y - (ducking ? 44 : 62), dyBot = GROUND - g.y - 2;
        for (const o of g.obs) {
          const ox0 = o.x + o.w * 0.18, ox1 = o.x + o.w * 0.82, oyTop = o.y - o.h * 0.85, oyBot = o.y - o.h * 0.1;
          if (dx1 > ox0 && dx0 < ox1 && dyBot > oyTop && dyTop < oyBot) {
            g.over = true;
            const s = Math.floor(g.dist / 10);
            setState('over');
            setBest((b) => { const nb = Math.max(b, s); try { localStorage.setItem(KEY, String(nb)); } catch {} return nb; });
          }
        }
        const s = Math.floor(g.dist / 10);
        if (s !== g.shown) { g.shown = s; setScore(s); }
      }
      draw(g, input.current.duck);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  const start = () => {
    const g = G.current;
    if (!g) return;
    if (!g.running || g.over) {
      Object.assign(g, { y: 0, vy: 0, speed: 330, dist: 0, obs: [], next: 1.1, t: 0, over: false, running: true, shown: -1 });
      setScore(0); setState('run');
    }
    input.current.jump = true;
  };

  useEffect(() => {
    const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    const inView = () => { const r = wrap.current?.getBoundingClientRect(); return r && r.bottom > 0 && r.top < innerHeight; };
    const down = (e) => {
      if (typing(e) || !inView()) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); start(); }
      else if (e.code === 'ArrowDown') { e.preventDefault(); input.current.duck = true; }
    };
    const up = (e) => { if (e.code === 'ArrowDown') input.current.duck = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  return (
    <div className='runner' ref={wrap} onPointerDown={(e) => { e.preventDefault(); start(); }} role='application' aria-label={t('rg.label')}>
      <canvas ref={canvas} />
      <div className='runner-score'><span>HI {String(best).padStart(5, '0')}</span><b>{String(score).padStart(5, '0')}</b></div>
      {state !== 'run' && (
        <div className='runner-msg'>
          <b>{state === 'over' ? t('rg.over') : t('rg.start')}</b>
          <small>{t('rg.help')}</small>
        </div>
      )}
    </div>
  );
}
