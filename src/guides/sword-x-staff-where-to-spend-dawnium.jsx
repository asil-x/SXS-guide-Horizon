import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Tiêu Dawnium vào đâu cho đáng',
  desc: 'Dawnium mua ba loại thứ với độ bền khác nhau. Giá công cụ Realm, Rolla, quyên góp Guild, thương nhân và thứ tự tiêu mỗi ngày.',
  order: 6,
  category: 'guide',
  cover: 'guides/where-to-spend-dawnium.webp',
  icon: 'tooltips/Money_2.png',
  topic: 'economy',
};

const LADDER = [
  ['1–2', '60', '12'],
  ['3–4', '100', '20'],
  ['5–6', '150', '30'],
  ['7–8', '200', '40'],
  ['9', '250', '50'],
  ['10–20', '300', '60'],
];

const BUDGET = [
  ['1', '240', '20'],
  ['2', '480', '40'],
  ['3', '880', '60'],
  ['4', '1,280', '80'],
  ['6', '2,480', '120'],
  ['9', '5,080', '180'],
];

export default function Page() {
  return (
    <>
      <p><Tip>Dawnium</Tip> không dùng để quay nhân vật như game gacha thường. Nó mua tài nguyên, và mỗi thứ nó mua tồn tại một khoảng thời gian khác nhau. Nắm được điều đó là biết nên tiêu bao nhiêu cho từng chỗ.</p>

      <table className="data-table">
        <thead>
          <tr><th>Mua gì</th><th>Giữ được bao lâu</th></tr>
        </thead>
        <tbody>
          <tr><td>Mảnh trang bị dungeon (Trading House), lượt dungeon thêm</td><td>Tới khi dungeon mới mở (khoảng 13 ngày ở Season 2)</td></tr>
          <tr><td>Công cụ Material Realm</td><td>Tới hết mùa: nguyên liệu đào được dùng để lên Season Level, và Season Level reset khi đổi mùa. Một phần quay về dưới dạng Primostar.</td></tr>
          <tr><td>Rút cổ vật, Fantomon, skill</td><td>Mãi mãi</td></tr>
        </tbody>
      </table>
      <p>Nguyên tắc: mua công cụ Realm ở mức bạn <strong>giữ được mỗi ngày đến hết mùa</strong>, phần còn lại đưa vào thứ giữ mãi.</p>

      <hr />

      <h2 id="permanent">Thứ giữ mãi: giá cố định</h2>
      <table className="data-table">
        <thead>
          <tr><th>Vật phẩm</th><th>Giá</th><th>Dùng để</th></tr>
        </thead>
        <tbody>
          <tr><td><Tip>Rare Auroral Badge</Tip></td><td>8 mỗi cái (80 cho 10)</td><td>10 cái = 1 lượt Rare Aeonic Gacha (rút cổ vật)</td></tr>
          <tr><td><Tip>Bond Trinket</Tip></td><td>160</td><td>Triệu hồi Fantomon ở cây</td></tr>
          <tr><td><Tip>Stellatie</Tip></td><td>100</td><td>Goddess Prayer, ra skill</td></tr>
        </tbody>
      </table>
      <p>Giá không tăng dù mua bao nhiêu. Cổ vật, sao cổ vật, Fantomon và skill đi theo bạn sang mọi mùa sau (chỉ Season Level của chúng reset). Phần lớn người chơi bắt đầu bằng rút cổ vật, vì cổ vật giúp qua dungeon đang kẹt.</p>

      <hr />

      <h2 id="realm-tools">Công cụ Material Realm</h2>
      <p>Mỗi nhát đào tốn 1 công cụ, không có lượt miễn phí. Mỗi Realm dùng một loại:</p>
      <table className="data-table">
        <thead>
          <tr><th>Công cụ</th><th>Realm</th><th>Ra</th><th>Dùng cho</th></tr>
        </thead>
        <tbody>
          <tr><td><Tip>Iron Hammer</Tip></td><td>Ironvein Pit</td><td><Tip>Raw Ore</Tip>, <Tip>Refined Ore</Tip></td><td>Cường hoá trang bị</td></tr>
          <tr><td><Tip>Gold Pickaxe</Tip></td><td>Gilded Depths</td><td><Tip>Rolla</Tip>, đôi khi Dawnium</td><td>Cường hoá, mua đồ, cổ vật</td></tr>
          <tr><td><Tip>Worn Knuckles</Tip></td><td>Dread Hollow</td><td><Tip>Battle Essence</Tip></td><td>Lên cấp skill</td></tr>
          <tr><td><Tip>Sand Shovel</Tip></td><td>Dustfall Dune</td><td><Tip>Chrono Sand</Tip></td><td>Lên cấp cổ vật</td></tr>
        </tbody>
      </table>
      <p><strong>Miễn phí mỗi ngày:</strong> 5 Iron Hammer và 5 Gold Pickaxe (nhiệm vụ mua 2 món ở Vendor Booth), 5 Worn Knuckles (tiêu 30 Stamina), 5 Sand Shovel từ Fantasia Ascent và thêm 5 từ Vista Dispatch (mở ở Season 3).</p>

      <h3 id="tool-prices">Giá tăng theo lượt mua trong ngày</h3>
      <p>Mỗi lượt mua được 5 công cụ, mỗi loại tối đa 20 lượt một ngày. Mỗi loại có thang giá riêng, reset hằng ngày:</p>
      <table className="data-table">
        <thead>
          <tr><th>Lượt mua</th><th>Giá (5 công cụ)</th><th>Mỗi công cụ</th></tr>
        </thead>
        <tbody>
          {LADDER.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Lượt cuối đắt gấp 5 lần lượt đầu. Mua đủ 20 lượt của một loại tốn 4,570 Dawnium cho 100 công cụ. Cũng 4,570 đó chia cho cả 4 loại, mua lượt rẻ trước, được 165 công cụ và còn dư 240. Nên <strong>mua lượt rẻ của mọi loại trước khi mua lượt đắt của bất kỳ loại nào</strong>.</p>
      <table className="data-table">
        <thead>
          <tr><th>Số lượt mỗi loại (cả 4 loại)</th><th>Dawnium mỗi ngày</th><th>Công cụ thêm mỗi ngày</th></tr>
        </thead>
        <tbody>
          {BUDGET.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Chọn một hàng bạn giữ được mỗi ngày tới hết mùa. Mua dồn vài ngày rồi bỏ thì kém hơn mua đều, vì lượt rẻ của ngày đã bỏ không quay lại.</p>
      <p>Muốn biết số lượt đó cho bao nhiêu Primostar cuối mùa, dùng <Link to="/guides/sword-x-staff-season-primostar">bài Season & Primostar</Link>.</p>

      <h3 id="rolla">Thiếu Rolla: Pickaxe hay shop Rolla?</h3>
      <p>Shop Rolla bán 1,500 Rolla × hệ số bậc của bạn mỗi lượt (Champion I là ×10, tức 15,000 Rolla), giá 30 Dawnium cho 5 lượt đầu, 50 cho 5 lượt sau, rồi 100. Một nhát Gold Pickaxe ra khoảng 880 × hệ số bậc (8,800 ở Champion I), và 5% số mỏ là mỏ Dawnium trả thêm 110 Dawnium mỗi nhát. Quy ra Rolla trên mỗi Dawnium:</p>
      <table className="data-table">
        <thead>
          <tr><th>Mua</th><th>Rolla mỗi Dawnium</th></tr>
        </thead>
        <tbody>
          <tr><td>Pickaxe, lượt 60</td><td>~730</td></tr>
          <tr><td>Shop Rolla, lượt 30</td><td>500</td></tr>
          <tr><td>Pickaxe, lượt 100</td><td>~440</td></tr>
          <tr><td>Shop Rolla, lượt 50 / Pickaxe, lượt 150</td><td>~300</td></tr>
          <tr><td>Pickaxe, lượt 200</td><td>~220</td></tr>
          <tr><td>Shop Rolla, lượt 100 / Pickaxe, lượt 300</td><td>~150</td></tr>
        </tbody>
      </table>
      <p>Tỉ lệ này không đổi theo bậc vì cả hai cùng nhân hệ số. Thứ tự hợp lý: 2 lượt Pickaxe đầu, 5 lượt shop Rolla 30, rồi mới tới Pickaxe 100.</p>

      <hr />

      <h2 id="dungeon">Dungeon và trang bị</h2>
      <ul>
        <li><strong>Lượt dungeon thêm:</strong> 2 lượt mỗi ngày, giá 100 và 150. Chi tiết ở <Link to="/guides/sword-x-staff-daily-dungeon">bài Daily Dungeon</Link>.</li>
        <li><strong>Trading House:</strong> một mảnh Mythic có giá 10–300 Dawnium, mảnh Divine 10–500 (bộ Divine cuối của mỗi vương quốc tới 1,500). 100 mảnh đổi 1 món tuỳ chọn. Bạn cũng có thể bán mảnh dungeon của mình ở đây để lấy Dawnium.</li>
      </ul>
      <p>Đồ Legendary rơi ra lấy Season Level theo Season Character Level của bạn hôm nó rơi (khoảng 2 Season Level cho mỗi cấp của bạn). Đồ Mythic và Divine của dungeon có Season Level cố định theo dungeon. Nên khi bạn lên cấp, đồ Legendary dần đuổi kịp chỉ số chính của đồ dungeon cũ, chỉ còn thua ở chất lượng (Legendary +42%, Mythic +62%, Divine +80% chỉ số).</p>
      <p>Từ đó có hai lối chơi (theo QY Maple trên Discord của game):</p>
      <ul>
        <li><strong>Dồn sức mạnh lâu dài:</strong> mặc đồ Legendary, bán mảnh dungeon lấy Dawnium, tiêu vào cổ vật, Fantomon, skill. Đầu mỗi mùa bạn mạnh hơn, đổi lại thiếu dòng đặc biệt và một ít lực chiến trong PvP. Có thể giữ vài món Mythic chỉ để lấy dòng.</li>
        <li><strong>Dồn chiến đấu:</strong> mặc đồ của dungeon mới nhất mỗi lần mở. Đánh vượt lực chiến trong dungeon và PvP, nhưng còn ít Dawnium cho thứ giữ mãi. Bản tiết kiệm là dùng Mythic thay Divine (Divine hơn 11% chỉ số chính và có set).</li>
      </ul>
      <p>Nếu class của bạn yếu ở mùa này, bỏ qua cuộc đua trang bị: dòng đặc biệt chuyển được sang đồ mùa sau, còn Dawnium thì đi vào thứ giữ mãi.</p>

      <hr />

      <h2 id="guild">Quyên góp Guild</h2>
      <table className="data-table">
        <thead>
          <tr><th>Lần</th><th>Giá</th><th>Nhận</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Miễn phí</td><td rowSpan={5}>Mỗi lần 300 Guild Token, 10 điểm cống hiến; guild nhận 500 mỗi loại tài nguyên</td></tr>
          <tr><td>2</td><td>20</td></tr>
          <tr><td>3</td><td>50</td></tr>
          <tr><td>4</td><td>100</td></tr>
          <tr><td>5</td><td>200</td></tr>
        </tbody>
      </table>
      <p>Shop guild bán <Tip>Bond Trinket</Tip> giá 800 Guild Token (giới hạn mỗi tuần). Lần 2 và 3 cho 600 token với 70 Dawnium, rẻ hơn nhiều so với mua Bond Trinket thẳng (160). Lần 5 thì 200 Dawnium chỉ được 300 token, chỉ đáng khi guild cần tài nguyên.</p>
      <p>Shop guild còn bán con giống cho trang trại guild (<Tip>Stone Sheep</Tip>, <Tip>Steely Chicken</Tip>, <Tip>Resilient Sprout</Tip> và bản cao hơn). Thu hoạch ra <Tip>Basic Treats</Tip> và nguyên liệu Aptitude cho Fantomon, nên chọn loại hợp với cây Aptitude bạn đang thiếu (xem <Link to="/guides/sword-x-staff-fantomon-guide">bài Fantomon</Link>).</p>

      <hr />

      <h2 id="merchants">Thương nhân từ Destiny Fruit</h2>
      <Alert type="red" title="Luôn giữ lại một khoản Dawnium">
        <p>Khi dùng <Tip>Destiny Fruit</Tip> có thể gặp thương nhân. Họ đứng trên bản đồ 5 phút, shop mở 1 giờ, mọi món đều giảm giá. Nếu hết Dawnium lúc đó thì bỏ lỡ. Giữ ít nhất 1,000–2,000 Dawnium.</p>
      </Alert>
      <ul>
        <li><strong>Molly:</strong> shop huy hiệu luôn có <Tip>Rare Auroral Badge</Tip> ×10 giá 16–24 (giá thường 80). Đôi khi có Legendary Auroral Badge ×10 giá 180 hoặc Mythic ×5 giá 200. Shop vặt có Destiny Fruit ×5 giá 90 và <Tip>Stellatie</Tip> giảm 20–50%.</li>
        <li><strong>Mysterious Merchant:</strong> cổ vật Epic 90–240, Legendary 240–640, Mythic 720–1,920; skill của class bạn (Epic 135–360, Legendary 405–1,080); hiếm hơn là Fantomon Legendary (420–1,260) hoặc Mythic (1,440–4,320).</li>
      </ul>

      <hr />

      <h2 id="arena">Arena: nguồn Dawnium</h2>
      <p>Arena trả Dawnium mỗi ngày theo hạng. Khi nhiều server gộp chung một arena (Server Rally), mỗi hạng được trả nhiều hơn:</p>
      <table className="data-table">
        <thead>
          <tr><th>Hạng</th><th>1 server</th><th>16+ server</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>200</td><td>300</td></tr>
          <tr><td>21–50</td><td>100</td><td>180</td></tr>
          <tr><td>101–200</td><td>80</td><td>140</td></tr>
          <tr><td>501–1000</td><td>60</td><td>100</td></tr>
          <tr><td>2001–5000</td><td>40</td><td>80</td></tr>
        </tbody>
      </table>
      <p>Cuối mùa còn thưởng thêm (hạng 1: 500 tới 2,500 tuỳ số server). Leo hạng arena là một khoản Dawnium đều đặn, cộng thêm Arena Token cho shop Arena (nơi duy nhất bán <Tip>Kels</Tip>).</p>

      <hr />

      <h2 id="daily-order">Thứ tự tiêu mỗi ngày</h2>
      <ol>
        <li>Giữ khoản dự phòng cho thương nhân.</li>
        <li>Quyên góp Guild lần 2 và 3 (70).</li>
        <li>Lượt dungeon thêm nếu bạn đang farm trang bị (250).</li>
        <li>Công cụ Realm: lượt rẻ của cả 4 loại, tới mức bạn giữ được tới hết mùa (bảng ở trên).</li>
        <li>Phần còn lại: rút cổ vật, Bond Trinket, Stellatie.</li>
      </ol>
      <p>Vendor Booth mỗi ngày: mua 2 món để xong nhiệm vụ (đổi được 5 Hammer và 5 Pickaxe), lấy Stamina miễn phí. Các món khác chỉ mua khi rẻ hơn giá cố định ở trên.</p>

      <p className="muted">Nguồn: giá và bảng thưởng đọc từ dữ liệu game qua Purrwikimania (Material Realms, Primostar, Arena, Guild, Destiny Exploration); hai lối chơi trang bị theo bài viết của QY Maple.</p>
    </>
  );
}
