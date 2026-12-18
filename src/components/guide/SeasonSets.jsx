// Set đồ ưu tiên theo từng mùa cho mỗi nhánh class.
// Chỉ số set và nơi rơi: dữ liệu game (Purrwikimania: Equipment, Timeline). Thứ tự ưu tiên: Horizon xếp theo vai trò class.
import { useState } from 'react';
import { useLang } from '../../i18n/index.jsx';

// Dungeon theo mùa: số thứ tự dungeon trong vương quốc -> [tên, ngày mở]
const DG = {
  1: { 2: ['Aquorigin Shrine', 13], 3: ['Hellhold', 22] },
  2: { 2: ["Warlord's Rest", 14], 3: ['Cloudcrest Temple', 27], 4: ['Bladeshire', 40], 5: ['Celestship', 53] },
  3: { 2: ['Eternal Garden', 14], 3: ['Riftwatch Fortress', 28], 4: ['Court of Purification', 42], 5: ['Temple of Order', 56], 6: ['Sunspire', 70], 7: ['Regal Lair', 84] },
  4: { 2: ["Pirate's Plunder", 14], 3: ['Thalasson Abyss', 28], 4: ['Clockwork Fortress', 42], 5: ['Observatory', 56], 6: ["Titan's Balloon", 70], 7: ['Starfall City', 84] },
  5: { 2: ['Blackrock Ruins', 14], 3: ['Everfrost Sanctum', 28], 4: ['Infernal Throne', 42], 5: ['Lunar Palace', 56], 6: ['Scarlet Wedge', 70], 7: ['Gate of Genesis', 84] },
};
const KINGDOM = { 1: 'Aqualis', 2: 'Loong Haven', 3: 'Aethyris', 4: 'Harpadia', 5: 'Ignis' };

