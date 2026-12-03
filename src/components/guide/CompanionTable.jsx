// Bảng Đồng hành: chia theo nhánh class (Sage, Duelist, Sorcerer, Knight), chỉ số % ở các mốc level quan trọng.
// Bấm vào một đồng hành để xem toàn bộ chỉ số Affinity theo level và skill khi chiến đấu ở từng class.
// Dữ liệu: src/lib/db/companions.json (số liệu game tổng hợp từ Purrwikimania, tải khi mở trang).
import { useEffect, useMemo, useState } from 'react';
import { asset, iconUrl, onImgError } from '../../lib/img.js';
import { useLang } from '../../i18n/index.jsx';
import { useSkills } from '../../lib/skills.js';

const LINES = [
  { key: 'Sage', icon: 'skills/classes/sage.png' },
  { key: 'Duelist', icon: 'skills/classes/duelist.png' },
  { key: 'Sorcerer', icon: 'skills/classes/sorcerer.png' },
  { key: 'Knight', icon: 'skills/classes/knight.png' },
];
const KEY_LEVELS = [50, 100];

const fmt = (s, v) => (s.pct ? '+' + Math.round(v) / 100 + '%' : '+' + Math.round(v).toLocaleString('en-US'));

/** Bảng đồng hành theo nhánh class. db: bản cho phần Dữ liệu (thêm tab Tất cả, ô tìm tên, lọc theo quà). */
export function CompanionTable({ db = false }) {
  const { t } = useLang();
  const [D, setD] = useState(null);
  const [line, setLine] = useState(db ? 'All' : 'Sage');
  const [q, setQ] = useState('');
  const [gift, setGift] = useState('');
  const [stat, setStat] = useState('');
  const [sel, setSel] = useState(null);
  useEffect(() => {
    import('../../lib/db/companions.json').then((m) => {
      const data = m.default || m;
      setD(data);
      // link chia sẻ: ?c=<id> mở thẳng đồng hành đó
      const id = Number(new URLSearchParams(location.search).get('c'));
      const c = id && data.comps.find((x) => x.id === id);
      if (c) { if (!db) setLine(c.line); setSel(c); }
    });
  }, []);
  const pick = (c) => {
    setSel(c);
    const u = new URL(location.href);
    if (c) u.searchParams.set('c', c.id); else u.searchParams.delete('c');
    history.replaceState(history.state, '', u);
  };

  const pctStats = useMemo(() => (D ? D.stats.filter((s) => s.pct) : []), [D]);
  const inLine = useMemo(() => {
    if (!D) return [];
    const k = q.trim().toLowerCase();
    return D.comps.filter((c) => (line === 'All' || c.line === line) && (!gift || c.like === gift)
      && (!k || c.name.toLowerCase().includes(k) || String(c.kingdom || '').toLowerCase().includes(k)));
  }, [D, line, q, gift]);
  const gifts = useMemo(() => (D ? [...new Set(D.comps.map((c) => c.like).filter(Boolean))].sort() : []), [D]);
  const tabs = db ? [{ key: 'All', icon: 'logo.webp' }, ...LINES] : LINES;
  // chỉ số % có xuất hiện ở nhánh đang xem (để làm nút lọc)
  const lineStats = useMemo(() => pctStats.filter((s) => inLine.some((c) => (c.curve[s.k] || []).some((v) => v > 0))), [pctStats, inLine]);
  const rows = useMemo(() => {
    if (!stat) return inLine;
    const last = (c) => (c.curve[stat] || []).at(-1) || 0;
    return inLine.filter((c) => last(c) > 0).sort((a, b) => last(b) - last(a));
  }, [inLine, stat]);

  if (!D) return <div className='loading'>{t('loading')}</div>;
  const idx = (lv) => D.milestones.indexOf(lv);
  const chips = (c, i) => {
    const list = pctStats.filter((s) => (c.curve[s.k] || [])[i] > 0);
    if (!list.length) return <span className='muted'>—</span>;
    return list.map((s) => <span key={s.k} className={'cp-chip' + (s.k === stat ? ' on' : '')}>{s.label} <b>{fmt(s, c.curve[s.k][i])}</b></span>);
  };

  return (
    <div className='cp-tool'>
      <div className={'cp-lines' + (db ? ' five' : '')} role='tablist'>
        {tabs.map((l) => (
          <button key={l.key} type='button' role='tab' aria-selected={l.key === line} className={l.key === line ? 'on' : ''} onClick={() => { setLine(l.key); setStat(''); }}>
            <img src={asset(l.icon)} alt='' onError={onImgError} />
            <span>{l.key === 'All' ? t('cp.all') : l.key}</span>
            <small>{l.key === 'All' ? D.comps.length : D.comps.filter((c) => c.line === l.key).length}</small>
          </button>
        ))}
      </div>

      {db && (
        <div className='toolbar cp-search'>
          <input className='input' placeholder={t('cp.search')} value={q} onChange={(e) => setQ(e.target.value)} />
          <select className='select' value={gift} onChange={(e) => setGift(e.target.value)}>
            <option value=''>{t('cp.allGifts')}</option>
            {gifts.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <span className='muted'>{t('db.count', { a: rows.length, b: D.comps.length })}</span>
        </div>
      )}
      <div className='cp-filter'>
        <span className='muted'>{t('cp.filter')}</span>
        <button type='button' className={'cp-fchip' + (!stat ? ' on' : '')} onClick={() => setStat('')}>{t('cp.all')}</button>
        {lineStats.map((s) => <button key={s.k} type='button' className={'cp-fchip' + (s.k === stat ? ' on' : '')} onClick={() => setStat(s.k === stat ? '' : s.k)}>{s.label}</button>)}
      </div>
      {stat && <p className='muted cp-note'>{t('cp.sorted', { x: pctStats.find((s) => s.k === stat)?.label })}</p>}

      <div className='table-wrap'>
        <table className='data-table cp-table'>
          <thead>
            <tr>
              <th>{t('cp.col.comp')}</th>
              {KEY_LEVELS.map((lv) => <th key={lv}>{t('cp.col.lv', { n: lv })}</th>)}
              <th>{t('cp.col.gift')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>
                  <button type='button' className='cp-who' onClick={() => pick(c)} title={t('cp.open')}>
                    <img src={asset(c.face)} alt='' loading='lazy' onError={onImgError} />
                    <span><b>{c.name}</b><small>{line === 'All' ? c.line + ' · ' : ''}{c.kingdom}</small></span>
                  </button>
                </td>
                {KEY_LEVELS.map((lv) => <td key={lv}><div className='cp-chips'>{chips(c, idx(lv))}</div></td>)}
                <td className='cp-gift'>{c.like}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='muted cp-note'>{t('cp.source')}</p>
      {sel && <CompanionDetail c={sel} D={D} onClose={() => pick(null)} />}
    </div>
  );
}

function CompanionDetail({ c, D, onClose }) {
  const { t } = useLang();
  const byName = useSkills(true);
  // mỗi class lấy dải cuối cùng (chất lượng skill cao nhất ở class đó)
  const classes = useMemo(() => {
    const m = new Map();
    c.bands.forEach((b) => m.set(b.cls, b));
    return [...m.values()];
  }, [c]);
  const [ci, setCi] = useState(classes.length - 1);
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const ms = D.milestones.slice(1);
  const statRows = D.stats.filter((s) => (c.curve[s.k] || []).some((v) => v > 0));
  const band = classes[ci];
  const skill = (id) => {
    const s = D.skills[id] || { name: String(id), desc: '' };
    const mine = byName?.[s.name];
    return { id, name: s.name, icon: s.icon ? asset(s.icon) : iconUrl('skill_' + id), desc: mine?.description || s.desc };
  };
  const openSkill = open ? skill(open) : null;

  return (
    <div className='overlay' onClick={onClose}>
      <div className='modal cp-modal' onClick={(e) => e.stopPropagation()} role='dialog' aria-label={c.name}>
        <button className='close' onClick={onClose} aria-label={t('close')}>x</button>
        <div className='modal-head'>
          <img src={asset(c.face)} alt='' onError={onImgError} />
          <div>
            <h2>{c.name}</h2>
            <div className='cp-tags'>
              <span className='tag gold'>{c.line}</span>
              <span className='tag'>{c.kingdom}</span>
              <span className='tag'>{t('cp.gift')}: {c.like}</span>
            </div>
            {c.unlock && <p className='muted cp-unlock'>{t('cp.unlock')}: {c.unlock}</p>}
          </div>
        </div>

        <h3 className='cp-h'>{t('cp.stats')}</h3>
        <div className='table-wrap'>
          <table className='data-table cp-stats'>
            <thead>
              <tr><th>{t('cp.stat')}</th>{ms.map((lv) => <th key={lv} className={'num' + (KEY_LEVELS.includes(lv) ? ' key' : '')}>Lv {lv}</th>)}</tr>
            </thead>
            <tbody>
              {statRows.map((s) => (
                <tr key={s.k} className={s.pct ? 'pct' : ''}>
                  <td>{s.label}{s.pct ? ' %' : ''}{c.est?.includes(s.k) ? ' *' : ''}</td>
                  {ms.map((lv, i) => {
                    const v = c.curve[s.k][i + 1];
                    return <td key={lv} className={'num' + (KEY_LEVELS.includes(lv) ? ' key' : '')}>{v ? fmt(s, v) : '—'}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {c.src === 'Compass' && (
          <p className='muted cp-note'>
            {t('cp.srcCompass')}
            {c.est?.length > 0 && <> {t('cp.est', { n: c.estBase })}</>}
          </p>
        )}

        <h3 className='cp-h'>{t('cp.combat')}</h3>
        <div className='cp-classes'>
          {classes.map((b, i) => (
            <button key={b.cls} type='button' className={i === ci ? 'on' : ''} onClick={() => { setCi(i); setOpen(null); }}>
              {b.cls}{(b.rank || b.q) && <small>{[b.rank, b.q].filter(Boolean).join(' · ')}</small>}
            </button>
          ))}
        </div>
        {band && [['Techniques', band.act], ['Charms', band.pas]].map(([label, ids]) => (
          <div key={label} className='build-section'>
            <div className='build-label'>{label}</div>
            <div className='build-grid'>
              {ids.map((id) => {
                const s = skill(id);
                return (
                  <button key={id} type='button' className={'build-card' + (open === id ? ' on' : '')} onClick={() => setOpen(open === id ? null : id)}>
                    <img src={s.icon} alt='' loading='lazy' onError={onImgError} />
                    <span>{s.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {openSkill && <div className='kw cp-desc'><b>{openSkill.name}</b>: {openSkill.desc || '—'}</div>}
        {!openSkill && <p className='muted cp-note'>{t('cp.tapSkill')}</p>}
      </div>
    </div>
  );
}
