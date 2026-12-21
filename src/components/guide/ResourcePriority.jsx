// Bảng ưu tiên của Guild Horizon: chơi gì, đào gì, mua gì. Chép từ bảng tính của guild.
// Hạng: S (ưu tiên hàng đầu) > A > B (có thể đầu tư) > C (không quan trọng) > D (không đụng vào).
// Hạng theo class ghi dạng [['S', 'duelist'], ['S', 'sorcerer']]; chuỗi đơn = mọi class.
import { Link } from 'react-router-dom';
import { useLang } from '../../i18n/index.jsx';

const TAB = '/guides/sword-x-staff-resources?tab=';
const CLS = {
  duelist: { vi: 'Duelist', en: 'Duelist' },
  knight: { vi: 'Knight', en: 'Knight' },
  sorcerer: { vi: 'Sorcerer', en: 'Sorcerer' },
  sage: { vi: 'Sage', en: 'Sage' },
};

const L = {
  vi: {
    intro: 'Bảng ưu tiên Guild Horizon dùng trong guild: mỗi ngày nên làm gì trước, đào gì, mua gì, đầu tư Fantomon và Aptitude thế nào. Các tab sau đi vào chi tiết từng phần.',
    legend: 'Cách đọc',
    ranks: [['S', 'Ưu tiên hàng đầu'], ['A', 'Ưu tiên hàng 2'], ['B', 'Có thể đầu tư'], ['C', 'Không quan trọng'], ['D', 'Không đụng vào']],
    colors: 'Hạng có màu là riêng cho class đó; hạng không màu là cho mọi class.',
    col: ['Mục', 'Hạng'],
    more: 'Chi tiết:',
  },
  en: {
    intro: 'The priority sheet Guild Horizon uses: what to do first each day, what to gather, what to buy, and how to invest in Fantomon and Aptitude. The following tabs go into each part in detail.',
    legend: 'How to read it',
    ranks: [['S', 'Top priority'], ['A', 'Second priority'], ['B', 'Worth investing'], ['C', 'Not important'], ['D', 'Do not touch']],
    colors: 'A coloured rank applies to that class only; an uncoloured rank applies to every class.',
    col: ['Item', 'Rank'],
    more: 'Details:',
  },
};

