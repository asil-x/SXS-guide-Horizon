// Bảng hệ số ẩn theo mùa (số liệu game, Purrwikimania: Stat conversion).
// Dòng số cố định (Crit Rate, Crit RES, Block, Accuracy, Bonus Healing) đổi ra % = số ÷ hệ số.
// Affinity và Elemental Mastery cũng chia cho hệ số của mục tiêu.
import { useLang } from '../../i18n/index.jsx';

// [mùa, bậc, level đầu, level hết bậc III, hệ số đầu, hệ số hết bậc III, hệ số Season Level tối đa]
const FLAT = [
  [1, 'Expert', 71, 100, 3156, 8927, 182167],
  [2, 'Champion', 101, 130, 44737, 99040, 1260676],
  [3, 'Master', 131, 160, 147606, 285400, 10499174],
  [4, 'Paragon', 161, 190, 105476, 204482, 7832517],
  [5, 'Saint', 191, 220, 262100, 482092, 17744537],
  [6, 'Ethereal', 221, 250, 616262, 1086812, 65428478],
];
// [mùa, bậc, level đầu, level hết bậc III, Affinity base đầu, cuối, Elemental Mastery base đầu, cuối]
const ELEM = [
  [1, 'Expert', 71, 100, 3708, 5992, 3884, 10987],
  [2, 'Champion', 101, 130, 5808, 8661, 52871, 117047],
  [3, 'Master', 131, 160, 8791, 12103, 147606, 285400],
  [4, 'Paragon', 161, 190, 12866, 15927, 309147, 608229],
  [5, 'Saint', 191, 220, 11965, 15456, 557200, 1045932],
  [6, 'Ethereal', 221, 250, 19664, 23029, 1609751, 2949930],
];

const ratio = (a, m) => { const r = (a / m) * 100; return (r < 10 ? r.toFixed(1) : Math.round(r)) + '%'; };
const n = (v) => v.toLocaleString('en-US');
const pct = (base) => {
  const p = (1000 / base) * 100;
  return (p >= 10 ? p.toFixed(1) : p >= 1 ? p.toFixed(2) : p >= 0.1 ? p.toFixed(2) : p.toFixed(3)) + '%';
};

const L = {
  vi: {
    season: 'Mùa', rank: 'Bậc (level)', start: 'Vừa lên bậc', end: 'Hết bậc III', max: 'Season Level tối đa',
    per: '1,000 điểm =', aff: '1,000 Affinity', mast: '1,000 Elemental Mastery', ratio: 'Mastery bằng',
    ofAff: 'của Affinity',
  },
  en: {
    season: 'Season', rank: 'Rank (level)', start: 'On promotion', end: 'End of rank III', max: 'Max Season Level',
    per: '1,000 points =', aff: '1,000 Affinity', mast: '1,000 Elemental Mastery', ratio: 'Mastery is',
    ofAff: 'of Affinity',
  },
};

/** kind="flat": hệ số của dòng số cố định theo mùa. kind="element": Affinity so với Elemental Mastery theo mùa. */
export function SeasonStats({ kind = 'flat' }) {
  const { lang } = useLang();
  const t = L[lang] || L.en;
  if (kind === 'element') {
    return (
      <div className='table-wrap'>
        <table className='data-table'>
          <thead><tr><th>{t.season}</th><th>{t.rank}</th><th>{t.aff}</th><th>{t.mast}</th><th>{t.ratio}</th></tr></thead>
          <tbody>
            {ELEM.map(([s, r, a, b, af0, af1, m0, m1]) => (
              <tr key={s}>
                <td>S{s}</td>
                <td>{r} ({a}–{b})</td>
                <td>{pct(af0)} → {pct(af1)}</td>
                <td>{pct(m0)} → {pct(m1)}</td>
                <td>{ratio(af0, m0)} → {ratio(af1, m1)} {t.ofAff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <div className='table-wrap'>
      <table className='data-table'>
        <thead><tr><th>{t.season}</th><th>{t.rank}</th><th>{t.start}</th><th>{t.end}</th><th>{t.max}</th></tr></thead>
        <tbody>
          {FLAT.map(([s, r, a, b, h0, h1, hm]) => (
            <tr key={s}>
              <td>S{s}</td>
              <td>{r} ({a}–{b})</td>
              <td>{n(h0)}<br /><small className='muted'>{t.per} {pct(h0)}</small></td>
              <td>{n(h1)}<br /><small className='muted'>{t.per} {pct(h1)}</small></td>
              <td>{n(hm)}<br /><small className='muted'>{t.per} {pct(hm)}</small></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
