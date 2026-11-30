// Lộ trình / lịch mở khoá nội dung theo server của người xem (dữ liệu: src/lib/roadmap.js).
// Người xem nhập ngày server bắt đầu (ngày 1 của Verdantglade), mọi mốc được quy ra ngày thật,
// kèm số ngày nữa thì mở và số ngày nữa thì kết thúc.
// Lựa chọn được nhớ trong trình duyệt và chia sẻ được qua link (?start=YYYY-MM-DD).
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DIFFS, KINGDOMS, LAST_KINGDOM_DAYS, SEA_LAUNCH, TYPES } from '../../lib/roadmap.js';
import { useLang } from '../../i18n/index.jsx';

const S = {
  vi: {
    open: 'Ngày server bắt đầu',
    example: 'dd/mm/yyyy · ví dụ: Setting Off bắt đầu {d}, ngày ra mắt bản SEA', pickDate: 'Chọn ngày trên lịch',
    reset: 'Về ngày ra mắt SEA', share: 'Chép link lịch này', copied: 'Đã chép link!', copyFail: 'Chép link này:',
    ongoing: 'Đang mở', left: 'Còn {n} ngày', endsOn: 'hết {date}',
    miniTitle: 'Lịch server', miniStart: 'Server bắt đầu {d}', miniFull: 'Xem lịch đầy đủ', miniChange: 'Đổi ngày server',
    today: 'Hôm nay', season: 'Season {s}', preSeason: 'Trước Season 1', day: 'Ngày {d}',
    serverDay: 'Ngày server {d}', next: 'Sắp mở', nextKingdom: '{k} mở khoảng {date} (còn ~{n} ngày)',
    notOpen: 'Server chưa mở', notOpenIn: 'Server mở sau {n} ngày ({date})',
    nothing: 'Không có mốc nào sắp mở với bộ lọc này.',
    list: 'Dòng thời gian', cal: 'Lịch tháng', all: 'Tất cả', approx: 'Ngày dự kiến: độ dài vùng trên server có thể khác.',
    opens: 'Mở {date}', lasts: 'kéo dài {n} ngày', merge: 'Gộp server', unlock: 'Vật phẩm mở vùng', drop: 'Đồ đỏ x{x}',
    lv: 'Lv.{l}', noPower: 'Không cần Power', prev: 'Tháng trước', nextM: 'Tháng sau', thisMonth: 'Tháng này',
    empty: 'Không có mốc nào trong ngày này.', future: 'Chưa có ở bản global',
    // trạng thái
    openToday: 'Mở hôm nay', openTomorrow: 'Mở ngày mai', openIn: 'Mở sau {n} ngày', openSince: 'Đang mở',
    endIn: 'kết thúc sau {n} ngày ({date})', endToday: 'kết thúc hôm nay', ended: 'Đã kết thúc {date}',
    forever: 'mở vĩnh viễn', opened: 'Đã mở {date}',
    why: {
      region: 'Vùng kết thúc khi {x} mở.',
      map: 'Bản đồ mùa kết thúc khi hết mùa ({x} mở).',
      dungeon: 'Hết là phó bản mới nhất khi {x} mở (vẫn vào được).',
      gacha: 'Hết là bể cổ vật mới nhất khi {x} mở.',
      last: 'vùng sau',
    },
    week: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  },
  en: {
    open: 'Server start date',
    example: 'dd/mm/yyyy · e.g. Setting Off started on {d}, the SEA launch date', pickDate: 'Pick a date on the calendar',
    reset: 'Back to SEA launch date', share: 'Copy link to this calendar', copied: 'Link copied!', copyFail: 'Copy this link:',
    ongoing: 'Open now', left: '{n} days left', endsOn: 'ends {date}',
    miniTitle: 'Server calendar', miniStart: 'Server started {d}', miniFull: 'Open the full calendar', miniChange: 'Change server date',
    today: 'Today', season: 'Season {s}', preSeason: 'Before Season 1', day: 'Day {d}',
    serverDay: 'Server day {d}', next: 'Opening soon', nextKingdom: '{k} opens around {date} (~{n} days)',
    notOpen: 'Server not open yet', notOpenIn: 'Server opens in {n} days ({date})',
    nothing: 'Nothing opening soon with these filters.',
    list: 'Timeline', cal: 'Month', all: 'All', approx: 'Estimated date: kingdom lengths can differ on your server.',
    opens: 'Opens {date}', lasts: 'lasts {n} days', merge: 'Server merge', unlock: 'Kingdom unlock items', drop: 'Red drops x{x}',
    lv: 'Lv.{l}', noPower: 'No Power needed', prev: 'Previous month', nextM: 'Next month', thisMonth: 'This month',
    empty: 'Nothing on this day.', future: 'Not on global yet',
    openToday: 'Opens today', openTomorrow: 'Opens tomorrow', openIn: 'Opens in {n} days', openSince: 'Open now',
    endIn: 'ends in {n} days ({date})', endToday: 'ends today', ended: 'Ended {date}',
    forever: 'permanent', opened: 'Opened {date}',
    why: {
      region: 'The kingdom ends when {x} opens.',
      map: 'The season map ends with the season ({x} opens).',
      dungeon: 'Stops being the newest dungeon when {x} opens (still playable).',
      gacha: 'Stops being the newest relic pool when {x} opens.',
      last: 'the next kingdom',
    },
    week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
};

const DAY = 864e5;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const toNum = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
const toISO = (n) => new Date(n * DAY).toISOString().slice(0, 10);
const todayNum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
const utc = (n) => new Date(n * DAY);
const fmtP = (n) => (n >= 1e9 ? +(n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? +(n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'K' : String(n));
const KEY = 'sxs.roadmap';
const DEFAULT_START = toNum(SEA_LAUNCH);
const PAGE = '/guides/sword-x-staff-roadmap';
const label = (o, lang) => o[lang] ?? o.en;
const base = (n) => n.replace(/: Abyss$/, '');

/** Ngày server bắt đầu: link chia sẻ > lựa chọn đã lưu > ngày ra mắt SEA. Đọc được cả dạng cũ (vùng + ngày vùng mở). */
function loadStart() {
  const fromAnchor = (k, date) => date - (KINGDOMS[k].day - 1);
  try {
    const q = new URLSearchParams(location.search);
    if (ISO.test(q.get('start') || '')) return toNum(q.get('start'));
    const k = KINGDOMS.findIndex((x) => x.id === q.get('rk'));
    if (k >= 0 && ISO.test(q.get('rd') || '')) return fromAnchor(k, toNum(q.get('rd')));
  } catch {}
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (Number.isFinite(v?.start)) return v.start;
    if (v && KINGDOMS[v.k] && Number.isFinite(v.date)) return fromAnchor(v.k, v.date);
  } catch {}
  return DEFAULT_START;
}

/** Ngày bắt đầu, ngày mở từng vùng và mọi mốc đã quy ra ngày (kèm ngày kết thúc nếu có). */
function useRoadmap() {
  const [start, setStartState] = useState(loadStart);
  const setStart = (n) => {
    setStartState(n);
    try { localStorage.setItem(KEY, JSON.stringify({ start: n })); } catch {}
    // bỏ ?start / ?rk / ?rd khỏi địa chỉ để lựa chọn mới không bị link cũ ghi đè khi tải lại
    try {
      const u = new URL(location.href);
      ['start', 'rk', 'rd'].forEach((p) => u.searchParams.delete(p));
      history.replaceState(history.state, '', u);
    } catch {}
  };
  const today = todayNum();
  const starts = KINGDOMS.map((k) => start + k.day - 1);
  const ends = starts.map((s, i) => starts[i + 1] ?? s + LAST_KINGDOM_DAYS);
  let cur = -1; // -1: server chưa mở
  starts.forEach((s, i) => { if (s <= today) cur = i; });

  const events = useMemo(() => KINGDOMS.flatMap((k, ki) => {
    const list = [{ t: 'region', d: 1, n: k.name, season: k.season }, ...k.events];
    const next = KINGDOMS[ki + 1];
    return list.map((e, j) => {
      const date = starts[ki] + e.d - 1;
      let until = null;
      let after = null; // nội dung thay thế khi kết thúc
      if (e.t === 'region' || e.t === 'map') {
        until = ends[ki];
        after = next?.name ?? null;
      } else if (e.t === 'dungeon' || e.t === 'gacha') {
        const nx = list.find((x) => x.t === e.t && x.d > e.d && base(x.n) !== base(e.n));
        until = nx ? starts[ki] + nx.d - 1 : ends[ki];
        after = nx ? nx.n : next?.name ?? null;
      }
      // Ngày của vùng chưa mở chỉ là dự kiến: độ dài vùng trên từng server khác nhau.
      return { ...e, key: k.id + '-' + j, ki, k, date, until, after, approx: ki > Math.max(cur, 0) };
    });
  }).sort((a, b) => a.date - b.date || a.ki - b.ki), [start, today, cur]); // eslint-disable-line react-hooks/exhaustive-deps
  return { start, setStart, today, starts, ends, cur, events };
}

function useTr() {
  const { lang } = useLang();
  const L = S[lang] || S.en;
  const t = (k, v = {}) => String(L[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  return { lang, t, L };
}

function useDate(lang) {
  return useMemo(() => {
    const loc = lang === 'vi' ? 'vi-VN' : 'en-GB';
    const wd = new Intl.DateTimeFormat(loc, { weekday: 'short', timeZone: 'UTC' });
    const month = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const p2 = (x) => String(x).padStart(2, '0');
    const short = (n) => { const d = utc(n); return p2(d.getUTCDate()) + '/' + p2(d.getUTCMonth() + 1); };
    const full = (n) => short(n) + '/' + utc(n).getUTCFullYear();
    return { long: (n) => wd.format(utc(n)) + ', ' + full(n), short, full, wd: (n) => wd.format(utc(n)), month: (n) => month.format(utc(n)) };
  }, [lang]);
}

/** Trạng thái một mốc so với hôm nay: [dòng mở, dòng kết thúc, lớp CSS, chú thích]. */
function status(e, today, t, L, F) {
  const ap = e.approx ? '≈ ' : '';
  const dOpen = e.date - today;
  const why = e.until != null && L.why[e.t] ? L.why[e.t].replace('{x}', e.after ?? L.why.last) : undefined;
  if (e.until != null && e.until <= today) return [t('ended', { date: F.short(e.until) }), null, 'past', why];
  const open = dOpen > 1 ? t('openIn', { n: dOpen }) : dOpen === 1 ? t('openTomorrow') : dOpen === 0 ? t('openToday') : null;
  if (e.until == null) {
    return dOpen >= 0 ? [ap + open, t('forever'), 'soon', undefined] : [t('opened', { date: F.short(e.date) }), null, 'past', undefined];
  }
  const dEnd = e.until - today;
  const end = (dEnd === 0 ? t('endToday') : t('endIn', { n: dEnd, date: F.short(e.until) }));
  return dOpen >= 0 ? [ap + open, ap + end, 'soon', why] : [t('openSince'), ap + end, 'now', why];
}

function When({ e, today, t, L, F }) {
  const [a, b, , why] = status(e, today, t, L, F);
  return (
    <div className='rm-rel' title={[e.approx ? t('approx') : '', why || ''].filter(Boolean).join(' ') || undefined}>
      <b>{a}</b>{b && <small>{b}</small>}
    </div>
  );
}

/** Một mốc: tên, loại, Power từng độ khó, level, hệ số đồ đỏ, ghi chú. */
function EventBody({ e, lang, t }) {
  const ty = TYPES[e.t];
  const hasMeta = e.p || e.lv || e.x || e.req || e.note || (e.t === 'region' && (e.season > 0 || e.k.future));
  return (
    <div className='rm-body'>
      <div className='rm-title'>
        <span className='rm-type' style={{ '--c': ty.color }}>{label(ty, lang)}</span>
        <b>{e.n}</b>
        {lang === 'vi' && e.vi && <span className='muted'> · {e.vi}</span>}
      </div>
      {hasMeta && (
        <div className='rm-meta'>
          {e.t === 'region' && e.season > 0 && <span className='rm-tag gold'>{t('season', { s: e.season })} · {e.k.sname}</span>}
          {e.t === 'region' && e.k.future && <span className='rm-tag'>{t('future')}</span>}
          {e.lv && <span className='rm-tag'>{t('lv', { l: e.lv })}</span>}
          {e.p && e.p.map((v, i) => (v == null ? null : (
            <span key={i} className={'rm-pow d' + i} title={v ? undefined : t('noPower')}>{label(DIFFS[i], lang)} <b>{v ? fmtP(v) : '—'}</b></span>
          )))}
          {e.x && <span className='rm-tag red'>{t('drop', { x: e.x.toFixed(1) })}</span>}
          {e.req && <span className='rm-note'>{label(e.req, lang)}</span>}
          {e.note && <span className='rm-note'>{label(e.note, lang)}</span>}
        </div>
      )}
    </div>
  );
}

/** Lịch lộ trình: nhập ngày server bắt đầu, tóm tắt hôm nay, lọc, xem dạng dòng thời gian hoặc lịch tháng. */
export function Roadmap() {
  const { lang, t, L } = useTr();
  const F = useDate(lang);
  const { start, setStart, today, starts, ends, cur, events } = useRoadmap();
  const [off, setOff] = useState(() => new Set());
  const [view, setView] = useState(() => { try { return new URLSearchParams(location.search).get('view') === 'cal' ? 'cal' : 'list'; } catch { return 'list'; } });
  const [copied, setCopied] = useState(false);
  const shown = (e) => !off.has(e.t);
  const toggle = (ty) => setOff((s) => { const n = new Set(s); if (n.has(ty)) n.delete(ty); else n.add(ty); return n; });
  const share = () => {
    const u = new URL(location.href);
    ['rk', 'rd', 'view'].forEach((p) => u.searchParams.delete(p));
    u.searchParams.set('start', toISO(start));
    const link = u.toString();
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1800); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(link).then(done, () => window.prompt(t('copyFail'), link));
    else window.prompt(t('copyFail'), link);
  };
  const filtered = events.filter(shown);

  return (
    <div className='rm-tool'>
      <div className='rm-start'>
        <label className='rm-field' htmlFor='rm-start-date'><span>{t('open')}</span></label>
        <div className='rm-start-row'>
          <DateInput id='rm-start-date' value={start} onChange={setStart} t={t} F={F} />
          <span className='rm-example'>({t('example', { d: F.full(DEFAULT_START) })})</span>
        </div>
        <div className='rm-actions'>
          {start !== DEFAULT_START && <button type='button' className='rm-link' onClick={() => setStart(DEFAULT_START)}>{t('reset')}</button>}
          <button type='button' className='rm-link' onClick={share}>{copied ? t('copied') : t('share')}</button>
        </div>
      </div>

      <div className='rm-bar2'>
        <div className='rm-filters' role='group'>
          <button type='button' className={'chip' + (off.size ? '' : ' on')} onClick={() => setOff(new Set())}>{t('all')}</button>
          {Object.entries(TYPES).map(([k, ty]) => (
            <button key={k} type='button' aria-pressed={!off.has(k)} className={'chip rm-chip' + (off.has(k) ? '' : ' on')} style={{ '--c': ty.color }} onClick={() => toggle(k)}>
              <i />{label(ty, lang)}
            </button>
          ))}
        </div>
        <div className='gth-plan rm-view' role='group'>
          {['list', 'cal'].map((v) => (
            <button key={v} type='button' aria-pressed={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>{t(v)}</button>
          ))}
        </div>
      </div>

      {view === 'list'
        ? <Timeline {...{ events: filtered, starts, ends, cur, today, lang, t, L, F }} />
        : <Month {...{ events: filtered, today, lang, t, L, F }} />}
    </div>
  );
}

/** dd/mm/yyyy → số ngày, hoặc null nếu không phải ngày hợp lệ. */
function parseDMY(s) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (!m) return null;
  const [d, mo, y] = [+m[1], +m[2], +m[3]];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (y < 2000 || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return Math.round(dt.getTime() / DAY);
}

/** Ô nhập ngày luôn theo dạng dd/mm/yyyy (ô date của trình duyệt đổi định dạng theo máy), kèm nút mở lịch chọn ngày. */
function DateInput({ id, value, onChange, t, F }) {
  const [text, setText] = useState(() => F.full(value));
  const [bad, setBad] = useState(false);
  useEffect(() => { setText(F.full(value)); setBad(false); }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  const type = (raw) => {
    // chỉ giữ số, tự chèn dấu / sau ngày và tháng
    const dg = raw.replace(/\D/g, '').slice(0, 8);
    const s = dg.length > 4 ? dg.slice(0, 2) + '/' + dg.slice(2, 4) + '/' + dg.slice(4) : dg.length > 2 ? dg.slice(0, 2) + '/' + dg.slice(2) : dg;
    setText(s);
    const n = parseDMY(s);
    setBad(s.length === 10 && n == null);
    if (n != null && n !== value) onChange(n);
  };
  const pick = (e) => {
    const p = e.currentTarget.parentElement.querySelector('input[type=date]');
    try { p.showPicker(); } catch { p.focus(); p.click(); }
  };
  return (
    <span className={'rm-date' + (bad ? ' bad' : '')}>
      <input id={id} className='input' type='text' inputMode='numeric' autoComplete='off' placeholder='dd/mm/yyyy' maxLength={10}
        value={text} aria-invalid={bad} onChange={(e) => type(e.target.value)} onBlur={() => { if (parseDMY(text) == null) { setText(F.full(value)); setBad(false); } }} />
      <button type='button' className='rm-date-btn' onClick={pick} aria-label={t('pickDate')} title={t('pickDate')}>
        <svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' strokeWidth='1.8' aria-hidden='true'><rect x='3' y='5' width='18' height='16' rx='2' /><path d='M3 10h18M8 3v4M16 3v4' /></svg>
      </button>
      <input type='date' tabIndex={-1} aria-hidden='true' className='rm-date-native' value={toISO(value)} onChange={(e) => ISO.test(e.target.value) && onChange(toNum(e.target.value))} />
    </span>
  );
}

/** Bản rút gọn cho trang chủ: thẻ "Hôm nay" theo ngày server đã lưu + 4 mốc sắp mở, link sang trang lịch đầy đủ. */
export function RoadmapMini() {
  const { lang, t, L } = useTr();
  const F = useDate(lang);
  const { start, today, starts, ends, cur, events } = useRoadmap();
  const upcoming = events.filter((e) => e.date >= today).slice(0, 4);
  // Đang diễn ra (trừ chính vùng hiện tại): phó bản / bản đồ mùa / gacha mới nhất, sắp hết trước lên đầu.
  const ongoing = events.filter((e) => e.t !== 'region' && e.date < today && e.until > today).sort((a, b) => a.until - b.until).slice(0, 3);
  return (
    <div className='rm-mini'>
      <div className='rm-mini-head'>
        <span className='muted'>{t('miniStart', { d: F.full(start) })} · <Link to={PAGE}>{t('miniChange')}</Link></span>
        <Link className='rm-mini-go' to={PAGE}>{t('miniFull')} →</Link>
      </div>
      <Now {...{ cur, today, start, starts, ends, upcoming, ongoing, lang, t, L, F }} />
    </div>
  );
}

/** Thẻ "Hôm nay": vùng và mùa đang ở, tiến độ vùng, các mốc sắp mở. */
function Now({ cur, today, start, starts, ends, upcoming, ongoing, lang, t, L, F }) {
  const k = KINGDOMS[cur];
  const dayIn = cur >= 0 ? today - starts[cur] + 1 : 0;
  const len = cur >= 0 ? ends[cur] - starts[cur] : 0;
  const next = KINGDOMS[cur + 1];
  const item = (e, when) => {
    const [a, b, , why] = status(e, today, t, L, F);
    return (
      <li key={e.key} style={{ '--c': TYPES[e.t].color }} title={why}>
        <span className='rm-up-when'>
          {when ? <><b>{a}</b><small>{F.short(e.date)}</small></> : <><b>{t('left', { n: e.until - today })}</b><small>{t('endsOn', { date: F.short(e.until) })}</small></>}
        </span>
        <span className='rm-up-name'>{e.n}<small>{label(TYPES[e.t], lang)}{e.ki !== cur ? ' · ' + e.k.name : ''}</small>{when && b && <small className='rm-up-end'>{b}</small>}</span>
      </li>
    );
  };
  return (
    <section className='rm-now'>
      <div className='rm-now-main'>
      <div className='rm-now-head'>
        <div>
          <small>{t('today')} · {F.long(today)}</small>
          <div className='rm-now-name'>{k ? k.name : t('notOpen')}</div>
          {k ? <span className='rm-tag gold'>{k.season ? t('season', { s: k.season }) + ' · ' + k.sname : t('preSeason')}</span>
            : <span className='rm-tag gold'>{t('notOpenIn', { n: start - today, date: F.full(start) })}</span>}
        </div>
        {k && (
          <div className='rm-now-day'>
            <b>{t('day', { d: dayIn })}</b>
            <small>{t('serverDay', { d: today - start + 1 })}</small>
          </div>
        )}
      </div>
      {k && next && (
        <>
          <div className='rm-bar' role='progressbar' aria-valuemin={0} aria-valuemax={len} aria-valuenow={dayIn}>
            <span style={{ width: Math.min(100, (100 * dayIn) / len) + '%' }} />
          </div>
          <p className='muted rm-small'>{t('nextKingdom', { k: next.name, date: F.short(starts[cur + 1]), n: starts[cur + 1] - today })}</p>
        </>
      )}
      {ongoing.length > 0 && (
        <>
          <h4>{t('ongoing')}</h4>
          <ul className='rm-up'>{ongoing.map((e) => item(e, false))}</ul>
        </>
      )}
      </div>
      <div className='rm-now-next'>
        <h4>{t('next')}</h4>
        {upcoming.length ? <ul className='rm-up'>{upcoming.map((e) => item(e, true))}</ul> : <p className='muted'>{t('nothing')}</p>}
      </div>
    </section>
  );
}

function Timeline({ events, starts, ends, cur, today, lang, t, L, F }) {
  return (
    <div className='rm-list'>
      {KINGDOMS.map((k, i) => {
        const list = events.filter((e) => e.ki === i);
        const est = i > Math.max(cur, 0);
        return (
          <details key={k.id} className={'rm-k' + (i === cur ? ' cur' : '') + (i < cur ? ' past' : '')} open={i === cur || i === cur + 1}>
            <summary>
              <span className='rm-k-name'>{k.name}<small>{k.season ? t('season', { s: k.season }) + ' · ' + k.sname : t('preSeason')}</small></span>
              <span className='rm-k-when'>{t('opens', { date: (est ? '≈ ' : '') + F.full(starts[i]) })} · {(est || !starts[i + 1] ? '~' : '')}{t('lasts', { n: ends[i] - starts[i] })}</span>
            </summary>
            {(k.merge || k.unlock) && (
              <p className='rm-k-info'>
                {k.unlock && <span><b>{t('unlock')}:</b> {label(k.unlock, lang)}</span>}
                {k.merge && <span><b>{t('merge')}:</b> {k.merge}</span>}
              </p>
            )}
            <ol className='rm-rows'>
              {list.map((e) => {
                const cls = status(e, today, t, L, F)[2];
                return (
                  <li key={e.key} className={'rm-row ' + cls} style={{ '--c': TYPES[e.t].color }}>
                    <div className='rm-when'>
                      <b>{F.short(e.date)}</b>
                      <small>{F.wd(e.date)}</small>
                      <span className='rm-dn'>{t('day', { d: e.d })}</span>
                    </div>
                    <EventBody e={e} lang={lang} t={t} />
                    <When e={e} today={today} t={t} L={L} F={F} />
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
  const ym = (n) => { const d = utc(n); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; };
  const [m, setM] = useState(() => ym(today));
  const [sel, setSel] = useState(today);
  const first = Math.round(Date.UTC(m.y, m.m, 1) / DAY);
  const last = Math.round(Date.UTC(m.y, m.m + 1, 0) / DAY);
  const lead = (utc(first).getUTCDay() + 6) % 7; // tuần bắt đầu từ thứ Hai
  const cells = [];
  for (let n = first - lead; n <= last || cells.length % 7; n++) cells.push(n);
  const byDay = useMemo(() => {
    const map = {};
    for (const e of events) (map[e.date] ||= []).push(e);
    return map;
  }, [events]);
  const move = (k) => setM(({ y, m: mm }) => ym(Math.round(Date.UTC(y, mm + k, 1) / DAY)));
  // Sang tháng khác: chọn sẵn hôm nay nếu nằm trong tháng, không thì ngày 1.
  useEffect(() => { if (sel < first || sel > last) setSel(first <= today && today <= last ? today : first); }, [first]); // eslint-disable-line react-hooks/exhaustive-deps
  const picked = byDay[sel] || [];

  return (
    <div className='rm-month'>
      <div className='rm-month-head'>
        <button type='button' className='rm-nav' onClick={() => move(-1)} aria-label={t('prev')}>‹</button>
        <div className='rm-month-name'>{F.month(first)}</div>
        <button type='button' className='rm-nav' onClick={() => move(1)} aria-label={t('nextM')}>›</button>
        <button type='button' className='rm-link' onClick={() => { setM(ym(today)); setSel(today); }}>{t('thisMonth')}</button>
      </div>
      <div className='rm-grid'>
        {L.week.map((w) => <div key={w} className='rm-wd'>{w}</div>)}
        {cells.map((n) => {
          const list = byDay[n] || [];
          const out = n < first || n > last;
          return (
            <button key={n} type='button' aria-pressed={n === sel} aria-label={F.long(n) + (list.length ? ': ' + list.map((e) => e.n).join(', ') : '')}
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
              <li key={e.key} className={'rm-row ' + status(e, today, t, L, F)[2]} style={{ '--c': TYPES[e.t].color }}>
                <div className='rm-when'><b>{e.k.name}</b><span className='rm-dn'>{t('day', { d: e.d })}</span></div>
                <EventBody e={e} lang={lang} t={t} />
                <When e={e} today={today} t={t} L={L} F={F} />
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

/** Bảng tra cứu: điều kiện thăng chức (kind="ascension"), hoặc các mùa và độ dài vùng. */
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
