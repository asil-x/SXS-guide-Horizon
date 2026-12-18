import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Ưu tiên Wheel of Destiny',
  desc: 'Vì sao Gateway Key là thứ đầu tiên cần lấy, key vault ở mỗi vương quốc, Lucky Ticket từ đâu, và nên quay gì ở từng vòng.',
  order: 9,
  category: 'guide',
  cover: 'guides/destiny-event-saving.webp',
  icon: 'tooltips/item_112.png',
  topic: 'event',
};

const VAULTS = [
  ['Verdantglade', '3'],
  ['Cinder Ridge', '4'],
  ['Aqualis', '5'],
  ['Loong Haven', '5'],
  ['Aethyris, Harpadia, Ignis', '5 mỗi nơi'],
];

const WHEELS = [
  ['Verdantglade', 'Damp Cliff', <><Tip>Auroral Elemental Badge</Tip>, rồi <Tip>Mythic Auroral Badge</Tip></>],
  ['Verdantglade', 'Jungle Camp', <Tip>Skill Shard Voucher</Tip>],
  ['Cinder Ridge', 'Mount Chestnut', 'Nguyên liệu Aptitude cho Fantomon'],
  ['Cinder Ridge', 'Stormcliff', <Tip>Skill Shard Voucher</Tip>],
  ['Cinder Ridge', 'Boulder Settlement', 'Dawnium, vòng may rủi (giải lớn 2,880)'],
  ['Aqualis', 'Coral Settlement', <><Tip>Auroral Elemental Badge</Tip>, rồi <Tip>Mythic Auroral Badge</Tip></>],
  ['Aqualis', 'Vine Jungle', 'Dawnium, vòng may rủi (giải lớn 2,880)'],
];

export default function Page() {
  return (
    <>
      <p>Wheel of Destiny là các vòng quay đặt rải trên bản đồ, quay bằng <Tip>Lucky Ticket</Tip>. Mỗi vòng có bộ phần thưởng riêng, nhưng thứ đáng lấy nhất ở hầu hết các vòng là <Tip>Gateway Key</Tip>.</p>

      <hr />

      <h2 id="gateway-key">Vì sao Gateway Key quan trọng</h2>
      <p>Mỗi vương quốc có vài <strong>key vault</strong> bị cửa đá phong ấn, chỉ mở được bằng Gateway Key (mỗi cửa tốn 1 chìa). Cấp nhân vật cao bao nhiêu cũng không vào được nếu không có chìa.</p>
      <table className="data-table">
        <thead>
          <tr><th>Vương quốc</th><th>Số key vault</th></tr>
        </thead>
        <tbody>
          {VAULTS.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <ul>
        <li>Trong mỗi vault có một <strong>Lost Goddess Statue</strong>, cộng 1% sản lượng một loại tài nguyên (<Tip>Raw Ore</Tip>, <Tip>Chrono Sand</Tip>, <Tip>Battle Essence</Tip>, <Tip>Rolla</Tip>, <Tip>Basic Treats</Tip>…). Nhỏ nhưng cộng mãi.</li>
        <li>Một số vault còn có sẵn 1–2 chìa nằm bên trong.</li>
        <li>Nguồn chìa khác: shop vương quốc cấp 3 và 4 (mỗi cấp 1 chìa), Festival Shop trong sự kiện lễ hội (300 Iridescent Seashell), Battle Pass nhánh nâng cao. Ngoài mấy nguồn đó, vòng quay là cách chính.</li>
      </ul>
      <Alert type="red" title="Lấy chìa trước, rồi chuyển vòng">
        <p>Ở mỗi vòng có chìa, quay tới khi lấy được chìa rồi chuyển sang vòng khác. Chỉ khi đã đủ chìa cho mọi vault mới quay tiếp để lấy thứ khác.</p>
      </Alert>

      <hr />

      <h2 id="tickets">Lucky Ticket từ đâu</h2>
      <ul>
        <li><strong>Shop vương quốc:</strong> cấp 2, 3 và 4 mỗi cấp bán 1 vé, giá 3,000 tiền của vương quốc đó (xem <Link to="/guides/sword-x-staff-season-primostar">bài Season & Primostar</Link> phần Kingdom Shop).</li>
        <li><strong>Sự kiện:</strong> quà đăng nhập và gói $0.99 (kèm 60 Luminium và 2 <Tip>Destiny Fruit</Tip>).</li>
        <li><strong>Molly</strong> (thương nhân từ Destiny Fruit) đôi khi bán vé giá 90 <Tip>Dawnium</Tip>, giảm 70%.</li>
        <li><strong>Mốc nạp tích luỹ</strong> ($75 và $300).</li>
      </ul>

      <hr />

      <h2 id="wheels">Đã có chìa: quay gì ở từng vòng</h2>
      <table className="data-table">
        <thead>
          <tr><th>Vương quốc</th><th>Vòng</th><th>Nên lấy</th></tr>
        </thead>
        <tbody>
          {WHEELS.map((r) => <tr key={r[1]}><td>{r[0]}</td><td><strong>{r[1]}</strong></td><td>{r[2]}</td></tr>)}
        </tbody>
      </table>
      <ul>
        <li><strong>Huy hiệu Auroral</strong> dùng rút cổ vật. Auroral Elemental Badge ×10 có giá gốc 450 Dawnium ở chỗ Molly, Mythic Auroral Badge ×5 giá 500, nên lấy được từ vòng quay là rất lời.</li>
        <li><strong>Skill Shard Voucher</strong> hiếm và đổi được mảnh skill bạn cần, nên ở vòng có nó thì chỉ nhắm nó.</li>
        <li><strong>Mount Chestnut</strong>: nguyên liệu Aptitude không bao giờ thừa (mỗi pet có 10 trang Aptitude, xem <Link to="/guides/sword-x-staff-fantomon-guide">bài Fantomon</Link>). Hợp để đổ vé đầu game.</li>
        <li><strong>Vòng Dawnium</strong> (Boulder Settlement, Vine Jungle): phần lớn là giải nhỏ, giải lớn 2,880 rất khó trúng. Chỉ quay khi đã lấy hết thứ đáng giá ở các vòng khác.</li>
      </ul>
      <p>Các vương quốc sau (Loong Haven trở đi) cũng có vòng quay riêng. Nguyên tắc giữ nguyên: chìa trước, rồi huy hiệu Auroral và Skill Shard Voucher, Dawnium sau cùng.</p>

      <p className="muted">Nguồn: số key vault, Lost Goddess Statue và nguồn chìa đọc từ dữ liệu bản đồ và shop qua Purrwikimania (Maps, Kingdom Shops, Destiny Exploration, Top-up ladder).</p>
    </>
  );
}