// key: [mùa, dungeon, tên, 2 món, 4 món VI, 4 món EN]
const SETS = {
  repulsion: [1, 2, 'Repulsion', 'ATK +20%, DEF +20%', 'Giảm sát thương technique nhận vào khi đang có khiên', 'Less Technique DMG taken while shielded'],
  barrier: [1, 2, 'Barrier', 'HP +20%, SPD +20%', 'Khiên Gió trước trận', 'Wind Shield before battle'],
  repression: [1, 3, 'Repression', 'DMG Boost +4%, ATK +20%', 'Thêm sát thương lên địch bị đóng băng/choáng', 'More DMG to frozen and stunned enemies'],
  heartsear: [1, 3, 'Heartsear', 'Crit Rate +8%, ATK +20%', '15% gây Fire Ring khi bị đánh', '15% Fire Ring when hit'],
  thunder: [1, 3, 'Thunder Wrath', 'Crit Rate +8%, Crit DMG +12%', '34% sét đánh địch di chuyển trong 3 ô', '34% Thunder Strike on enemies moving within 3 grids'],
  assimilation: [2, 2, 'Assimilation', 'DMG RES +4%, DEF +20%', '25% Auto Protection khi bị đánh', '25% Auto Protection when hit'],
  indomitable: [2, 2, 'Indomitable', 'DMG Boost +4%, ATK +20%', 'Khiên cứu mạng lần đầu nhận đòn chí tử', 'Urgent Protection on the first lethal hit'],
  cratering: [2, 3, 'Cratering', 'ATK +20%, SPD +20%', '45% gây Assault khi tiếp đất', '45% Assault on landing'],
  ephemeral: [2, 3, 'Ephemeral', 'DEF +20%, HP +20%', '12% dịch chuyển đi khi bị đánh', '12% teleport away when hit'],
  pursuit: [2, 4, 'Pursuit', 'Accuracy +8%, SPD +20%', '22.5% Chi Explosion khi gây sát thương', '22.5% Chi Explosion on damage'],
  masterful: [2, 4, 'Masterful', 'Crit Rate +8%, SPD +20%', '23% làm mới hồi chiêu và dùng lại skill', '23% reset CD and cast again'],
  cold: [2, 5, 'Cold', 'Block Rate +8%, HP +20%', '16% đóng băng người đánh mình', '16% freeze the attacker'],
  chanting: [2, 5, 'Chanting Prelude', 'Crit Rate +8%, Crit DMG +12%', '−1 lượt hồi chiêu của skill hồi lâu nhất', '−1 turn CD on your longest-CD skill'],
  bulwark: [3, 2, 'Bulwark', 'Block Rate +10%, DEF +25%', '30% Energy Absorption khi chặn đòn', '30% Energy Absorption on block'],
  eidolon: [3, 2, 'Eidolon', 'HP +25%, SPD +25%', 'Triệu hồi Voltjaw Beast trước trận', 'Summons Voltjaw Beast before battle'],
  ferocity: [3, 3, 'Ferocity', 'Crit Rate +10%, ATK +25%', 'Obsession mỗi khi nhận đòn chí tử', 'Obsession on every lethal hit'],
  anchor: [3, 3, 'Anchor', 'ATK +25%, DEF +25%', 'Unshakable đầu mỗi lượt', 'Unshakable at the start of each turn'],
  purify3: [3, 4, 'Purify', 'Accuracy +10%, HP +25%', '40% thanh tẩy đầu lượt', '40% Purify at turn start'],
  divinestep: [3, 4, 'Divine Step', 'Crit Rate +10%, SPD +25%', 'Divine Step trước trận', 'Divine Step before battle'],
  fervor3: [3, 5, 'Fervor', 'HP +25%, SPD +25%', '30% đẩy thanh hành động đồng đội 20% khi hồi máu', '30% advance a healed ally by 20%'],
  souldevour: [3, 5, 'Soul Devour', 'Crit Rate +10%, ATK +25%', 'Soul Devour khi hạ địch', 'Soul Devour on kill'],
  antecedent: [3, 6, 'Antecedent', 'DEF +25%, SPD +25%', '30% Lifemanship đầu lượt (2 lần/trận)', '30% Lifemanship at turn start (2 per battle)'],
  echo: [3, 6, 'Echo', 'DMG RES +5%, HP +25%', '75% Soulbond Echo khi triệu hồi chết', '75% Soulbond Echo when a summon dies'],
  reign: [3, 7, 'Reign', 'Block Rate +10%, HP +25%', 'Bù nhìn Scarecrow trước trận', 'Scarecrow before battle'],
  rampage: [3, 7, 'Rampage', 'DMG Boost +5%, DMG RES +5%', '60% Frenzy Shark khi gây sát thương', '60% Frenzy Shark on damage'],
  divination: [4, 2, 'Divination', 'ATK +25%, SPD +25%', 'Divination trước trận', 'Divination before battle'],
  thornlash: [4, 2, 'Thorn Lash', 'Block Rate +10%, DEF +25%', 'Gai đâm địch đứng sát cuối lượt của chúng', 'Thorn Lash on adjacent enemies at their turn end'],
  insight: [4, 3, 'Insight', 'Crit Rate +10%, ATK +25%', '80% Insight khi đòn bị chặn', '80% Insight when your hit is blocked'],
  fortitude: [4, 3, 'Fortitude', 'Block Rate +10%, HP +25%', '80% Fortitude khi nhận đòn crit', '80% Fortitude when crit'],
  resonance: [4, 4, 'Resonance', 'HP +25%, SPD +25%', 'Resonance khi có triệu hồi trên sân', 'Resonance while a summon is out'],
  backlash: [4, 5, 'Backlash', 'Crit RES +10%, SPD +25%', '80% phản lại khi dính hiệu ứng xấu', '80% Backlash when debuffed'],
  ghostfire: [4, 6, 'Ghostfire Bloom', 'Crit Rate +10%, ATK +25%', 'Ghostfire Bloom lần đầu nhận đòn chí tử', 'Ghostfire Bloom on the first lethal hit'],
  battlezeal: [4, 7, 'Battle Zeal Surge', 'ATK +25%, DEF +25%', 'Battle Zeal Surge lần đầu nhận đòn chí tử', 'Battle Zeal Surge on the first lethal hit'],
  kinetic: [4, 7, 'Kinetic Strike', 'Crit RES +10%, SPD +25%', 'Kinetic Strike mỗi khi tiếp đất', 'Kinetic Strike on every landing'],
  immunity: [4, 7, 'Immunity', 'DMG Boost +5%, DMG RES +5%', 'Miễn 3 hiệu ứng xấu đầu tiên', 'Immune to the first 3 debuffs'],
  ferocity5: [5, 2, 'Ferocity', 'Crit Rate +10%, ATK +25%', 'Obsession mỗi khi nhận đòn chí tử', 'Obsession on every lethal hit'],
  shielder: [5, 2, 'Shielder', 'Block Rate +10%, HP +25%', 'Triệu hồi sói Shielder trước trận', 'Summons Sylvanwolf Shielder before battle'],
  antecedent5: [5, 3, 'Antecedent', 'DEF +25%, SPD +25%', '30% Lifemanship đầu lượt (2 lần/trận)', '30% Lifemanship at turn start (2 per battle)'],
  phantom: [5, 3, 'Phantom Blaze', 'Crit Rate +10%, ATK +25%', '20% Phantom Blaze khi đánh crit', '20% Phantom Blaze on crit'],
  triage: [5, 4, 'Emergency Triage', 'Crit RES +10%, SPD +25%', 'Cứ mất 15% HP lại tự cứu', 'Emergency Triage per 15% HP lost'],
  divinestep5: [5, 5, 'Divine Step', 'Crit Rate +10%, SPD +25%', 'Divine Step trước trận', 'Divine Step before battle'],
  thornstrike: [5, 5, 'Thornstrike', 'Accuracy +10%, SPD +25%', 'Thornstrike khi tiếp đất', 'Thornstrike on landing'],
  patronus: [5, 6, 'Patronus', 'Block Rate +10%, DEF +25%', '30% Patronus khi bị đánh trong 2 ô', '30% Patronus when hit from within 2 grids'],
  spoils: [5, 6, 'Spoils of War', 'Crit Rate +10%, ATK +25%', 'Spoils of War lần đầu tụt dưới 50% HP', 'Spoils of War the first time HP drops below 50%'],
  purify5: [5, 7, 'Purify', 'Crit RES +10%, HP +25%', '50% thanh tẩy khi chặn đòn', '50% Purify on block'],
  benediction: [5, 7, 'Benediction', 'DMG Boost +5%, DMG RES +5%', 'Benediction đầu mỗi lượt', 'Benediction at the start of each turn'],
};

