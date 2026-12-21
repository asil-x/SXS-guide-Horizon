// Ưu tiên dòng phụ trang bị theo tier cho từng nhánh class (bảng của Guild Horizon).
import { useLang } from '../../i18n/index.jsx';

const TIER = {
  t0: ['T0', 'T0'], t1: ['T1', 'T1'], t2: ['T2', 'T2'], ok: ['Dùng tạm', 'Usable'], weak: ['Cùi', 'Weak'], drop: ['Bỏ đi', 'Drop'],
};

// [tier, VI, EN]
const DATA = {
  knight: [
    ['t0', 'Auto-Protect ≥ Chặn Kép (Double Block)', 'Auto-Protect ≥ Double Block'],
    ['t1', 'Kháng Chí Mạng & Chặn (Crit RES & Block) > Chính Xác Chí Mạng (Crit Accuracy) ≥ Giảm ST lên Khiên (Shield DMG Reduce)', 'Crit RES & Block > Crit Accuracy ≥ Shield DMG Reduce'],
    ['t2', 'Block Wind Blast > Chặn > Chuyển Thủ/HP/SPD thành Công > Kháng ST & Tăng Trị Liệu > Chí Mạng Kép (Double Crit) > BUFF ST khi có hiệu ứng xấu (Debuff DMG Boost)', 'Block Wind Blast > Block > DEF/HP/SPD to ATK conversion > DMG RES & Healing Boost > Double Crit > Debuff DMG Boost'],
    ['ok', 'Chính Xác > Tỷ Lệ Chí Mạng > Refresh ≥ Né (Dodge) > BUFF ST & Kháng ST PvP/PvE > Shock Blast', 'Accuracy > Crit Rate > Refresh ≥ Dodge > PvP/PvE DMG Boost & DMG RES > Shock Blast'],
    ['weak', 'Kháng Chí Mạng, Teleport, Counter DMG Up, Chuyển Kháng thành Thủ (Resist to DEF Conv.), Fire Ring, Extra Protection, Wind Cloak…', 'Crit RES, Teleport, Counter DMG Up, Resist to DEF Conversion, Fire Ring, Extra Protection, Wind Cloak…'],
  ],
  sage: [
    ['t0', 'Chính Xác Chí Mạng (Crit Accuracy) ≥ Khuếch đại ST hiệu ứng xấu (Debuff DMG Amp) ≥ Chuyển HP/Thủ thành Công', 'Crit Accuracy ≥ Debuff DMG Amp ≥ HP/DEF to ATK conversion'],
    ['t1', 'Chí Mạng Kép ≥ Double Block Refresh > Effect Hit (S1) ≥ Chuyển Effect thành Công (S1) > Chuyển SPD thành Công > Kháng Chí Mạng & Chặn ≥ Auto-Protect > BUFF ST & Kháng ST PvE/PvP > Né (Dodge) > Flash > Refresh', 'Double Crit ≥ Double Block Refresh > Effect Hit (S1) ≥ Effect to ATK conversion (S1) > SPD to ATK conversion > Crit RES & Block ≥ Auto-Protect > PvE/PvP DMG Boost & DMG RES > Dodge > Flash > Refresh'],
    ['t2', 'Chặn > Tỷ Lệ Chí Mạng > Kháng ST & Tăng Trị Liệu ≥ Tăng Trị Liệu ≥ Chính Xác > Chuyển Effect thành Công > Effect Hit > Kháng Chí Mạng', 'Block > Crit Rate > DMG RES & Healing Boost ≥ Healing Boost ≥ Accuracy > Effect to ATK conversion > Effect Hit > Crit RES'],
    ['ok', 'Wind Cloak > Extra Protection > Overkill Blast > BUFF ST Triệu Hồi (Summon DMG Boost) ≥ Kháng ST Triệu Hồi (Summon DMG Reduce) ≥ chỉ số Ethereal/Fantomon', 'Wind Cloak > Extra Protection > Overkill Blast > Summon DMG Boost ≥ Summon DMG Reduce ≥ Ethereal/Fantomon stats'],
    ['weak', 'Fire Ring, Electric Arc, Earthfire…', 'Fire Ring, Electric Arc, Earthfire…'],
  ],
  sorcerer: [
    ['t0', 'Refresh hồi chiêu > Chí Mạng Kép (Tỷ Lệ + ST Chí Mạng) ≥ Chuyển SPD/HP thành Công', 'Cooldown Refresh > Double Crit (Crit Rate + Crit DMG) ≥ SPD/HP to ATK conversion'],
    ['t1', 'Khuếch đại ST hiệu ứng xấu (Debuff DMG Amp) ≥ Chuyển Thủ thành Công > Chính Xác Chí Mạng > Flash', 'Debuff DMG Amp ≥ DEF to ATK conversion > Crit Accuracy > Flash'],
    ['t2', 'BUFF ST & Kháng ST PvP/PvE > Né (Dodge)', 'PvP/PvE DMG Boost & DMG RES > Dodge'],
    ['ok', 'Tỷ Lệ Chí Mạng ≥ ST Chí Mạng > Overkill Blast ≥ Flame Blast > Chính Xác', 'Crit Rate ≥ Crit DMG > Overkill Blast ≥ Flame Blast > Accuracy'],
    ['weak', 'Spirit Break ≥ Earthfire > Auto-Protect > BUFF ST lên Khiên (Shield DMG Boost) > Kháng Chí Mạng & Chặn > Chặn Kép > Airborne DMG Up ≥ BUFF ST lên mục tiêu Đóng Băng/Choáng', 'Spirit Break ≥ Earthfire > Auto-Protect > Shield DMG Boost > Crit RES & Block > Double Block > Airborne DMG Up ≥ DMG Boost vs Frozen/Stunned'],
    ['drop', 'Chặn, Kháng ST & Tăng Trị Liệu, Fire Ring, Electric Arc, Meteor Shower, Wind Cloak, Collision DMG Up, chỉ số Ethereal/Fantomon…', 'Block, DMG RES & Healing Boost, Fire Ring, Electric Arc, Meteor Shower, Wind Cloak, Collision DMG Up, Ethereal/Fantomon stats…'],
  ],
  duelist: [
    ['t0', 'Refresh hồi chiêu ≥ Chí Mạng Kép (Tỷ Lệ + ST Chí Mạng)', 'Cooldown Refresh ≥ Double Crit (Crit Rate + Crit DMG)'],
    ['t1', 'Chuyển SPD/HP thành Công ≥ Chuyển Thủ thành Công = Khuếch đại ST hiệu ứng xấu > Chí Mạng + Chính Xác > Né (Dodge)', 'SPD/HP to ATK conversion ≥ DEF to ATK conversion = Debuff DMG Amp > Crit + Accuracy > Dodge'],
    ['t2', 'BUFF ST & Kháng ST PvP/PvE > Kháng ST & Tăng Trị Liệu > Auto-Protect', 'PvP/PvE DMG Boost & DMG RES > DMG RES & Healing Boost > Auto-Protect'],
    ['ok', 'ST Chí Mạng ≥ Tỷ Lệ Chí Mạng ≥ Chính Xác > Kháng Chí Mạng & Chặn > Chặn Kép > Chặn > Overkill Blast > BUFF ST lên Khiên (Shield DMG Up) > Teleport', 'Crit DMG ≥ Crit Rate ≥ Accuracy > Crit RES & Block > Double Block > Block > Overkill Blast > Shield DMG Up > Teleport'],
    ['weak', 'Spirit Break > Flame Blast > Ambush > Earthfire', 'Spirit Break > Flame Blast > Ambush > Earthfire'],
    ['drop', 'Airborne DMG Up, Fire Ring, Electric Arc…', 'Airborne DMG Up, Fire Ring, Electric Arc…'],
  ],
};

/** Bảng ưu tiên dòng phụ trang bị của một nhánh class. */
export function GearPriority({ cls }) {
  const { lang } = useLang();
  const vi = lang === 'vi';
  return (
    <div className='table-wrap'>
      <table className='data-table gear-prio'>
        <tbody>
          {(DATA[cls] || []).map(([k, v, e]) => (
            <tr key={k} className={'gp-' + k}>
              <th>{TIER[k][vi ? 0 : 1]}</th>
              <td>{vi ? v : e}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