const GROUPS = [
  {
    id: 'activities', vi: 'Hoạt động chính', en: 'Main activities',
    link: ['dungeon', 'Daily Dungeon'],
    rows: [
      ['PB Hàng Ngày (Daily Dungeon)', 'Daily Dungeon', 'S'],
      ['Bậc Thang Ảo Ảnh (Fantasia Ascent)', 'Fantasia Ascent', 'C'],
      ['Khám Phá Bản Đồ (Map Exploration)', 'Map Exploration', 'S'],
      ['Hoạt Động Hàng Ngày (Daily Events)', 'Daily Events', 'A'],
      ['Thi Đấu (Competition)', 'Competition', 'B'],
      ['Bí Cảnh Nguyên Liệu (Material Realms)', 'Material Realms', 'S'],
      ['Sự Kiện Hàng Tuần (Weekly Events)', 'Weekly Events', 'A'],
    ],
  },
  {
    id: 'realms', vi: 'Bí Cảnh Nguyên Liệu (Material Realms)', en: 'Material Realms',
    link: ['dawnium', 'Dawnium'],
    rows: [
      ['Mỏ Sắt (Ironvein Pit)', 'Ironvein Pit', 'S'],
      ['Mỏ Vàng (Gilded Depths)', 'Gilded Depths', 'A'],
      ['Động Quái (Dread Hollow)', 'Dread Hollow', 'A'],
      ['Mỏ Cát (Dustfall Dune)', 'Dustfall Dune', 'S'],
    ],
    buys: true,
  },
  {
    id: 'stamina', vi: 'Thu thập bằng Thể lực (Stamina)', en: 'Gathering with Stamina',
    link: ['stamina', 'Stamina'],
    rows: [
      ['Vàng (Rolla): không nạp 1 xu thì nên đào vàng', 'Gold (Rolla): free-to-play players should mine gold', 'A'],
      ['Sắt (Raw Ore): hướng tới tổng kết mùa', 'Iron (Raw Ore): aim for the season-end summary', 'S'],
      ['Cát (Chrono Sand): tối đa lực chiến đầu mùa', 'Sand (Chrono Sand): max out Power early in the season', 'S'],
      ['Cầu quái (Battle Essence): bỏ', 'Monster orbs (Battle Essence): skip', 'D'],
    ],
  },
  {
    id: 'cart', vi: 'Xe Đẩy (Cart)', en: 'Cart',
    rows: [
      ['Vàng', 'Gold', 'A+'],
      ['Gỗ', 'Wood', 'S'],
      ['Đá', 'Stone', 'S'],
      ['Sắt', 'Iron', 'A'],
      ['Cầu quái', 'Monster orbs', 'B'],
      ['Cát', 'Sand', 'S'],
      ['Túi nguyên liệu', 'Material pouch', 'C'],
      ['Trang bị 2/h', 'Equipment 2/h', '-'],
    ],
  },
  {
    id: 'vendor', vi: 'Cửa Hàng Thương Nhân (Vendor Booth)', en: 'Vendor Booth',
    text: {
      vi: 'Chỉ mua đá và gỗ; các món khác thì giảm giá mới mua. Cầu quái thì bỏ qua.',
      en: 'Only buy Stone and Wood; buy anything else only when it is discounted. Skip monster orbs.',
    },
  },
  {
    id: 'guild-shop', vi: 'Cửa Hàng Guild', en: 'Guild Shop',
    text: {
      vi: 'Con giống (cây, cừu, gà) nuôi ở trang trại guild ra nguyên liệu Aptitude cho Fantomon: chọn loại hợp class của bạn.',
      en: 'Livestock (sprouts, sheep, chickens) raised on the guild farm produce Fantomon Aptitude materials: pick the kind that fits your class.',
    },
    rows: [
      ['Kết duyên (Bond Trinket)', 'Bond Trinket', 'S'],
      ['Vé skill xanh', 'Blue skill ticket', 'D'],
      ['Vé quay khác', 'Other draw tickets', 'D'],
      ['Vé relic (mua chỗ khác)', 'Relic ticket (buy it elsewhere)', 'D'],
      ['Cây (Resilient Sprout)', 'Resilient Sprout', [['S', 'sage']]],
      ['Cây bự (bản cao hơn)', 'Higher-tier sprout', [['S', 'sage']]],
      ['Cừu (Stone Sheep)', 'Stone Sheep', [['S', 'sorcerer'], ['S', 'duelist']]],
      ['Cừu bự (bản cao hơn)', 'Higher-tier sheep', [['S', 'sorcerer'], ['S', 'duelist']]],
      ['Gà (Steely Chicken)', 'Steely Chicken', [['S', 'knight']]],
      ['Gà bự (bản cao hơn)', 'Higher-tier chicken', [['S', 'knight']]],
      ['Con giống siêu bự', 'Top-tier livestock', 'S'],
      ['Con giống không giảm giá', 'Livestock at full price', 'B'],
    ],
  },
  {
    id: 'fantomon', vi: 'Fantomon', en: 'Fantomon',
    link: ['fantomon', 'Fantomon'],
    rows: [
      ['Fantomon chính (BUFF cơ bản 100%)', 'Main Fantomon (100% base buff)', 'S'],
      ['Fantomon phụ (BUFF cơ bản 50%)', 'Support Fantomons (50% base buff)', 'B'],
      ['Nhóm BUFF cơ bản 20%', 'The 20% base buff group', 'D'],
    ],
    note: {
      vi: 'Bảng này là thứ tự dồn Thiên Phú (Aptitude). Luôn dồn tài nguyên vào Fantomon cộng hưởng 100% trước.',
      en: 'This is the order for Aptitude. Always put resources into the 100% resonance Fantomon first.',
    },
  },
  {
    id: 'aptitude', vi: 'Thiên Phú (Aptitude)', en: 'Aptitude',
    link: ['fantomon', 'Fantomon'],
    rows: [
      ['Chỉ số hiếm', 'Rare stat', 'S'],
      ['HP', 'HP', [['S', 'sage']]],
      ['SPD', 'SPD', [['S', 'duelist'], ['S', 'sorcerer']]],
      ['ATK', 'ATK', [['S', 'duelist'], ['S', 'sorcerer']]],
      ['DEF', 'DEF', [['S', 'knight']]],
    ],
  },
  {
    id: 'packs', vi: 'Gói Cây Thần', en: 'Divine Tree packs',
    rows: [
      ['Gói Vòng Quay Cây Thần (₫26,000, giá trị 800%)', 'Divine Tree Wheel Pack (₫26,000, 800% value)', 'S'],
      ['Gói Thiện Cảm Cây Thần (₫130,000, 650%)', 'Divine Tree Affinity Pack (₫130,000, 650%)', 'C-'],
      ['Gói Gacha Cây Thần (₫390,000, 490%)', 'Divine Tree Gacha Pack (₫390,000, 490%)', 'A'],
      ['Gói Fantomon Cây Thần (₫789,000, 400%)', 'Divine Tree Fantomon Pack (₫789,000, 400%)', 'A'],
      ['Gói Cầu Nguyện Cây Thần 2 (₫1,300,000, 320%)', 'Divine Tree Prayer Pack 2 (₫1,300,000, 320%)', 'C'],
      ['Gói Fantomon Cây Thần 2 (₫2,649,000, 290%)', 'Divine Tree Fantomon Pack 2 (₫2,649,000, 290%)', 'C'],
    ],
  },
  {
    id: 'gem-shop', vi: 'Ngọc', en: 'Gems',
    link: ['gems', 'Gem'],
    rows: [
      ['Ngọc đỏ (Ruby): ATK', 'Ruby: ATK', [['A', 'sorcerer'], ['A', 'duelist']]],
      ['Ngọc đen (Obsidian): DMG Boost, nạp nhiều thì lấy', 'Obsidian: DMG Boost, for heavy spenders', 'S'],
      ['Ngọc tím (Amethyst): Crit', 'Amethyst: Crit', [['S', 'sorcerer'], ['S', 'duelist']]],
      ['Ngọc lục (Beryl): HP', 'Beryl: HP', [['A', 'knight'], ['S', 'sage']]],
      ['Ngọc lam (Sapphire): DEF', 'Sapphire: DEF', [['S', 'knight']]],
      ['Ngọc trắng (Moonstone): DMG RES, nạp nhiều thì lấy', 'Moonstone: DMG RES, for heavy spenders', 'S'],
      ['Ngọc vàng (Citrine): SPD', 'Citrine: SPD', [['S', 'sorcerer'], ['S', 'duelist']]],
      ['Ngọc cam (Amber): HP, hồi máu', 'Amber: HP, healing', [['S', 'sage']]],
    ],
    note: {
      vi: 'Không nạp 1 xu thì có gì chơi nấy, đừng mua ngọc.',
      en: 'If you never spend money, use whatever gems you get and do not buy them.',
    },
  },
];

