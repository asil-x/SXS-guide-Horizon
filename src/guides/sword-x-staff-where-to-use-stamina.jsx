import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Dùng Stamina vào đâu',
  desc: 'Mỗi ngày có bao nhiêu Stamina, mỗi node cho gì, quy ra công cụ Realm, nên đào gì theo giai đoạn, Grand Ore Mine và giới hạn thu thập.',
  order: 7,
  category: 'guide',
  cover: 'guides/stamina-usage.webp',
  icon: 'tooltips/Money_57_Tili.png',
  topic: 'economy',
};

const NODES = [
  ['Raw Ore', '12 × (8–12) ≈ 120', '1,200', '2,280', '~1.35 nhát Iron Hammer'],
  ['Chrono Sand', '10 × (8–12) ≈ 100', '1,000', '1,900', '~1.3 nhát Sand Shovel'],
  ['Rolla', '12 × (80–120) ≈ 1,200', '12,000', '22,800', '~1.35 nhát Gold Pickaxe'],
  ['Quái (Battle Essence)', '150', '1,500', '2,850', '~1.35 nhát Worn Knuckles'],
];

export default function Page() {
  return (
    <>
      <p><Tip>Stamina</Tip> dùng để đào node và đánh quái trên bản đồ thế giới (Blessed Lands), <strong>5 Stamina mỗi lần</strong>. Nó ra cùng bốn loại tài nguyên với Material Realm, nên thực chất là một lượng công cụ Realm miễn phí mỗi ngày.</p>

      <h2 id="income">Mỗi ngày có bao nhiêu</h2>
      <ul>
        <li>Tự hồi 5 mỗi giờ (120 một ngày), tối đa 300. Đầy sau 60 giờ, nên bỏ một ngày không sao nhưng để quá 2 ngày rưỡi là phí.</li>
        <li>Lượt tăng tốc AFK 2 giờ miễn phí mỗi ngày: +10.</li>
        <li>Fantasia Ascent và Vista Dispatch (mở ở Season 3): tổng 40 một ngày.</li>
        <li>Mỗi <Tip>Temporal Crystal</Tip> cho thêm 2 giờ Stamina (+10), cùng lúc với 2 giờ Giường và Xe hàng.</li>
      </ul>
      <p>Tổng cộng khoảng 150–170 một ngày, tức <strong>30–34 node</strong>. Nhiệm vụ ngày "tiêu 30 Stamina" còn đổi được 5 <Tip>Worn Knuckles</Tip>.</p>

      <hr />

      <h2 id="nodes">Mỗi node cho gì</h2>
      <p>Mọi node nhân với hệ số bậc của bạn, giống Material Realm (Champion I là ×10, Master I là ×19).</p>
      <table className="data-table">
        <thead>
          <tr><th>Node</th><th>Gốc (×1)</th><th>Champion I</th><th>Master I</th><th>Tương đương</th></tr>
        </thead>
        <tbody>
          {NODES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Một node 5 Stamina bằng khoảng 1.3–1.4 nhát công cụ cùng loại, và tỉ lệ này gần như nhau cho cả bốn loại. 34 node một ngày xấp xỉ 45 công cụ, nhiều hơn cả việc mua 2 lượt rẻ của cả 4 loại công cụ (40 công cụ, 480 <Tip>Dawnium</Tip>; xem <Link to="/guides/sword-x-staff-where-to-spend-dawnium">bài Dawnium</Link>).</p>

      <Alert type="gold" title="Hệ quả">
        <p>Vì node loại nào cũng đáng giá như nhau tính theo công cụ, câu hỏi chỉ còn là <strong>bạn đang thiếu thứ gì nhất</strong>. Dùng Stamina vá chỗ thiếu, còn Dawnium mua công cụ đều cả bốn loại.</p>
      </Alert>

      <hr />

      <h2 id="what-to-farm">Nên đào gì</h2>
      <h3 id="early">Trước mùa và đầu game: Rolla</h3>
      <p><Tip>Rolla</Tip> dùng ở khắp nơi: cường hoá, thăng cấp trang bị, mua đồ. Tab General của Vendor Booth bán <Tip>Raw Ore</Tip>, <Tip>Chrono Sand</Tip>, <Tip>Battle Essence</Tip> và <Tip>Basic Treats</Tip> bằng Rolla (mỗi danh sách giảm ngẫu nhiên 0–40%, làm mới cũng tốn Rolla). Nên có Rolla là đổi được sang mọi thứ khác, chỉ đắt hơn đào thẳng.</p>

      <h3 id="season">Trong mùa: theo Season Level bạn đang nhắm</h3>
      <ul>
        <li><strong>Cổ vật:</strong> mỗi Season Level của cổ vật cần cả <Tip>Chrono Sand</Tip> lẫn Rolla. Ở Season 2, cấp mùa đầu tiên (cổ vật 13 → 14) cần 33,750 Chrono Sand và 60,750 Rolla. Ở Champion I một node Sand cho 1,000, nên một cấp cần khoảng 34 node, tức cả ngày Stamina.</li>
        <li><strong>Trang bị:</strong> <Tip>Raw Ore</Tip> cho cường hoá.</li>
        <li><strong>Skill:</strong> đánh quái lấy <Tip>Battle Essence</Tip>.</li>
      </ul>
      <p>Tính theo Primostar cuối mùa (Season 2): mỗi cấp Season Level cổ vật được 33 điểm, trang bị 18, Fantomon 8, skill 7 (cấp nhân vật 100). Muốn biết thứ nào đáng nhất với tài khoản của bạn, dùng <Link to="/guides/sword-x-staff-season-primostar">bài Season & Primostar</Link>.</p>

      <hr />

      <h2 id="grand-ore-mine">Grand Ore Mine</h2>
      <p>Trong lúc đào, đôi khi một Grand Ore Mine cùng loại hiện ra và cho gấp đôi một node thường. Purrwikimania ước tính khoảng 5% mỗi node, và game có cơ chế bảo đảm (nếu tính theo Stamina thì ít nhất mỗi 15 node có một mỏ).</p>
      <p>Người tìm thấy có thể chia sẻ lời mời lên kênh chat. Mỗi người có <strong>50 lượt đào thêm mỗi tuần</strong> dành riêng cho các Grand Ore Mine được mời. Vào guild năng chia sẻ và bấm lời mời cho đủ 50 lượt mỗi tuần là tài nguyên miễn phí.</p>

      <hr />

      <h2 id="gathering">Thu thập trên bản đồ: giới hạn mỗi ngày</h2>
      <p>Ngoài node Stamina, mỗi vương quốc còn có điểm thu thập hồi lại theo thời gian, chia sẻ với người chơi khác trên cùng bản đồ:</p>
      <table className="data-table">
        <thead>
          <tr><th>Loại</th><th>Mỗi ngày</th><th>Cho</th></tr>
        </thead>
        <tbody>
          <tr><td>Mỏ gem (từ Loong Haven)</td><td>5</td><td>T1 gem; lần đầu ở mỏ lớn có thể ra T2</td></tr>
          <tr><td>Refined Ore</td><td>4</td><td>110–130 <Tip>Refined Ore</Tip></td></tr>
          <tr><td>Nguyên liệu Rare</td><td>20</td><td>Món ăn tăng chỉ số tạm thời</td></tr>
          <tr><td>Nguyên liệu Epic</td><td>10</td><td>Món ăn tăng chỉ số vĩnh viễn</td></tr>
          <tr><td>Nguyên liệu Legendary</td><td>5</td><td>Món ăn tăng chỉ số vĩnh viễn</td></tr>
        </tbody>
      </table>
      <p>Gem không theo mùa (xem <Link to="/guides/sword-x-staff-gems">bài Gem</Link>), còn nguyên liệu Epic và Legendary cho chỉ số vĩnh viễn, nên lấy đủ giới hạn mỗi ngày nếu có thời gian. Thứ không dùng thì bán ở nhà đấu giá lấy Dawnium.</p>

      <hr />

      <h2 id="auto">Cài auto</h2>
      <p>Lần đầu tự bấm vào một node, nút auto sẽ hiện phía trên khung chat. Nút này cho chọn tiêu bao nhiêu Stamina cho loại tài nguyên đó, rồi nhân vật tự đi đào.</p>

      <p className="muted">Nguồn: số liệu Stamina, node, Vendor Booth và bản đồ thu thập đọc từ dữ liệu game qua Purrwikimania (Primostar planner, Material Realms, Gathering map).</p>
    </>
  );
}
