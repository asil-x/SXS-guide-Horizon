// Máy tính Primostar: nhập đúng các số trong tab Progression của game (Season Level từng hệ), ra số Primostar cuối mùa,
// mốc Astral Pact và cần nâng thêm bao nhiêu để đạt mục tiêu. Phép tính: src/lib/primostar-calc.js; số liệu: src/lib/primostar-data.js.
import { useEffect, useRef, useState } from 'react';
import { asset, onImgError } from '../../lib/img.js';
import { useT } from '../../i18n/index.jsx';
import { useSeason } from '../../lib/season.js';
import { SYSTEMS, autoPlan, capOf, costTotals, expStep, pointsToGoal, seasonMaxOne, seasonOf, seasonResult, sclFor } from '../../lib/primostar-calc.js';

const fmt = (n) => Math.round(n).toLocaleString('en-US');
const compact = (n) => {
  const a = Math.abs(n);
  for (const [v, s] of [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if (a >= v) return Number((n / v).toFixed(n / v >= 100 ? 0 : 2)) + s;
  return fmt(n);
};
const RES_ICON = {
  ore: 'tooltips/item_41300.png', fine: 'tooltips/item_41301.png', rolla: 'tooltips/Money_1.png', ess: 'tooltips/item_42200.png',
  sand: 'tooltips/item_41400.png', sandRare: 'tooltips/item_41401.png', sandEpic: 'tooltips/item_41402.png',
};
// Số món dùng cho chi phí và giới hạn: trang bị luôn 5; kỹ năng mặc định 8 ô, Fantomon 4; cổ vật là số cổ vật bạn có
// (game cộng mọi cổ vật, không chỉ 4 món trưng bày mỗi hệ), mặc định 20.
const COUNT_DEF = { skill: 8, fant: 4, relic: 20 };
const COUNT_LIM = { skill: 8, fant: 4, relic: 300 };
// Biểu tượng gốc của màn hình tiến độ mùa và ảnh nền theo mùa (mùa chưa có ảnh dùng nền trời sao).
const PROG = { char: 'primostar/prog-char.webp', gear: 'primostar/prog-gear.webp', skill: 'primostar/prog-skill.webp', fant: 'primostar/prog-fant.webp', relic: 'primostar/prog-relic.webp' };
const SEASON_BG = { 2: 'primostar/bg-s2.png' };
// Season 1 không có ảnh nền gốc công khai: dựng lại bằng CSS theo màu màn hình trong game (lớp ps-theme-s1).
const SEASON_THEME = { 1: 's1' };
// Ngưỡng điểm của hạng tiến độ (Progression Rating) C, B, A, S, SS, SSS theo mùa (Purrwikimania; đối chiếu game: S1 hạng D 2813/3900).
const GRADES = {
  1: [3900, 6200, 8500, 10800, 11900, 13100], 2: [4800, 7600, 10400, 13100, 14500, 15900], 3: [9300, 14700, 20000, 25400, 28000, 30700],
  4: [9500, 14900, 20300, 25800, 28500, 31200], 5: [10000, 15700, 21400, 27100, 30000, 32800], 6: [10600, 16600, 22700, 28800, 31800, 34900],
};
const GRADE_NAMES = ['C', 'B', 'A', 'S', 'SS', 'SSS'];
const RELIC_SLOTS = 5; // 5 ô hệ cổ vật (Lửa, Nước, Gió, Ánh sáng, Bóng tối), nâng level theo ô
const num = (v) => (v === '' || v == null ? 0 : Number(v) || 0);

function Cost({ cost, sysKey }) {
  const t = useT();
  const keys = Object.keys(cost);
  if (!keys.length) return <span className='muted'>—</span>;
  return (
    <span className='ps-cost'>
      {keys.map((k) => {
        // exp của một hệ (sysKey), hoặc charExp / fantExp khi cộng nhiều hệ lại
        const sk = k === 'charExp' ? 'char' : k === 'fantExp' ? 'fant' : sysKey;
        const isExp = k === 'exp' || k === 'charExp' || k === 'fantExp';
        return (
          <span key={k} className='ps-res' title={t('ps.res.' + (isExp ? sk + 'Exp' : k))}>
            {RES_ICON[k] && <img src={asset(RES_ICON[k])} alt='' onError={onImgError} />}
            {compact(cost[k])}{isExp && (sk === 'char' ? ' EXP' : ' EXP Fantomon')}
            {isExp && sk === 'fant' && <small> ≈ {compact(cost[k] / 2000)} Deluxe Treats</small>}
          </span>
        );
      })}
    </span>
  );
}

function Field({ label, hint, value, onChange, suffix, warn, placeholder, max }) {
  return (
    <label className='ps-field'>
      <span className='ps-label'>{label}</span>
      <span className='ps-input'>
        <input className='input' type='number' inputMode='numeric' min='0' max={max} placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value === '' ? '' : Math.max(0, Math.min(max ?? Infinity, Number(e.target.value))))} />
        {suffix && <span className='ps-suffix'>{suffix}</span>}
      </span>
      {hint && <small className='muted'>{hint}</small>}
      {warn && <small className='ps-warn'>{warn}</small>}
    </label>
  );
}

