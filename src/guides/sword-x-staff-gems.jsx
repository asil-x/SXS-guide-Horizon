import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Gem: loại nào, lắp ở đâu, ghép thế nào',
  desc: '8 loại gem tính theo chỉ số gốc, ô lắp, số ô theo mùa, cách ghép T6 trở lên với Forge Energy, nguồn gem.',
  order: 4,
  short: 'Gem',
  category: 'guide',
  cover: 'tooltips/item_529.png',
  icon: 'tooltips/item_529.png',
  topic: 'gear',
};

const SLOTS = ['Main', 'Off-Hand', 'Helmet', 'Armor', 'Boots'];
const GEMS = [
  ['T10 Ruby', 'ATK', '18%', '136.7%', ['Main', 'Off-Hand', 'Boots']],
  ['T10 Sapphire', 'DEF', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Armor']],
  ['T10 Beryl', 'HP', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Armor']],
  ['T10 Citrine', 'SPD', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Boots']],
  ['T10 Obsidian', 'ATK + DMG Boost', '15.5% + 0.5%', '131.7% + 1%', ['Main', 'Off-Hand']],
  ['T10 Moonstone', 'DEF + DMG RES', '15.5% + 0.5%', '131.7% + 1%', ['Off-Hand', 'Armor']],
  ['T10 Amethyst', 'SPD + Crit Rate', '15.5% + 1%', '131.7% + 2%', ['Main', 'Off-Hand', 'Boots']],
  ['T10 Amber', 'HP + Healing Boost', '15.5% + 2%', '131.7% + 4%', ['Off-Hand', 'Helmet', 'Boots']],
];
const COMBINE = [
  ['T6', 'T5 + T5', '100%', '–'],
  ['T7', 'T6 + T5', '36%', '2'],
  ['T8', 'T7 + T5', '18%', '5'],
  ['T9', 'T8 + T5', '8%', '11'],
  ['T10', 'T9 + T5', '4%', '23'],
  ['T11', 'T10 + T10', '100%', '–'],
  ['T12', 'T11 + T10', '36%', '2'],
  ['T13', 'T12 + T10', '32%', '3'],
  ['T14', 'T13 + T10', '24%', '5'],
  ['T15', 'T14 + T10', '15%', '8'],
];
const COST = [['T6', '2'], ['T7', '4'], ['T8', '8'], ['T9', '16'], ['T10', '31'], ['T11', '63'], ['T12', '127']];

export default function Page() {
  return (
    <>
      <p>Gem lắp vào ô trang bị để cộng thêm chỉ số. Điều quan trọng nhất cần biết: gem cộng <strong>% của chỉ số gốc</strong> (phần đến từ level, bậc và class, chưa tính trang bị), không phải % tổng chỉ số. Vì vậy gem mạnh dần khi bạn lên level, và cách so gem khác với so dòng trên đồ.</p>
      <ul>
        <li>Gem mở từ <strong>Lv 100</strong>.</li>
        <li>Mỗi món có tối đa 5 ô, mở ở mức cường hoá +1, +130, +160, +190. <strong>Mùa quyết định bạn dùng được mấy ô</strong>: Season 1 dùng 1 ô, Season 2 dùng 2, Season 3 dùng 3, Season 4–6 dùng 4. Season 1–4 ghép được tới T12, Season 5–6 tới T13.</li>
        <li>Gem dùng chung mọi mùa. Khi thay đồ, tháo gem từ đồ cũ lắp sang đồ mới.</li>
      </ul>

      <hr />

      <h2 id="types">8 loại gem</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Gem</th><th>Chỉ số</th><th className="num">T5</th><th className="num">T10</th>{SLOTS.map((s) => <th key={s} style={{ textAlign: 'center' }}>{s}</th>)}</tr></thead>
          <tbody>
            {GEMS.map(([name, stat, t5, t10, slots]) => (
              <tr key={name}>
                <td><Tip>{name}</Tip></td><td>{stat}</td><td className="num">{t5}</td><td className="num">{t10}</td>
                {SLOTS.map((s) => <td key={s} style={{ textAlign: 'center' }} className={slots.includes(s) ? '' : 'muted'}>{slots.includes(s) ? '✓' : '–'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">Phần trăm đầu là % chỉ số gốc; phần sau của gem 2 chỉ số là % cộng thẳng (DMG Boost, Crit Rate…). Vũ khí phụ (Off-Hand) nhận mọi loại gem.</p>

      <h3 id="single-or-dual">Gem 1 chỉ số hay 2 chỉ số</h3>
      <p>Ở cùng bậc, gem 1 chỉ số cho nhiều hơn 5% chỉ số gốc (T10 Ruby 136.7% ATK gốc, T10 Obsidian 131.7% + 1% DMG Boost). Nghe thì gem 1 chỉ số lời, nhưng thực tế <strong>gem 2 chỉ số gần như luôn tốt hơn</strong>:</p>
      <ul>
        <li>Chỉ số gốc chỉ là phần nhỏ trong tổng chỉ số khi đã có đồ. Một Templar top ở Lv 156 có 1.76 triệu ATK, trong khi ATK gốc theo level ở Lv 156 chỉ khoảng 36,000. Phần 5% chỉ số gốc chênh lệch chỉ đáng khoảng 0.1–0.3% tổng ATK.</li>
        <li>Phần thứ hai của gem 2 chỉ số cộng thẳng: +1% DMG Boost là khoảng +0.6% sát thương, +2% Crit Rate là khoảng +1% sát thương, +1% DMG RES giảm thẳng sát thương nhận.</li>
        <li>Gem 1 chỉ số chỉ đáng dùng ở ô mà gem 2 chỉ số phù hợp không lắp được, hoặc ở đầu game khi đồ còn yếu.</li>
      </ul>

      <h3 id="by-role">Gợi ý lắp theo vai trò</h3>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Ô</th><th>DPS (Duelist, Sorcerer, Sage Erosion)</th><th>Tank (Knight)</th><th>Healer (Sage)</th></tr></thead>
          <tbody>
            <tr><td>Main</td><td>Obsidian</td><td>Amethyst (SPD để Taunt sớm) hoặc Obsidian</td><td>Obsidian hoặc Amethyst</td></tr>
            <tr><td>Off-Hand</td><td>Obsidian hoặc Amethyst</td><td>Moonstone</td><td>Amber</td></tr>
            <tr><td>Helmet</td><td>Citrine</td><td>Beryl hoặc Sapphire</td><td>Amber</td></tr>
            <tr><td>Armor</td><td>Moonstone (đỡ mỏng)</td><td>Moonstone</td><td>Beryl hoặc Moonstone</td></tr>
            <tr><td>Boots</td><td>Amethyst</td><td>Citrine hoặc Amethyst</td><td>Amber</td></tr>
          </tbody>
        </table>
      </div>
      <p>Mũ không nhận gem tấn công nào, nên DPS lắp Citrine (SPD) ở đó. Chi tiết theo build có trong bài từng class: <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>, <Link to="/guides/sword-x-staff-how-to-play-knight">Knight</Link>, <Link to="/guides/sword-x-staff-how-to-play-sorcerer">Sorcerer</Link>, <Link to="/guides/sword-x-staff-how-to-play-sage">Sage</Link>.</p>

      <hr />

      <h2 id="combining">Ghép gem</h2>
      <h3 id="t1-t5">T1 đến T5: Alchemy Pot, miễn phí, không bao giờ trượt</h3>
      <p>3 T1 → T2, 3 T2 → T3, 2 T3 → T4, 2 T4 → T5. Một viên T5 tốn 36 viên T1.</p>

      <h3 id="t6-up">T6 trở lên: Gem-Smith ở Cinder Ridge</h3>
      <p>Mỗi lần ghép dùng <strong>1 viên bậc dưới cùng loại + 1 viên phụ</strong> (T5 cho tới T10, T10 từ T11 trở đi). <strong>Trượt chỉ mất viên phụ</strong>, viên chính được giữ.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Ra</th><th>Công thức</th><th className="num">Tỉ lệ</th><th className="num">Chắc chắn sau số lần trượt</th></tr></thead>
          <tbody>{COMBINE.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td className="num">{r[2]}</td><td className="num">{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <Alert type="blue" title="Forge Energy">
        <p>Mỗi lần trượt ở một bậc cộng 1 nấc Forge Energy cho bậc đó (dùng chung cho mọi loại gem). Đầy năng lượng thì lần ghép sau chắc chắn thành công, thành công thì năng lượng về 0. Vì năng lượng dùng chung, khi đang có năng lượng gần đầy ở một bậc, hãy ghép đúng loại gem bạn cần nhất.</p>
        <p className="muted"><small>Game có một đoạn kịch bản riêng cho 3 lần đầu một tài khoản trượt khi năng lượng đầy (kèm gem đền bù), nên vài lần đầu có thể chưa chắc chắn như mô tả.</small></p>
      </Alert>
      <p>Số viên T5 cần trung bình để có một viên mỗi bậc (bắt đầu từ 1 viên T5, đã tính bảo đảm của Forge Energy):</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr>{COST.map((c) => <th key={c[0]} className="num">{c[0]}</th>)}</tr></thead>
          <tbody><tr>{COST.map((c) => <td key={c[0]} className="num">{c[1]} T5</td>)}</tr></tbody>
        </table>
      </div>
      <ul>
        <li>T10 tốn khoảng <strong>31 viên T5</strong> (khoảng 1,130 viên T1). Mục tiêu hợp lý: T10 cho các ô quan trọng nhất trước (Obsidian ở vũ khí chính, Amethyst ở giày).</li>
        <li>T11 tốn khoảng 63 T5, T12 khoảng 127 T5. Chỉ đẩy lên T11–T12 cho gem đáng nhất khi các ô khác đã có T10.</li>
        <li>Ghép nhiều T5 trước rồi mới lên bậc cao: T5 không bao giờ trượt và là nguyên liệu cho mọi bậc từ T6 đến T10.</li>
      </ul>

      <hr />

      <h2 id="sources">Kiếm gem ở đâu</h2>
      <ul>
        <li><strong>Mỏ gem</strong> trên bản đồ các kingdom: T1 và T2, có giới hạn mỗi ngày. Nhớ khai thác đều.</li>
        <li><strong>Split Mirage</strong> (mở ở Lv 116): mỗi ngày thưởng gem theo wave cao nhất bạn qua được.</li>
        <li><strong>Random Gem Box</strong> T1–T5: Beryl, Citrine, Ruby, Sapphire mỗi loại 17.5%; Amber, Amethyst, Moonstone, Obsidian mỗi loại 7.5%. Gem 2 chỉ số hiếm hơn hẳn, nên đừng phí chúng ở ô chỉ cần gem 1 chỉ số.</li>
        <li><strong>Dungeon, màn chơi, nhiệm vụ</strong>: chỉ số Gem Drop có tác dụng ở đây. <strong>Astral Pact</strong> cho +5% Gem Drop mỗi chu kỳ 8 mốc (xem <Link to="/guides/sword-x-staff-season-primostar">Season & Primostar</Link>).</li>
        <li>Gói gem trong shop.</li>
      </ul>

      <hr />

      <p className="muted"><small>Nguồn số liệu: chỉ số từng bậc, ô lắp, số ô theo mùa, công thức ghép, tỉ lệ, Forge Energy và tỉ lệ hộp gem từ dữ liệu game trên Purrwikimania; ví dụ ATK lấy từ bảng xếp hạng Holy Radiance. Cập nhật 12/2026.</small></p>
    </>
  );
}
