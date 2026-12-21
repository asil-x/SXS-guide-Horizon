import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Món ăn: chỉ số vĩnh viễn và buff',
  desc: 'Hơn 60 món cho chỉ số vĩnh viễn mỗi lần ăn. Mức giảm theo số lần ăn, vì sao nên ăn nhiều món khác nhau, món Season 2, buff theo chế độ và món hồi máu.',
  order: 12,
  category: 'guide',
  cover: 'guides/food-guide.webp',
  icon: 'tooltips/item_7000.png',
  topic: 'stats',
};

const TOTALS = [
  ['+1% (Epic)', '10%', '20%', '24%'],
  ['+1.5% (Legendary)', '15%', '30%', '36%'],
  ['+3% (Mythic)', '30%', '60%', '72%'],
  ['+7% (Mythic)', '70%', '140%', '168%'],
];

const S2 = [
  ['Golden Dumplings', 'Mythic', '+7% SPD', 'Terrain Quest: ATK +40%, DMG Boost +40%', 'Golden Ganoderma ×16, Tidal Octopus ×4, Mustard Greens ×2, Exquisite Meat ×1'],
  ['Surf & Turf Hotpot', 'Mythic', '+3% SPD', 'Terrain Quest: DMG RES +40%', 'Golden Ganoderma ×6, Archclaw Crab ×4, Exquisite Meat ×1'],
  ['Victory Feast', 'Legendary', '+1.5% DEF', 'Terrain Quest: DEF +30%', "Giant Claws ×5, Devil's Chili ×5, Prime Meat ×2"],
  ['Crispy Gold', 'Legendary', '+1.5% DEF', 'Daily Dungeon: Crit +30% (1 lượt)', 'Prime Bamboo Shoot ×5, Giant Claws ×5, Prime Meat ×2'],
  ['Braised Meat & Tender Bamboo', 'Epic', '+1% ATK', 'Daily Dungeon: ATK +20% (1 lượt)', 'Bamboo Shoot ×10, Tender Meat ×2'],
  ['Honeyed Bean Cake', 'Epic', '+1% HP', 'Daily Dungeon: DMG Boost +20% (1 lượt)', 'Crunchy Beans ×5, Honey ×5'],
  ['Braised Meatballs', 'Epic', '+1% ATK', 'Fantasia Ascent, Bond Odyssey: ATK +20% (2 trận)', 'Chili Pepper ×10, Tender Meat ×2'],
  ['Soy-Braised Meat', 'Epic', '+1% HP', 'Fantasia Ascent, Bond Odyssey: HP +20% (2 trận)', 'Crunchy Beans ×10, Sugar ×2, Tender Meat ×2'],
];

const DUNGEON = [
  ['Rounberry Wine', 'Verdantglade', 'SPD +20%', '+1% SPD'],
  ['Solar Halo', 'Cinder Ridge', 'Healing Boost +30%', '+1.5% SPD'],
  ["Ocean's Bounty Platter", 'Aqualis', 'Block Rate +20%', '+1% HP'],
  ['Braised Meat & Tender Bamboo', 'Loong Haven', 'ATK +20%', '+1% ATK'],
  ['Honeyed Bean Cake', 'Loong Haven', 'DMG Boost +20%', '+1% HP'],
  ['Crispy Gold', 'Loong Haven', 'Crit +30%', '+1.5% DEF'],
];

const RECOVERY = [
  ['Verdantglade', 'Green Riceball', '1,000'],
  ['Cinder Ridge', 'Chargrilled Mushroom', '5,000'],
  ['Aqualis (Season 1)', 'Verdant Dew', '15,000'],
  ['Loong Haven (Season 2)', "Shepherd's Purse Pancake", '45,000'],
  ['Aethyris (Season 3)', 'Starlight Bread', '135,000'],
  ['Harpadia (Season 4)', 'Milky Popcorn', '400,000'],
  ['Ignis (Season 5)', 'Vanilla Cream Bun', '1,200,000'],
];