/** Máy tính Primostar. */
export function PrimostarCalc() {
  const t = useT();
  const [D, setD] = useState(null);
  const [season, setSeason] = useSeason();
  const [prev, setPrev] = useState('');
  const [target, setTarget] = useState('');
  const [lv, setLv] = useState({});
  const [cnt, setCnt] = useState({});
  const [xpPct, setXpPct] = useState('');
  const [plan, setPlan] = useState({}); // số level dự định nâng thêm của từng hệ; khoá chưa có = theo máy tự chia
  const [pactOpen, setPactOpen] = useState(false);
  const pactNextRef = useRef(null);

  useEffect(() => { import('../../lib/primostar-data.js').then(setD); }, []);
  // Mở danh sách mốc Astral Pact: cuộn khung danh sách tới mốc kế tiếp.
  useEffect(() => {
    const el = pactNextRef.current;
    if (pactOpen && el) el.parentElement.scrollTop = el.offsetTop - el.parentElement.offsetTop - 40;
  }, [pactOpen]);
  if (!D) return <div className='loading'>{t('loading')}</div>;

  const S = seasonOf(D, season);
  const totals = Object.fromEntries(SYSTEMS.map((x) => [x.key, num(lv[x.key])]));
  const count = (k) => (k === 'gear' || k === 'char' ? (k === 'gear' ? 5 : 1) : Math.max(1, num(cnt[k]) || COUNT_DEF[k]));
  const prevStars = num(prev);
  const res = seasonResult(D, season, totals, xpPct, prevStars);
  const toNext = Math.max(1, Math.ceil((Math.floor(res.points / S.rate + 1e-9) + 1) * S.rate - 1e-9) - res.points);

  const reachedIdx = D.PACT.findIndex((p) => p[0] > res.total);
  const reached = reachedIdx < 0 ? D.PACT.length : reachedIdx;
  const next = D.PACT[reached];
  const effName = (e) => (t('ps.eff.' + e) === 'ps.eff.' + e ? e : t('ps.eff.' + e));
  // Tổng chỉ số đã nhận từ các mốc Astral Pact đã mở, theo từng loại.
  const pactGot = Object.entries(D.PACT.slice(0, reached).reduce((a, p) => ({ ...a, [p[1]]: (a[p[1]] || 0) + p[2] }), {}));

  const goal = num(target);
  const needPts = goal > res.total ? pointsToGoal(D, season, res.points, goal, prevStars) : 0;
  const scl = totals.char;

  const rows = SYSTEMS.map((sys) => {
    const k = sys.key;
    const n = count(k);
    const w = S.w[sys.wi];
    const capOne = capOf(D, season, scl, k);
    const total = totals[k];
    const max = seasonMaxOne(D, season, k) * n; // tổng tối đa thật của mùa
    const cap = k === 'char' ? max : capOne == null ? 0 : Math.min(max, capOne * n); // giới hạn tổng hiện tại theo Season Character Level
    return { sys, n, w, total, cap, max, room: Math.max(0, cap - total) };
  });
  // Chi phí nhân vật: phần thanh EXP đã có của level đang lên được trừ ra.
  const costOf = (k, from, to, n) => {
    if (k === 'relic') {
      // Cổ vật nâng theo 5 ô hệ: nâng 1 hệ lên 1 level thì mọi cổ vật của hệ đó cùng lên. Điểm tính theo từng cổ vật
      // (n = số cổ vật đang có), nên 1 level của một ô hệ ≈ n / 5 level mùa cổ vật. Chi phí tính theo ô hệ.
      const per = Math.max(1, n) / RELIC_SLOTS;
      return costTotals(D, season, k, Math.round(from / per), Math.max(Math.round(from / per) + (to > from ? 1 : 0), Math.ceil(to / per - 1e-9)), RELIC_SLOTS);
    }
    const c = costTotals(D, season, k, from, to, n);
    if (k === 'char' && c.exp && to > from) c.exp = Math.max(0, c.exp - Math.floor((expStep(D, 'char', season, S.floor + from) * Math.min(100, num(xpPct))) / 100));
    return c;
  };
  const roomPts = rows.filter((r) => r.sys.key !== 'char').reduce((a, r) => a + r.room * r.w, 0);

  // ---- Kế hoạch kết hợp: máy tự chia để đạt mục tiêu, người dùng sửa được từng hệ ----
  const counts = Object.fromEntries(rows.map((r) => [r.sys.key, r.n]));
  const auto = autoPlan(D, season, totals, counts, needPts);
  const edited = SYSTEMS.some((x) => plan[x.key] !== undefined);
  const add = Object.fromEntries(SYSTEMS.map((x) => [x.key, plan[x.key] !== undefined ? num(plan[x.key]) : auto.plan[x.key]]));
  const newScl = scl + add.char;
  const planRows = rows.map((r) => {
    const k = r.sys.key;
    const to = r.total + add[k];
    const capOne = capOf(D, season, newScl, k);
    const capNew = k === 'char' ? r.max : capOne == null ? 0 : Math.min(r.max, capOne * r.n);
    const problem = to > r.max ? t('ps.planOverMax', { m: fmt(r.max) })
      : k !== 'char' && to > capNew ? t('ps.planNeedScl', { s: sclFor(D, season, k, Math.ceil(to / r.n)) ?? '—', c: newScl }) : null;
    return { ...r, to, capNew, problem, pts: add[k] * r.w, cost: add[k] > 0 ? costOf(k, r.total, to, r.n) : {} };
  });
  const planTotals = Object.fromEntries(planRows.map((r) => [r.sys.key, r.to]));
  const planRes = seasonResult(D, season, planTotals, add.char > 0 ? 0 : xpPct, prevStars);
  const planCost = {};
  for (const r of planRows) for (const [res2, v] of Object.entries(r.cost)) {
    const key = res2 === 'exp' ? r.sys.key + 'Exp' : res2;
    planCost[key] = (planCost[key] || 0) + v;
  }
  const planGain = planRes.points - res.points;
  // Hạng tiến độ hiện tại và ngưỡng của hạng kế tiếp.
  const gradeList = GRADES[season] || GRADES[1];
  const gradeIdx = gradeList.filter((g) => res.points >= g).length;
  const grade = gradeIdx ? GRADE_NAMES[gradeIdx - 1] : 'D';
  const gradeNext = gradeList[gradeIdx];
  const name = (k) => (k === 'char' ? t('ps.short.char') : t('ps.sys.' + k));
  const rate = String(S.rate).replace('.', t('ps.dec'));

  return (
    <div className='ps-tool'>
      <section className='ps-step ps-step1'>
        <h3 className='ps-h'><span>1</span>{t('ps.step1')}</h3>
        <div className='cr-pick tiers ps-seasons' role='tablist'>
          {D.SEASONS.map((x) => (
            <button key={x.s} type='button' role='tab' aria-selected={x.s === season} className={x.s === season ? 'on' : ''} onClick={() => setSeason(x.s)} title={x.name}>
              S{x.s}<small>{x.name}</small>
            </button>
          ))}
        </div>
        <div className='ps-grid2'>
          {season > 1 && <Field label={t('ps.prev')} hint={t('ps.prevHint')} value={prev} onChange={setPrev} placeholder='0' />}
          <Field label={t('ps.target')} hint={t('ps.targetHint')} value={target} onChange={setTarget} />
        </div>
      </section>

      <section className='ps-step'>
        <h3 className='ps-h'><span>2</span>{t('ps.step2')}</h3>
        <p className='muted ps-sub'>{t('ps.step2Hint')}</p>
        {/* Bố cục giống màn hình tiến độ mùa trong game: nhân vật trên cùng, trang bị / kỹ năng hai bên, Fantomon / cổ vật dưới. */}
        {/* Khung giống màn hình tiến độ mùa trong game: tiêu đề mùa + điểm tiến độ, 5 ô treo trên dây, hạng tiến độ và Primostar ở dưới. */}
        <div className={'ps-stage' + (SEASON_THEME[season] ? ' ps-theme-' + SEASON_THEME[season] : SEASON_BG[season] ? ' has-bg' : '')}
          style={!SEASON_THEME[season] && SEASON_BG[season] ? { '--stage': `url(${asset(SEASON_BG[season])})` } : undefined}>
          {SEASON_THEME[season] && <span className='ps-embers' aria-hidden='true'>{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>}
          <div className='ps-stage-head'>
            <div className='ps-stage-title'>
              <b>S{season}. {S.name}</b>
              <span className='ps-stage-live'><i>!</i>{t('ps.stage.ongoing')}</span>
            </div>
            <div className='ps-stage-score'><small>{t('ps.stage.rating')}</small><b>{fmt(res.points)}</b></div>
          </div>
          <div className='ps-tree'>
            {rows.map((r) => {
              const k = r.sys.key;
              const warn = r.total > r.max ? t('ps.overMax', { m: fmt(r.max) })
                : k !== 'char' && r.total > 0 && scl < 1 ? t('ps.needScl')
                  : k !== 'char' && r.total > r.cap ? t('ps.overCap', { c: fmt(r.cap), s: scl }) : null;
              return (
                <div key={k} className={'ps-node n-' + k + (warn ? ' bad' : '')}>
                  <span className='ps-node-ico'><span className='ps-node-medal'><img src={asset(PROG[k])} alt='' onError={onImgError} /></span></span>
                  <label className='ps-node-name' htmlFor={'ps-in-' + k}>{t('ps.node.' + k)}</label>
                  <input id={'ps-in-' + k} className='ps-node-in' type='number' inputMode='numeric' min='0' placeholder='0' value={lv[k] ?? ''}
                    onChange={(e) => setLv((x) => ({ ...x, [k]: e.target.value === '' ? '' : Math.max(0, Math.floor(Number(e.target.value) || 0)) }))} />
                  <span className='ps-node-pts'>{t('ps.pts', { n: fmt(res.by[k]) })}</span>
                  {k === 'char' && (
                    <label className='ps-node-xp'>
                      <span>+</span>
                      <input type='number' inputMode='decimal' min='0' max='100' placeholder='0' value={xpPct}
                        onChange={(e) => setXpPct(e.target.value === '' ? '' : Math.max(0, Math.min(100, Number(e.target.value))))} aria-label={t('ps.xp')} />
                      <span>% {t('ps.xpShort')}</span>
                    </label>
                  )}
                  {warn && <small className='ps-warn'>{warn}</small>}
                </div>
              );
            })}
          </div>
          <div className='ps-stage-foot'>
            <div className='ps-grade'>
              <span className='ps-grade-label'>{t('ps.stage.grade')}</span>
              <b className={'ps-grade-letter g-' + grade}>{grade}</b>
              <span className='ps-grade-num'>{gradeNext ? fmt(res.points) + '/' + fmt(gradeNext) : fmt(res.points)}</span>
            </div>
            <div className='ps-grade-bar'><span style={{ width: (gradeNext ? Math.min(100, (100 * res.points) / gradeNext) : 100) + '%' }} /></div>
            <div className='ps-convert'><span>✦</span>{t('ps.stage.convert')}<span>✦</span></div>
            <div className='ps-convert-star'>
              <img src={asset('tooltips/Money_61.png')} alt='' onError={onImgError} />
              <b>{fmt(res.stars)}</b>
            </div>
            <p className='ps-stage-reset'>{t('ps.stage.reset')}</p>
          </div>
        </div>
        <p className='ps-fill-note'>{t('ps.fillNote')}</p>
        <details className='ps-help'>
          <summary>{t('ps.helpTitle')}</summary>
          <ul>
            {rows.map((r) => (
              <li key={r.sys.key}><b>{t('ps.node.' + r.sys.key)}:</b> {t('ps.sysHint.' + r.sys.key, { p: r.w, f: S.floor, f2: S.floor + 2, f5: S.floor + 5, f15: S.floor + 15, rf: S.relicFloor, rf1: S.relicFloor + 1 })}</li>
            ))}
            <li>{t('ps.xpHint', { p: S.w[0] })}</li>
          </ul>
          <p className='muted'>{t('ps.countHint')}</p>
          <div className='ps-counts'>
            {Object.keys(COUNT_DEF).map((k) => (
              <Field key={k} label={t('ps.count.' + k)} value={cnt[k] ?? ''} placeholder={String(COUNT_DEF[k])} max={COUNT_LIM[k]}
                onChange={(v) => setCnt((x) => ({ ...x, [k]: v }))} />
            ))}
          </div>
        </details>
      </section>

      <section className='ps-step ps-result'>
        <h3 className='ps-h'><span>3</span>{t('ps.step3')}</h3>
        <div className='ps-big'>
          <div><b>{fmt(res.stars)}</b><span>{t('ps.thisSeason')}</span></div>
          {season > 1 && <div><b>{fmt(res.total)}</b><span>{t('ps.total')}</span></div>}
          <div><b>{fmt(res.points)}</b><span>{t('ps.points')}</span></div>
        </div>
        <p className='ps-formula'>{t('ps.formula', { p: fmt(res.points), r: rate, b: S.base, s: fmt(res.stars) })} {t('ps.toNext', { n: fmt(toNext) })}</p>
        <div className='ps-bars'>
          {rows.map((r) => (
            <div key={r.sys.key} className='ps-bar'>
              <span className='ps-bar-name'>{name(r.sys.key)}</span>
              <span className='ps-bar-track'><i style={{ width: (res.points ? (100 * res.by[r.sys.key]) / res.points : 0) + '%' }} /></span>
              <span className='ps-bar-val'>{fmt(res.by[r.sys.key])}</span>
            </div>
          ))}
        </div>
        <div className='ps-pact'>
          <img src={asset('tooltips/Money_61.png')} alt='' onError={onImgError} />
          <div className='ps-pact-text'>
            <b>{t('ps.pact', { n: reached })}</b>
            {next
              ? <div>{t('ps.pactNext', { n: reached + 1, need: fmt(next[0] - res.total), at: fmt(next[0]) })} <span className='ps-chip'>{effName(next[1])} +{next[2] / 100}%</span></div>
              : <div>{t('ps.pactMax')}</div>}
          </div>
          <button type='button' className='ps-pact-toggle' aria-expanded={pactOpen} onClick={() => setPactOpen((x) => !x)}>
            <span>{t(pactOpen ? 'ps.pactHide' : 'ps.pactAll')}</span><i aria-hidden='true'>›</i>
          </button>
        </div>
        {pactOpen && (
          <div className='ps-pact-panel'>
            {pactGot.length > 0 && (
              <div className='ps-pact-got'>
                <span className='muted'>{t('ps.pactGot')}:</span>
                {pactGot.map(([e, v]) => <span key={e} className='ps-chip'>{effName(e)} +{v / 100}%</span>)}
              </div>
            )}
            <ol className='ps-pact-list'>
              {D.PACT.map((p, i) => (
                <li key={i} ref={i === reached ? pactNextRef : undefined} className={i < reached ? 'got' : i === reached ? 'next' : ''}>
                  <span className='n'>{i + 1}</span>
                  <span className='need'>{fmt(p[0])} ★</span>
                  <span className='eff'>{effName(p[1])} +{p[2] / 100}%</span>
                  {i === reached && <span className='left'>{t('ps.pactLeft', { n: fmt(p[0] - res.total) })}</span>}
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {/* Bước 4: một bảng duy nhất. Mỗi hệ: còn nâng được ngay, số level định nâng (máy điền sẵn theo kế hoạch tự chia,
          sửa được), tổng sau khi nâng so với giới hạn, điểm thêm và tài nguyên cần. */}
      <section className='ps-step ps-plan'>
        <h3 className='ps-h'><span>4</span>{goal > res.total ? t('ps.step4Goal', { g: fmt(goal), n: fmt(goal - res.total), p: fmt(needPts) }) : t('ps.step4')}</h3>
        {goal > 0 && goal <= res.total && <p className='ps-ok'>{t('ps.reached', { g: fmt(goal) })}</p>}
        <p className='muted ps-sub'>{needPts > 0 ? t('ps.planHint') : t('ps.planNoGoal')}</p>
        <div className='ps-plan-actions'>
          {needPts > 0 && <button type='button' className='btn' onClick={() => setPlan({})} disabled={!edited}>{t('ps.planAuto')}</button>}
          <button type='button' className='btn' onClick={() => setPlan(Object.fromEntries(SYSTEMS.map((x) => [x.key, 0])))}>{t('ps.planClear')}</button>
        </div>
        <div className='table-wrap'>
          <table className='data-table ps-table'>
            <thead>
              <tr>
                <th>{t('ps.col.sys')}</th>
                <th>{t('ps.col.add')}</th>
                <th>{t('ps.col.newTotal')}</th>
                <th className='num'>{t('ps.col.pts')}</th>
                <th>{t('ps.col.cost')}</th>
              </tr>
            </thead>
            <tbody>
              {planRows.map((r) => {
                const k = r.sys.key;
                // Chưa định nâng hệ này: hiện chi phí 1 level kế tiếp để tham khảo.
                const nextCost = add[k] === 0 && r.room > 0 ? costOf(k, r.total, r.total + 1, r.n) : null;
                return (
                  <tr key={k} className={r.problem ? 'ps-bad' : ''}>
                    <td className='ps-pn'>
                      <b>{name(k)}</b>
                      <div className='muted'>{t('ps.perLevel', { p: fmt(r.w), s: (r.w / S.rate).toFixed(r.w >= S.rate ? 1 : 2) })}</div>
                    </td>
                    <td className='ps-pi'>
                      <input className='input ps-plan-in' type='number' inputMode='numeric' min='0' aria-label={t('ps.col.add') + ' ' + name(k)}
                        value={plan[k] !== undefined ? plan[k] : auto.plan[k]}
                        onChange={(e) => setPlan((x) => ({ ...x, [k]: e.target.value === '' ? '' : Math.max(0, Math.floor(Number(e.target.value) || 0)) }))} />
                    </td>
                    <td className='ps-pt' data-label={t('ps.col.newTotal')}>
                      {fmt(r.total)} → <b>{fmt(r.to)}</b>
                      {k !== 'char' && <div className='muted'>{t('ps.planCap', { c: fmt(r.capNew) })}</div>}
                      <div className='muted'>
                        {r.room > 0
                          ? t('ps.roomLine', { n: fmt(r.room), p: fmt(r.room * r.w) })
                          : r.total >= r.max ? t('ps.maxed') : k !== 'char' && scl < 1 ? t('ps.needSclShort') : t('ps.atCap')}
                      </div>
                      {r.problem && <small className='ps-warn'>{r.problem}</small>}
                    </td>
                    <td className='num ps-pp' data-label={t('ps.col.pts')}>+{fmt(r.pts)}</td>
                    <td className='ps-pc' data-label={t('ps.col.cost')}>
                      {add[k] > 0
                        ? <Cost cost={r.cost} sysKey={k} />
                        : nextCost ? <span className='muted ps-next'>{t('ps.nextOne')}: <Cost cost={nextCost} sysKey={k} /></span> : <span className='muted'>—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className='ps-plan-sum'>
          <div>
            <b>{t('ps.planSum', { p: fmt(planGain), s: fmt(planRes.stars) })}</b>
            {season > 1 && <span> {t('ps.planSumTotal', { t: fmt(planRes.total) })}</span>}
            <div className='muted'>{t('ps.planScl', { s: newScl })}</div>
          </div>
          {goal > 0 && (planRes.total >= goal
            ? <p className='ps-ok'>{t('ps.planOk', { g: fmt(goal) })}</p>
            : <p className='ps-warn-box'>{!edited && auto.short > 0
              ? t('ps.planImpossible', { m: fmt(auto.short) })
              : t('ps.planShort', { m: fmt(pointsToGoal(D, season, planRes.points, goal, prevStars)), n: fmt(goal - planRes.total), g: fmt(goal) })}</p>)}
          {needPts > 0 && (
            <p className='muted'>
              {roomPts >= needPts
                ? t('ps.roomEnough', { p: fmt(roomPts), s: fmt(Math.floor(roomPts / S.rate + 1e-9)) })
                : t('ps.roomShort', { p: fmt(roomPts), m: fmt(needPts - roomPts), c: fmt(Math.ceil((needPts - roomPts) / S.w[0])) })}
            </p>
          )}
          {Object.keys(planCost).length > 0 && (
            <div className='ps-plan-res'><span className='muted'>{t('ps.planRes')}:</span> <Cost cost={planCost} sysKey='char' /></div>
          )}
        </div>
        <p className='muted ps-note'>{t('ps.note')}</p>
      </section>
    </div>
  );
}
