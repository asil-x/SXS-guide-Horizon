// Lộ trình / lịch mở khoá nội dung theo server của người xem (dữ liệu: src/lib/roadmap.js).
// Người xem chọn vùng server đang ở + hôm nay là ngày thứ mấy của vùng, mọi mốc được quy ra ngày thật.
// Lựa chọn được nhớ trong trình duyệt và chia sẻ được qua link (?rk=<vùng>&rd=<ngày vùng mở>).
import { useEffect, useMemo, useState } from 'react';
import { DIFFS, GLOBAL_LAUNCH, KINGDOMS, TYPES } from '../../lib/roadmap.js';
import { useLang } from '../../i18n/index.jsx';

const S = {
  vi: {
    where: 'Server đang ở vùng', dayOf: 'Hôm nay là ngày thứ', open: 'Ngày server bắt đầu',
    example: 'Ví dụ: server Setting Off bắt đầu ngày 04/11/2026. Lịch sẽ tự tính ngày mở của từng vùng, phó bản và sự kiện.',
    or: 'hoặc nhập theo vùng server đang ở',
    reset: 'Về mặc định', share: 'Chép link lịch này', copied: 'Đã chép link!',
    defaultNote: 'Mặc định theo ngày ra mắt bản global ({d}). Hãy chỉnh theo server của bạn để ngày chính xác hơn.',
    today: 'Hôm nay', season: 'Season {s}', preSeason: 'Trước Season 1', day: 'Ngày {d}', dayOfLen: 'Ngày {d} / ~{l}',
    serverDay: 'Ngày server {d}', next: 'Sắp tới', nextKingdom: '{k} mở khoảng {date} (còn ~{n} ngày)',
    inDays: 'còn {n} ngày', tomorrow: 'ngày mai', ago: '{n} ngày trước', nothing: 'Không có mốc nào sắp tới với bộ lọc này.',
    list: 'Dòng thời gian', cal: 'Lịch tháng', all: 'Tất cả', approx: 'Ngày dự kiến: độ dài vùng trên server có thể khác.',
    opens: 'Mở {date}', lasts: 'kéo dài ~{n} ngày', merge: 'Gộp server', unlock: 'Vật phẩm mở vùng', drop: 'Đồ đỏ x{x}',
    lv: 'Lv.{l}', noPower: 'không cần Power', prev: 'Tháng trước', nextM: 'Tháng sau', thisMonth: 'Tháng này',
    empty: 'Không có mốc nào trong ngày này.', future: 'Chưa có ở bản global',
    week: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  },
  en: {
    where: 'Your server is in', dayOf: 'Today is day', open: 'Server start date',
    example: 'Example: the Setting Off server started on 04/11/2026. The calendar works out when every kingdom, dungeon and event opens.',
    or: 'or set it by the kingdom your server is in',
    reset: 'Reset', share: 'Copy link to this calendar', copied: 'Link copied!',
    defaultNote: 'Defaults to the global launch date ({d}). Set your own server for accurate dates.',
    today: 'Today', season: 'Season {s}', preSeason: 'Before Season 1', day: 'Day {d}', dayOfLen: 'Day {d} / ~{l}',
    serverDay: 'Server day {d}', next: 'Coming up', nextKingdom: '{k} opens around {date} (~{n} days)',
    inDays: 'in {n} days', tomorrow: 'tomorrow', ago: '{n} days ago', nothing: 'Nothing coming up with these filters.',
    list: 'Timeline', cal: 'Month', all: 'All', approx: 'Estimated date: kingdom lengths can differ on your server.',
    opens: 'Opens {date}', lasts: 'lasts ~{n} days', merge: 'Server merge', unlock: 'Kingdom unlock items', drop: 'Red drops x{x}',
    lv: 'Lv.{l}', noPower: 'no Power needed', prev: 'Previous month', nextM: 'Next month', thisMonth: 'This month',
    empty: 'Nothing on this day.', future: 'Not on global yet',
    week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
};

const DAY = 864e5;
const toNum = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
const toISO = (n) => new Date(n * DAY).toISOString().slice(0, 10);
const todayNum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
const utc = (n) => new Date(n * DAY);
const fmtP = (n) => (n >= 1e9 ? +(n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? +(n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'K' : String(n));
const KEY = 'sxs.roadmap';
const DEFAULT = { k: 0, date: toNum(GLOBAL_LAUNCH) };

function loadAnchor() {
  try {
    const q = new URLSearchParams(location.search);
    const k = KINGDOMS.findIndex((x) => x.id === q.get('rk'));
    if (k >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(q.get('rd') || '')) return { k, date: toNum(q.get('rd')) };
  } catch {}
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (v && KINGDOMS[v.k] && Number.isFinite(v.date)) return v;
  } catch {}
  return DEFAULT;
}

/** Dùng chung cho cả trang: điểm neo (vùng + ngày vùng đó mở) và mọi mốc đã quy ra ngày. */
function useRoadmap() {
  const [anchor, setAnchorState] = useState(loadAnchor);
  const setAnchor = (a) => {
    setAnchorState(a);
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {}
  };
  const today = todayNum();
  const starts = KINGDOMS.map((k) => anchor.date + k.day - KINGDOMS[anchor.k].day);
  let cur = 0;
  starts.forEach((s, i) => { if (s <= today) cur = i; });
  const events = useMemo(() => KINGDOMS.flatMap((k, ki) => [
    { t: 'region', d: 1, n: k.name, season: k.season },
    ...k.events,
  ].map((e, j) => {
    const date = starts[ki] + e.d - 1;
    // Ngày của vùng chưa mở chỉ là dự kiến: độ dài vùng trên từng server khác nhau.
    return { ...e, key: k.id + '-' + j, ki, k, date, sday: date - starts[0] + 1, approx: ki > Math.max(cur, anchor.k) };
  })).sort((a, b) => a.date - b.date || a.ki - b.ki), [anchor.k, anchor.date, today, cur]); // eslint-disable-line react-hooks/exhaustive-deps
  return { anchor, setAnchor, today, starts, cur, events };
}

function useTr() {
  const { lang } = useLang();
  const L = S[lang] || S.en;
  const t = (k, v = {}) => String(L[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  return { lang, t, L };
}

function useDate(lang) {
  const loc = lang === 'vi' ? 'vi-VN' : 'en-GB';
  const wd = new Intl.DateTimeFormat(loc, { weekday: 'short', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const p2 = (x) => String(x).padStart(2, '0');
  const short = (n) => { const d = utc(n); return p2(d.getUTCDate()) + '/' + p2(d.getUTCMonth() + 1); };
  const full = (n) => short(n) + '/' + utc(n).getUTCFullYear();
  return { long: (n) => wd.format(utc(n)) + ', ' + full(n), short, full, wd: (n) => wd.format(utc(n)), month: (n) => month.format(utc(n)) };
}

const label = (o, lang) => o[lang] ?? o.en;

function rel(t, n) {
  if (n === 0) return t('today');
  if (n === 1) return t('tomorrow');
  return n > 0 ? t('inDays', { n }) : t('ago', { n: -n });
}

/** Một mốc: tên, loại, Power từng độ khó, level, hệ số đồ đỏ, ghi chú. */
function EventBody({ e, lang, t }) {
  const ty = TYPES[e.t];
  return (
    <div className='rm-body'>
      <div className='rm-title'>
        <span className='rm-type' style={{ '--c': ty.color }}>{label(ty, lang)}</span>
        <b>{e.t === 'region' ? e.n : e.n}</b>
        {lang === 'vi' && e.vi && <span className='muted'> · {e.vi}</span>}
      </div>
      {(e.p || e.lv || e.x || e.req || e.note || (e.t === 'region' && e.season)) && (
        <div className='rm-meta'>
          {e.t === 'region' && e.season > 0 && <span className='rm-tag gold'>{t('season', { s: e.season })} · {e.k.sname}</span>}
          {e.t === 'region' && e.k.future && <span className='rm-tag'>{t('future')}</span>}
          {e.lv && <span className='rm-tag'>{t('lv', { l: e.lv })}</span>}
          {e.p && e.p.map((v, i) => (v === null || v === undefined ? null : (
            <span key={i} className={'rm-pow d' + i}>{label(DIFFS[i], lang)} <b>{v ? fmtP(v) : '—'}</b></span>
          )))}
          {e.x && <span className='rm-tag red'>{t('drop', { x: e.x.toFixed(1) })}</span>}
          {e.req && <span className='rm-note'>{label(e.req, lang)}</span>}
          {e.note && <span className='rm-note'>{label(e.note, lang)}</span>}
        </div>
      )}
    </div>
  );
}

/** Lịch lộ trình: chọn server, tóm tắt hôm nay, lọc, xem dạng dòng thời gian hoặc lịch tháng. */
export function Roadmap() {
  const { lang, t, L } = useTr();
  const F = useDate(lang);
  const { anchor, setAnchor, today, starts, cur, events } = useRoadmap();
  const [off, setOff] = useState(() => new Set());
  const [view, setView] = useState(() => { try { return new URLSearchParams(location.search).get('view') === 'cal' ? 'cal' : 'list'; } catch { return 'list'; } });
  const [copied, setCopied] = useState(false);
  const shown = (e) => !off.has(e.t);
  const dayIn = today - starts[cur] + 1;
  const curK = KINGDOMS[cur];
  const next = KINGDOMS[cur + 1];
  const upcoming = events.filter((e) => e.date >= today && shown(e)).slice(0, 5);
  const isDefault = anchor.k === DEFAULT.k && anchor.date === DEFAULT.date;

  const setWhere = (k, d) => setAnchor({ k, date: today - (Math.max(1, d) - 1) });
  const toggle = (ty) => setOff((s) => { const n = new Set(s); if (n.has(ty)) n.delete(ty); else n.add(ty); return n; });
  const share = () => {
    const u = new URL(location.href);
    u.searchParams.set('rk', KINGDOMS[anchor.k].id);
    u.searchParams.set('rd', toISO(anchor.date));
    navigator.clipboard?.writeText(u.toString()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  };

  return (
    <div className='rm-tool'>
      <div className='rm-start'>
        <label className='rm-field'>
          <span>{t('open')}</span>
          <input className='input' type='date' value={toISO(starts[0])} onChange={(e) => e.target.value && setAnchor({ k: 0, date: toNum(e.target.value) })} />
        </label>
        <p className='rm-example'>{t('example')}</p>
      </div>
      <p className='rm-or'>{t('or')}</p>
      <div className='rm-setup'>
        <label className='rm-field'>
          <span>{t('where')}</span>
          <select className='input' value={cur} onChange={(e) => setWhere(Number(e.target.value), dayIn)}>
            {KINGDOMS.map((k, i) => <option key={k.id} value={i}>{k.name}{k.season ? ' · S' + k.season : ''}</option>)}
          </select>
        </label>
        <label className='rm-field small'>
          <span>{t('dayOf')}</span>
          <input className='input' type='number' min='1' max='200' value={dayIn} onChange={(e) => setWhere(cur, Number(e.target.value) || 1)} />
        </label>
      </div>
      <div className='rm-actions'>
        {isDefault ? <span className='muted'>{t('defaultNote', { d: F.full(DEFAULT.date) })}</span>
          : <button type='button' className='rm-link' onClick={() => setAnchor(DEFAULT)}>{t('reset')}</button>}
        <button type='button' className='rm-link' onClick={share}>{copied ? t('copied') : t('share')}</button>
      </div>

      <section className='rm-now'>
        <div className='rm-now-head'>
          <div>
            <small>{t('today')} · {F.long(today)}</small>
            <div className='rm-now-name'>{curK.name}</div>
            <span className='rm-tag gold'>{curK.season ? t('season', { s: curK.season }) + ' · ' + curK.sname : t('preSeason')}</span>
          </div>
          <div className='rm-now-day'>
            <b>{t('day', { d: dayIn })}</b>
            <small>{t('serverDay', { d: today - starts[0] + 1 })}</small>
          </div>
        </div>
        {next && (
          <>
            <div className='rm-bar' role='progressbar' aria-valuemin={0} aria-valuemax={starts[cur + 1] - starts[cur]} aria-valuenow={dayIn}>
              <span style={{ width: Math.min(100, (100 * dayIn) / (starts[cur + 1] - starts[cur])) + '%' }} />
            </div>
            <p className='muted rm-small'>{t('nextKingdom', { k: next.name, date: F.short(starts[cur + 1]), n: starts[cur + 1] - today })}</p>
          </>
        )}
        <h4>{t('next')}</h4>
        {upcoming.length ? (
          <ul className='rm-up'>
            {upcoming.map((e) => (
              <li key={e.key} style={{ '--c': TYPES[e.t].color }}>
                <span className='rm-up-when'><b>{rel(t, e.date - today)}</b><small>{F.short(e.date)}</small></span>
                <span className='rm-up-name'>{e.n}<small>{label(TYPES[e.t], lang)}{e.ki !== cur ? ' · ' + e.k.name : ''}</small></span>
              </li>
            ))}
          </ul>
        ) : <p className='muted'>{t('nothing')}</p>}
      </section>

      <div className='rm-bar2'>
        <div className='rm-filters' role='group'>
          <button type='button' className={'chip' + (off.size ? '' : ' on')} onClick={() => setOff(new Set())}>{t('all')}</button>
          {Object.entries(TYPES).map(([k, ty]) => (
            <button key={k} type='button' aria-pressed={!off.has(k)} className={'chip rm-chip' + (off.has(k) ? '' : ' on')} style={{ '--c': ty.color }} onClick={() => toggle(k)}>
              <i />{label(ty, lang)}
            </button>
          ))}
        </div>
        <div className='gth-plan rm-view' role='tablist'>
          {['list', 'cal'].map((v) => (
            <button key={v} type='button' role='tab' aria-selected={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>{t(v)}</button>
          ))}
        </div>
      </div>

      {view === 'list'
        ? <Timeline {...{ events: events.filter(shown), starts, cur, today, lang, t, F }} />
        : <Month {...{ events: events.filter(shown), today, lang, t, L, F }} />}
    </div>
  );
}

function Timeline({ events, starts, cur, today, lang, t, F }) {
  return (
    <div className='rm-list'>
      {KINGDOMS.map((k, i) => {
        const list = events.filter((e) => e.ki === i);
        const len = starts[i + 1] ? starts[i + 1] - starts[i] : null;
        return (
          <details key={k.id} className={'rm-k' + (i === cur ? ' cur' : '') + (i < cur ? ' past' : '')} open={i === cur || i === cur + 1}>
            <summary>
              <span className='rm-k-name'>{k.name}<small>{k.season ? t('season', { s: k.season }) + ' · ' + k.sname : t('preSeason')}</small></span>
              <span className='rm-k-when'>{t('opens', { date: (i > cur ? '≈ ' : '') + F.full(starts[i]) })}{len ? ' · ' + t('lasts', { n: len }) : ''}</span>
            </summary>
            {(k.merge || k.unlock) && (
              <p className='rm-k-info'>
                {k.unlock && <span><b>{t('unlock')}:</b> {label(k.unlock, lang)}</span>}
                {k.merge && <span><b>{t('merge')}:</b> {k.merge}</span>}
              </p>
            )}
            <ol className='rm-rows'>
              {list.map((e) => {
                const dd = e.date - today;
                return (
                  <li key={e.key} className={'rm-row' + (dd < 0 ? ' past' : dd === 0 ? ' now' : '')} style={{ '--c': TYPES[e.t].color }}>
                    <div className='rm-when'>
                      <b>{F.short(e.date)}</b>
                      <small>{F.wd(e.date)}</small>
                      <span className='rm-dn'>{t('day', { d: e.d })}</span>
                    </div>
                    <EventBody e={e} lang={lang} t={t} />
                    <div className='rm-rel' title={e.approx ? t('approx') : undefined}>{e.approx ? '≈ ' : ''}{rel(t, dd)}</div>
                  </li>
                );
              })}
            </ol>
          </details>
        );
      })}
    </div>
  );
}

function Month({ events, today, lang, t, L, F }) {
  const [m, setM] = useState(() => { const d = utc(today); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; });
  const [sel, setSel] = useState(today);
  const first = Math.round(Date.UTC(m.y, m.m, 1) / DAY);
  const last = Math.round(Date.UTC(m.y, m.m + 1, 0) / DAY);
  const lead = (utc(first).getUTCDay() + 6) % 7;
  const cells = [];
  for (let n = first - lead; n <= last || cells.length % 7; n++) cells.push(n);
  const byDay = useMemo(() => {
    const map = {};
    for (const e of events) (map[e.date] ||= []).push(e);
    return map;
  }, [events]);
  const move = (k) => setM(({ y, m: mm }) => { const d = new Date(Date.UTC(y, mm + k, 1)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; });
  useEffect(() => { if (sel < first || sel > last) setSel(first <= today && today <= last ? today : first); }, [first]); // eslint-disable-line react-hooks/exhaustive-deps
  const picked = byDay[sel] || [];

  return (
    <div className='rm-month'>
      <div className='rm-month-head'>
        <button type='button' className='rm-nav' onClick={() => move(-1)} aria-label={t('prev')}>‹</button>
        <div className='rm-month-name'>{F.month(first)}</div>
        <button type='button' className='rm-nav' onClick={() => move(1)} aria-label={t('nextM')}>›</button>
        <button type='button' className='rm-link' onClick={() => { const d = utc(today); setM({ y: d.getUTCFullYear(), m: d.getUTCMonth() }); setSel(today); }}>{t('thisMonth')}</button>
      </div>
      <div className='rm-grid' role='grid'>
        {L.week.map((w) => <div key={w} className='rm-wd'>{w}</div>)}
        {cells.map((n) => {
          const list = byDay[n] || [];
          const out = n < first || n > last;
          return (
            <button key={n} type='button' role='gridcell' aria-selected={n === sel}
              className={'rm-cell' + (out ? ' out' : '') + (n === today ? ' today' : '') + (n === sel ? ' sel' : '') + (list.length ? ' has' : '')}
              onClick={() => setSel(n)}>
              <span className='rm-num'>{utc(n).getUTCDate()}</span>
              <span className='rm-labels'>
                {list.slice(0, 3).map((e) => <span key={e.key} className='rm-lab' style={{ '--c': TYPES[e.t].color }}>{e.n}</span>)}
                {list.length > 3 && <span className='rm-more'>+{list.length - 3}</span>}
              </span>
              <span className='rm-dots'>{list.slice(0, 4).map((e) => <i key={e.key} style={{ background: TYPES[e.t].color }} />)}</span>
            </button>
          );
        })}
      </div>
      <div className='rm-pick'>
        <h4>{F.long(sel)}{sel === today ? ' · ' + t('today') : ''}</h4>
        {picked.length ? (
          <ul className='rm-rows'>
            {picked.map((e) => (
              <li key={e.key} className='rm-row' style={{ '--c': TYPES[e.t].color }}>
                <div className='rm-when'><b>{e.k.name}</b><span className='rm-dn'>{t('day', { d: e.d })}</span></div>
                <EventBody e={e} lang={lang} t={t} />
                <div className='rm-rel'>{e.approx ? '≈ ' : ''}{rel(t, e.date - today)}</div>
              </li>
            ))}
          </ul>
        ) : <p className='muted'>{t('empty')}</p>}
      </div>
    </div>
  );
}

const TT = {
  vi: {
    tier: 'Bậc', classes: 'Class', lv: 'Level nhân vật', where: 'Vùng', req: 'Điều kiện',
    season: 'Mùa', name: 'Tên mùa', kingdom: 'Vùng', startLv: 'Bắt đầu ở', game: 'Theo game', real: 'Người chơi báo', days: 'ngày',
    unknown: 'Chưa rõ', none: '—',
  },
  en: {
    tier: 'Tier', classes: 'Classes', lv: 'Character level', where: 'Kingdom', req: 'Requirements',
    season: 'Season', name: 'Season name', kingdom: 'Kingdom', startLv: 'Starts at', game: 'Game list', real: 'Players report', days: 'days',
    unknown: 'Not known yet', none: '—',
  },
};
const CLASSES = {
  2: 'Knight, Duelist, Sorcerer, Sage', 3: 'Paladin, Berserker, Archmage, Arcanist', 4: 'Guardian, Conqueror, Destroyer, Dominator',
  5: 'Templar, Ravager, Magister, Prophet', 6: 'Justicar, Marauder, Arcanarch, Hierarch', 7: 'Vindicator, Doomreaver, Thaumaturge, Demiurge',
  8: 'Caelifer, Infernifer, Entropist, Omnifex',
};

/** Bảng tra cứu: điều kiện thăng chức, hoặc các mùa và độ dài vùng. */
export function RoadmapTable({ kind }) {
  const { lang } = useLang();
  const T = TT[lang] || TT.en;
  if (kind === 'ascension') {
    const jobs = KINGDOMS.flatMap((k) => k.events.filter((e) => e.t === 'job').map((e) => ({ ...e, k })));
    return (
      <div className='table-wrap'>
        <table>
          <thead><tr><th>{T.tier}</th><th>{T.classes}</th><th>{T.lv}</th><th>{T.where}</th><th>{T.req}</th></tr></thead>
          <tbody>
            {jobs.map((e) => (
              <tr key={e.tier}><td><b>{e.n}</b></td><td>{CLASSES[e.tier]}</td><td>{e.lv ? 'Lv.' + e.lv : T.unknown}</td><td>{e.k.name}</td><td>{label(e.req, lang)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <div className='table-wrap'>
      <table>
        <thead><tr><th>{T.season}</th><th>{T.name}</th><th>{T.kingdom}</th><th>{T.startLv}</th><th>{T.game}</th><th>{T.real}</th></tr></thead>
        <tbody>
          {KINGDOMS.map((k) => (
            <tr key={k.id}>
              <td>{k.season ? 'S' + k.season : T.none}</td><td>{k.sname || T.none}</td><td><b>{k.name}</b></td>
              <td>{k.seasonLv ? 'Lv.' + k.seasonLv : T.none}</td><td>{k.len.game} {T.days}</td><td>{k.len.real} {T.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