// Ưu tiên theo nhánh: mùa -> danh sách set, set đầu là ưu tiên nhất.
const PICKS = {
  duelist: { 1: ['thunder', 'heartsear'], 2: ['indomitable', 'masterful', 'cratering', 'chanting'], 3: ['ferocity', 'souldevour', 'divinestep', 'rampage'], 4: ['insight', 'ghostfire', 'immunity'], 5: ['phantom', 'spoils', 'thornstrike', 'benediction'] },
  sorcerer: { 1: ['thunder', 'repression'], 2: ['indomitable', 'masterful', 'pursuit', 'chanting'], 3: ['divinestep', 'ferocity', 'rampage'], 4: ['divination', 'ghostfire', 'immunity'], 5: ['phantom', 'divinestep5', 'benediction'] },
  knight: { 1: ['repulsion', 'barrier'], 2: ['assimilation', 'cold', 'ephemeral'], 3: ['bulwark', 'anchor', 'reign', 'rampage'], 4: ['thornlash', 'fortitude', 'battlezeal', 'immunity'], 5: ['shielder', 'patronus', 'purify5', 'benediction'] },
  sage: { 1: ['barrier', 'repulsion'], 2: ['indomitable', 'ephemeral', 'cold'], 3: ['fervor3', 'eidolon', 'echo', 'rampage'], 4: ['resonance', 'backlash', 'immunity'], 5: ['antecedent5', 'triage', 'benediction'] },
};

const T = {
  vi: { dungeon: 'Dungeon (ngày mở)', set: 'Set', two: '2 món', four: '4 món', day: 'ngày', first: 'Ưu tiên', note: 'Set xếp từ trên xuống theo thứ tự nên săn (Horizon xếp theo vai trò class). Chỉ số và nơi rơi: dữ liệu game trên Purrwikimania.' },
  en: { dungeon: 'Dungeon (opens)', set: 'Set', two: '2 pieces', four: '4 pieces', day: 'day', first: 'Top pick', note: 'Sets are listed in the order worth farming (Horizon picks by class role). Stats and drop sources: game data via Purrwikimania.' },
};

export function SeasonSets({ cls, season = 2 }) {
  const { lang } = useLang();
  const t = T[lang] || T.en;
  const picks = PICKS[cls] || {};
  const seasons = Object.keys(picks).map(Number);
  const [s, setS] = useState(season);
  return (
    <div className='season-sets'>
      <div className='tab-list' role='tablist'>
        {seasons.map((n) => (
          <button key={n} type='button' role='tab' aria-selected={n === s} className={n === s ? 'on' : ''} onClick={() => setS(n)}>
            <span>S{n} · {KINGDOM[n]}</span>
          </button>
        ))}
      </div>
      <div className='table-wrap'>
        <table className='data-table'>
          <thead><tr><th>{t.dungeon}</th><th>{t.set}</th><th>{t.two}</th><th>{t.four}</th></tr></thead>
          <tbody>
            {(picks[s] || []).map((k, i) => {
              const [ss, d, name, two, v4, e4] = SETS[k];
              const [dn, day] = DG[ss][d];
              return (
                <tr key={k}>
                  <td>{dn} ({t.day} {day})</td>
                  <td><strong>{name}</strong>{i === 0 && <><br /><small className='muted'>{t.first}</small></>}</td>
                  <td>{two}</td>
                  <td>{lang === 'vi' ? v4 : e4}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className='muted'><small>{t.note}</small></p>
    </div>
  );
}
