// Nhiều bộ build theo chế độ chơi (1 Boss, AoE, PvP...): chip chọn chế độ, hiện bộ skill tương ứng.
//   <BuildSet groups={[{ name: 'PvE', sets: [{ label: '1 Boss', techniques: [...], charms: [...], alt: ['A', 'B'] }] }]} />
// alt: hai charm thay thế nhau cho cùng một ô (bộ hiện charm đầu, ghi chú charm còn lại).
import { useState } from 'react';
import { Build } from './index.jsx';
import { useLang } from '../../i18n/index.jsx';

const tr = (v, lang) => (v && typeof v === 'object' ? v[lang] || v.en : v);

export function BuildSet({ groups = [] }) {
  const { lang } = useLang();
  const [cur, setCur] = useState([0, 0]);
  const [g, s] = cur;
  const set = groups[g]?.sets[s];
  return (
    <div className='build-set'>
      {groups.map((grp, gi) => (
        <div className='bs-group' key={gi}>
          {grp.name && <span className='bs-name'>{tr(grp.name, lang)}</span>}
          <div className='tab-list'>
            {grp.sets.map((x, si) => (
              <button key={si} type='button' className={gi === g && si === s ? 'on' : ''} onClick={() => setCur([gi, si])}>{tr(x.label, lang)}</button>
            ))}
          </div>
        </div>
      ))}
      {set && <>
        <Build techniques={set.techniques} charms={set.charms} />
        {set.alt && <p className='muted'><small>{lang === 'vi' ? 'Ô charm linh hoạt: ' : 'Flex charm slot: '}<strong>{set.alt[0]}</strong>{lang === 'vi' ? ' hoặc ' : ' or '}<strong>{set.alt[1]}</strong>.</small></p>}
        {set.note && <p>{tr(set.note, lang)}</p>}
      </>}
    </div>
  );
}