// Số lượt mua công cụ mỗi ngày cho từng Realm (thứ tự: Sắt, Vàng, Quái, Cát).
const BUYS = [
  [{ vi: 'Không nạp 1 xu', en: 'Free to play' }, [2, 2, 2, 2]],
  [{ vi: 'Nạp vừa', en: 'Light spender' }, [4, 2, 4, 4]],
  [{ vi: 'Nạp nhiều', en: 'Heavy spender' }, [6, 6, 6, 6]],
  [{ vi: 'Có Danh hiệu Mùa (Season Title)', en: 'With a Season Title' }, ['8', '6', '8', '8+']],
];

function Rank({ r }) {
  if (typeof r === 'string') return <span className={'rk rk-' + r.replace('+', 'p').replace('-', 'm')}>{r}</span>;
  return <span className='rk-set'>{r.map(([x, c], i) => <span key={i} className={'rk rk-' + x + ' rk-c-' + c}>{x}</span>)}</span>;
}

function ClassNames({ r, lang }) {
  if (typeof r === 'string') return null;
  return <span className='rk-who'>{r.map(([, c]) => CLS[c][lang]).join(', ')}</span>;
}

export default function ResourcePriority() {
  const { lang } = useLang();
  const l = L[lang] || L.vi;
  const k = lang === 'vi' ? 'vi' : 'en';
  return (
    <>
      <p>{l.intro}</p>
      <div className='rk-legend'>
        <strong>{l.legend}:</strong>
        {l.ranks.map(([r, d]) => <span key={r}><Rank r={r} /> {d}</span>)}
        <span className='rk-colors'>
          {Object.keys(CLS).map((c) => <span key={c} className={'rk-dot rk-c-' + c}>{CLS[c][k]}</span>)}
        </span>
        <small className='muted'>{l.colors}</small>
      </div>

      {GROUPS.map((g) => (
        <section key={g.id}>
          <h2 id={g.id}>{g[k]}</h2>
          {g.rows && (
            <table className='data-table rk-table'>
              <thead><tr><th>{l.col[0]}</th><th>{l.col[1]}</th></tr></thead>
              <tbody>
                {g.rows.map((row) => (
                  <tr key={row[0]}>
                    <td>{k === 'vi' ? row[0] : row[1]}</td>
                    <td><Rank r={row[2]} /><ClassNames r={row[2]} lang={k} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {g.buys && (
            <>
              <h3 id='realm-buys'>{k === 'vi' ? 'Số lượt mua công cụ mỗi ngày' : 'Tool purchases per day'}</h3>
              <table className='data-table'>
                <thead>
                  <tr>
                    <th>{k === 'vi' ? 'Mức nạp' : 'Spending'}</th>
                    {g.rows.map((row) => <th key={row[1]}>{row[1]}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {BUYS.map(([who, n]) => (
                    <tr key={who.en}><td>{who[k]}</td>{n.map((x, i) => <td key={i} className='num'>{x}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {g.text && <p>{g.text[k]}</p>}
          {g.note && <p className='muted'>{g.note[k]}</p>}
          {g.link && <p className='muted'>{l.more} <Link to={TAB + g.link[0]}>{k === 'vi' ? 'tab ' + g.link[1] : 'the ' + g.link[1] + ' tab'}</Link>.</p>}
        </section>
      ))}
    </>
  );
}
