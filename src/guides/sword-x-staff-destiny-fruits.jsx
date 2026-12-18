import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Destiny Fruit: dùng sao cho đáng',
  desc: 'Mỗi quả ra gì, bảo hiểm sau bao nhiêu lần, 200 quả kỳ vọng được gì, đứng ở đâu để lấy cổ vật, token, và vì sao để dành cho Lucky Bingo.',
  order: 10,
  category: 'guide',
  cover: 'guides/destiny-exploration.webp',
  icon: 'tooltips/item_115.png',
  topic: 'explore',
};

const PER200 = [
  ['Nguyên liệu thường (Wood, Stone, Rolla, Raw Ore, Chrono Sand, Basic Treats)', '146'],
  ['Rare Chest', '20'],
  ['Dawnium', '12'],
  ['Regular Blessing Card', '4'],
  ['Cổ vật Rare', '3.2'],
  ['Epic Chest', '3.2'],
  ['Molly', '3'],
  ['Mysterious Merchant', '3'],
  ['Challenge Letter', '2.2'],
  ['Cổ vật Epic', '1'],
  ['Elite Bounty Scroll', '1'],
  ['Legendary Chest', '0.6'],
  ['Cổ vật Legendary', '0.3'],
];

export default function Page() {
  return (
    <>
      <p>Mỗi lần dùng <Tip>Destiny Fruit</Tip> (Destiny Exploration) tốn 1 quả và làm hiện ra một thứ gần bạn trên bản đồ: nguyên liệu, rương, cổ vật, thương nhân, giấy truy nã, hiếm hơn là Lost Goddess Statue. Game quay độ hiếm trước, rồi chọn một thứ trong độ hiếm đó. Mỗi lần dùng tối đa 10 quả, mỗi quả quay riêng.</p>
      <p>Bảng tỉ lệ đầy đủ ở trang <Link to="/db/destiny-fruit">Tỉ lệ rơi Destiny Fruit</Link>.</p>

      <hr />

      <h2 id="what-you-get">200 quả thì được gì</h2>
      <p>73% số lần ra nguyên liệu thường. Kỳ vọng với 200 quả vào ngày thường:</p>
      <table className="data-table">
        <thead>
          <tr><th>Kết quả</th><th>Trung bình / 200 quả</th></tr>
        </thead>
        <tbody>
          {PER200.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <p>Phần đáng giá nhất không nằm ở nguyên liệu mà ở <strong>thương nhân</strong> (mỗi người 1.5%, khoảng 3 lần mỗi 200 quả) và <strong>cổ vật</strong>. Mọi món của thương nhân đều giảm giá 20–90% (xem <Link to="/guides/sword-x-staff-where-to-spend-dawnium">bài Dawnium</Link>), nên dùng quả khi đang hết Dawnium là phí.</p>

      <h3 id="pity">Bảo hiểm</h3>
      <table className="data-table">
        <thead>
          <tr><th>Độ hiếm</th><th>Tỉ lệ mỗi quả</th><th>Chắc chắn ra sau</th></tr>
        </thead>
        <tbody>
          <tr><td>Legendary (gồm cả Molly, Mysterious Merchant)</td><td>5.05%</td><td>110 quả</td></tr>
          <tr><td>Mythic</td><td>0.23%</td><td>2,000 quả</td></tr>
          <tr><td>Immortal (Lost Goddess Statue)</td><td>0.01%</td><td>20,000 quả</td></tr>
        </tbody>
      </table>
      <p>Bảo hiểm tính theo độ hiếm chứ không theo món, nên bảo hiểm Legendary có thể là bất kỳ kết quả Legendary nào. Với tỉ lệ 5%, trung bình cứ 20 quả đã có một kết quả Legendary, nên mốc 110 hầu như không bao giờ chạm. Lần khám phá đầu tiên của tài khoản luôn ra Epic Chest.</p>

      <hr />

      <h2 id="relics">Lấy cổ vật: đứng đúng vương quốc</h2>
      <p>Cổ vật rơi từ <strong>bộ cổ vật của vương quốc bạn đang đứng</strong> (Goddess Statue ở đó cho xem danh sách). Muốn hoàn thành bộ nào thì sang vương quốc đó rồi mới dùng quả.</p>
      <Alert type="blue" title="Game chỉ đường cho bạn">
        <p>Vào bộ sưu tập, bấm vào cổ vật còn thiếu, game sẽ cho biết nó rơi ở đâu.</p>
      </Alert>
      <p>Tỉ lệ cổ vật mỗi quả: Rare 1.6%, Epic 0.5%, Legendary 0.15%, Mythic 0.03%. Quả hợp nhất cho việc lấp bộ Rare và Epic; cổ vật Legendary trở lên thì rút ở gacha cổ vật hoặc mua của Mysterious Merchant sẽ chắc hơn.</p>

      <hr />

      <h2 id="tokens">Token</h2>
      <p>Dùng một token cùng 1 quả thì lần khám phá đó chắc chắn ra kết quả của token: <strong>Molly's Token</strong>, <strong>Mysterious Merchant's Token</strong>, token truy nã Elite và Boss, Challenger's Token, Lost Goddess Statue's Token. Giấy truy nã và thử thách gắn với khu vực, vương quốc bạn đang đứng, nên dùng token ở nơi bạn muốn đánh. Dùng token thương nhân khi có sẵn Dawnium.</p>

      <hr />

      <h2 id="when-to-use">Khi nào nên dùng</h2>
      <ol>
        <li><strong>Hằng ngày:</strong> chỉ dùng đủ cho nhiệm vụ.</li>
        <li><strong>Phần còn lại để dành cho sự kiện.</strong> Nhiều sự kiện lặp lại có nhiệm vụ tiêu Destiny Fruit, tổng cộng thường 200–300 quả. Quả chỉ được tính khi tiêu lúc sự kiện đang chạy.</li>
      </ol>
      <p>Trong lúc có sự kiện, game thêm một tầng phần thưởng sự kiện (5.66%, tối đa 20 phần mỗi sự kiện) và mọi tỉ lệ khác giảm nhẹ (khoảng 6%). Không đáng kể, nên cứ dồn quả vào sự kiện.</p>

      <h3 id="lucky-bingo">Lucky Bingo</h3>
      <p>Lucky Bingo là sự kiện phụ chạy song song với sự kiện chính. Bạn quay bảng Bingo bằng <Tip>Bingo Ticket</Tip> kiếm từ nhiệm vụ của sự kiện, và hoàn thành các hàng trên bảng để nhận thêm phần thưởng.</p>
      <ul>
        <li>Trong các nhiệm vụ thường có <strong>tiêu Destiny Fruit</strong> theo nhiều mốc, cộng dồn khoảng 200–300 quả. Đây là lý do chính để dành quả.</li>
        <li><strong>Đừng tiêu sạch quả ngay trước khi sự kiện mở.</strong></li>
        <li>Khi sự kiện mở, đứng ở vương quốc có bộ cổ vật bạn còn thiếu rồi mới tiêu: vừa làm nhiệm vụ Bingo, vừa lấp bộ cổ vật.</li>
        <li>Giữ sẵn 1,000–2,000 Dawnium: 200–300 quả sẽ gọi ra khoảng 3–4 Molly và 3–4 Mysterious Merchant.</li>
        <li>Mốc nhiệm vụ và phần thưởng đổi theo từng đợt, nên xem bảng nhiệm vụ trước khi tiêu.</li>
      </ul>

      <hr />

      <h2 id="where-to-get">Kiếm quả ở đâu</h2>
      <ul>
        <li>Sự kiện, nhiệm vụ, phần thưởng hằng ngày: đủ để F2P tích được vài trăm quả giữa các đợt sự kiện.</li>
        <li>Molly đôi khi bán Destiny Fruit ×5 giá 90 Dawnium (giá gốc 300).</li>
        <li>Các mốc nạp tích luỹ cũng có quả (ví dụ mốc $10 và $100).</li>
      </ul>

      <p className="muted">Nguồn: tỉ lệ, bảo hiểm, token và hàng của thương nhân đọc từ dữ liệu game qua Purrwikimania (Destiny Exploration, Top-up ladder).</p>
    </>
  );
}