export default function Page() {
  return (
    <>
      <p>Món ăn có ba công dụng: hồi máu, buff tạm thời trong một số chế độ, và quan trọng nhất là <strong>chỉ số vĩnh viễn mỗi lần ăn</strong>. Hơn 60 món có phần vĩnh viễn này, và cách ăn quyết định bạn nhận được bao nhiêu.</p>

      <hr />

      <h2 id="permanent">Chỉ số vĩnh viễn</h2>
      <p>Mỗi món có chỉ số vĩnh viễn cho một lượng cố định mỗi lần ăn, theo độ hiếm: Epic +1%, Legendary +1.5%, Mythic +3% hoặc +7% (ATK, DEF, HP hoặc SPD tuỳ món). Lượng này giảm theo số lần bạn đã ăn <strong>chính món đó</strong>:</p>
      <table className="data-table">
        <thead>
          <tr><th>Lần ăn món đó</th><th>Hiệu quả</th></tr>
        </thead>
        <tbody>
          <tr><td>1–10</td><td>100%</td></tr>
          <tr><td>11–30</td><td>50%</td></tr>
          <tr><td>31–50</td><td>20%</td></tr>
          <tr><td>51+</td><td>5%</td></tr>
        </tbody>
      </table>
      <p>Cộng dồn lại, mỗi món cho tổng cộng:</p>
      <table className="data-table">
        <thead>
          <tr><th>Mỗi lần ăn</th><th>Sau 10 lần</th><th>Sau 30 lần</th><th>Sau 50 lần</th></tr>
        </thead>
        <tbody>
          {TOTALS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>

      <Alert type="gold" title="Ăn nhiều món khác nhau, mỗi món 10 lần trước">
        <p>Mức giảm tính riêng cho từng món. Lần ăn thứ 11 của một món chỉ bằng nửa lần đầu của món khác. Ví dụ với 40 lần ăn món +1% ATK: ăn 1 món 40 lần được 22%, còn ăn 4 món khác nhau mỗi món 10 lần được 40%.</p>
        <p>Thứ tự tốt nhất: đưa mọi món bạn có công thức lên 10 lần, rồi mới lên 30, rồi 50.</p>
      </Alert>

      <p>Chọn chỉ số theo vai trò: DPS ưu tiên ATK, tank ưu tiên DEF và HP. SPD có ích cho mọi class vì quyết định ai ra đòn trước (xem phần SPD trong bài hướng dẫn từng class, ví dụ <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>). Món Epic dùng nguyên liệu rẻ nên là chỗ dễ lấy 10 lần đầu nhất.</p>

      <h3 id="season-2">Món Season 2 (Loong Haven)</h3>
      <table className="data-table">
        <thead>
          <tr><th>Món</th><th>Độ hiếm</th><th>Vĩnh viễn mỗi lần</th><th>Buff tạm</th><th>Nguyên liệu</th></tr>
        </thead>
        <tbody>
          {S2.map((r) => <tr key={r[0]}><td><strong>{r[0]}</strong></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>)}
        </tbody>
      </table>
      <p>Mỗi món cần học từ cuộn công thức tương ứng (ví dụ <Tip>Recipe: Golden Dumplings</Tip>). <Tip>Bamboo Shoot</Tip>, <Tip>Beans</Tip> và <Tip>Giant Claws</Tip> lấy từ điểm thu thập ở Loong Haven; bản tốt hơn (<Tip>Prime Bamboo Shoot</Tip>, <Tip>Crunchy Beans</Tip>, <Tip>Archclaw Crab</Tip>) ra với tỉ lệ 30%.</p>

      <hr />

      <h2 id="temporary">Buff tạm thời</h2>
      <p>Mỗi món buff chỉ có tác dụng ở chế độ ghi trên món: Terrain Quest, Daily Dungeon, Fantasia Ascent, Bond Odyssey, Crucible of Hieromon, Raid: Chaos Tyrant, Split Mirage… Ăn ngay trước khi vào đúng chế độ để không phí phần buff. Món có chỉ số vĩnh viễn thì vẫn cộng phần vĩnh viễn như bình thường.</p>
      <p>Món cho Daily Dungeon đáng để dành cho lần đánh khó (lấy hạng S hoặc mở độ khó mới). Một lượt buff kéo dài cả 1 lần vào dungeon:</p>
      <table className="data-table">
        <thead>
          <tr><th>Món</th><th>Vương quốc</th><th>Buff trong dungeon</th><th>Vĩnh viễn</th></tr>
        </thead>
        <tbody>
          {DUNGEON.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Chi tiết về dungeon ở <Link to="/guides/sword-x-staff-resources?tab=dungeon">bài Daily Dungeon</Link>.</p>

      <hr />

      <h2 id="recovery">Món hồi máu</h2>
      <p>Mỗi vương quốc mở một món hồi máu, một lần nấu ra 50 phần, hồi 8% HP cộng một lượng cố định. Món mới hồi nhiều hơn hẳn, nên luôn nấu món của vương quốc mới nhất:</p>
      <table className="data-table">
        <thead>
          <tr><th>Vương quốc</th><th>Món</th><th>Hồi thêm</th></tr>
        </thead>
        <tbody>
          {RECOVERY.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>8% + {r[2]} HP</td></tr>)}
        </tbody>
      </table>
      <p>Món của Loong Haven cần <Tip>Salt</Tip> ×2 và <Tip>Mustard Greens</Tip> ×4. Món hồi máu ăn được ở trại nghỉ trong dungeon để vào trận trùm đầy máu.</p>

      <hr />

      <h2 id="ingredients">Nguyên liệu và công thức</h2>
      <ul>
        <li><strong>Thu thập trên bản đồ</strong>, mỗi ngày tối đa 20 nguyên liệu Rare, 10 Epic, 5 Legendary. Mỗi vương quốc có ba loại riêng (xem <Link to="/guides/sword-x-staff-resources?tab=stamina">bài Stamina</Link>). Nguyên liệu Epic và Legendary là thứ nấu ra món vĩnh viễn, nên lấy đủ mỗi ngày.</li>
        <li><strong>Công thức</strong>: shop Arena, phần thưởng Guild Clash, nhà đấu giá (bằng <Tip>Luminium</Tip>), và shop nấu ăn của <Tip>Mysterious Merchant</Tip> (10% số lần gặp; bán một món hoặc công thức kèm hai nguyên liệu).</li>
        <li><strong>Nguyên liệu món Mythic</strong> (như <Tip>Golden Ganoderma</Tip>, <Tip>Archclaw Crab</Tip> của Loong Haven) có trong shop nấu ăn của Mysterious Merchant, giá 27–40 Dawnium sau giảm giá.</li>
        <li><strong>Món nấu sẵn</strong> cũng bán ở nhà đấu giá. Món sự kiện (như Gilded Mooncake +3% ATK) chỉ có trong thời gian sự kiện.</li>
      </ul>

      <p className="muted">Nguồn: công thức, hiệu ứng, mức giảm và giới hạn thu thập đọc từ dữ liệu game qua Purrwikimania (Cookbook, Gathering map).</p>
    </>
  );
}
