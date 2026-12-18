import { Link } from 'react-router-dom';
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn Fantomon',
  desc: 'Pet nào cho class nào, chỉ số pet cộng vào nhân vật ra sao, thứ tự nâng Aptitude, tiến hoá và Synchro.',
  order: 8,
  category: 'guide',
  cover: 'guides/fantomon-guide.webp',
  icon: 'pets/aegiswing.png',
  topic: 'pet',
};

const QUALITY = [
  ['Mythic', 'Nyxarchon, Hexitty', 'Aegiswing', 'Pandarial, Prismora', '120', '100%'],
  ['Legendary', 'Zeioletus, Kels, Mumpkin', 'Terragon, Armopi, Cabbage Dog, Luminarch Steed', 'Sylvaerie, Herbote', '60', '92%'],
  ['Epic', 'Falko', 'Boaro', 'Mandragora, Chomusuke', '30', '83%'],
];

const CURVE = [
  [50, '1,167', '233', '186'],
  [80, '3,655', '731', '584'],
  [100, '6,746', '1,349', '1,079'],
  [120, '15,454', '3,090', '2,472'],
  [150, '38,242', '7,648', '6,118'],
  [200, '157,182', '31,436', '25,149'],
];

const MATERIALIZE = [
  ['Lượt đầu', 'Nyxarchon (bắt đầu 990/1000), Hexitty (thanh chỉ 400, nhưng chỉ ở lại 3 lượt)'],
  ['~2 lượt', 'Pandarial, Prismora'],
  ['~4 lượt', 'Aegiswing, Mumpkin'],
  ['~5 lượt', 'Boaro, Terragon, Armopi, Luminarch Steed'],
  ['~7 lượt', 'Zeioletus, Sylvaerie'],
  ['~8 lượt', 'Falko, Kels, Herbote, Cabbage Dog'],
  ['~10 lượt', 'Mandragora'],
];

export default function Page() {
  return (
    <>
      <p>Fantomon làm hai việc. Thứ nhất, <strong>mọi con bạn sở hữu đều cộng chỉ số</strong> cho nhân vật, kể cả con nằm trong kho. Thứ hai, <strong>một con theo bạn vào trận</strong> và kích hoạt skill hỗ trợ của nó. Nhiều người chỉ để ý phần thứ hai, nhưng phần chỉ số mới là thứ tăng mạnh dần theo mùa: ATK của một con pet cấp 150 gấp gần 6 lần lúc cấp 100.</p>
      <p>Mô tả skill đầy đủ của từng con ở <Link to="/db/fantomons">dữ liệu Fantomon</Link>.</p>

      <Alert type="gold" title="Tóm tắt">
        <ul>
          <li>Season 1 đến hết ngày 45 Season 2: Duelist và Sorcerer dùng <Tip>Nyxarchon</Tip>, Knight dùng <Tip>Aegiswing</Tip>.</li>
          <li>Từ ngày 46 Season 2: <Tip>Pandarial</Tip> là lựa chọn mặc định cho gần như mọi class.</li>
          <li>Dồn Aptitude vào 4 con ra trận, con ở ô chính trước. Giữ 4 con cùng cấp.</li>
          <li>Mảnh dùng nâng skill pet không bao giờ phí: từ Season 4 nó được quy ra Synchro.</li>
        </ul>
      </Alert>

      <hr />

      <h2 id="obtaining">Nhận Fantomon</h2>
      <ul>
        <li><strong>Cây trong nhà</strong> (mở ở cấp 50): tỉ lệ gốc 0.8% ra SSR, 5% ra SR. Cứ 10 lượt quay có ít nhất 1 <Tip>Summon Crystal</Tip>.</li>
        <li><strong>Shop crystal:</strong> 60 <Tip>Summon Crystal</Tip> đổi một con Mythic, chỉ có <Tip>Aegiswing</Tip> và <Tip>Nyxarchon</Tip>. Con SSR ngẫu nhiên hằng tuần giá 18 crystal thì bỏ qua, để dành cho Mythic.</li>
        <li><strong>Shop Arena:</strong> nơi duy nhất bán <Tip>Kels</Tip>.</li>
        <li><strong>Event ngày 46 mỗi mùa:</strong> <Tip>Pandarial</Tip> (Season 2), <Tip>Prismora</Tip> (Season 3), Hexitty (Season 4).</li>
      </ul>
      <p>Pet được triệu hồi bằng mảnh. Chất lượng của pet là cố định và quyết định ba thứ: số mảnh cần, độ mạnh của cây Aptitude, và mức Synchro tối đa sau này.</p>
      <table className="data-table">
        <thead>
          <tr><th>Chất lượng</th><th>DPS</th><th>Tank</th><th>Support</th><th>Mảnh triệu hồi</th><th>Aptitude so với Mythic</th></tr>
        </thead>
        <tbody>
          {QUALITY.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h2 id="stats">Chỉ số pet cộng vào nhân vật</h2>
      <p>Nhân vật nhận một phần HP, ATK, DEF, SPD của từng con pet, tuỳ ô:</p>
      <table className="data-table">
        <thead>
          <tr><th>Ô</th><th>Phần chỉ số nhận được</th></tr>
        </thead>
        <tbody>
          <tr><td>Chính (1 ô)</td><td>100%</td></tr>
          <tr><td>Phụ (3 ô)</td><td>50% mỗi con</td></tr>
          <tr><td>Không ra trận</td><td>20% mỗi con</td></tr>
        </tbody>
      </table>
      <p>Bốn con ra trận đã cho tổng cộng 250%, mỗi con trong kho cho thêm 20%. Vì vậy <strong>sưu tầm thêm pet cũng là tăng chỉ số</strong>, kể cả những con bạn không bao giờ mang vào trận.</p>
      <p>Con theo bạn vào trận không nhất thiết là con ở ô chính. Đặt con có chỉ số cao nhất (thường là Mythic được đầu tư Aptitude nhiều nhất) vào ô chính, rồi chọn con chiến đấu theo skill.</p>

      <Alert title="Resonance: giữ 4 con ra trận cùng cấp">
        <p>Cấp thấp nhất trong 4 con ra trận trở thành cấp cộng hưởng: mọi pet khác bạn sở hữu được tính như ở cấp đó. Nếu một con ra trận bị bỏ lại ở cấp 120 trong khi 3 con kia ở 150, cả kho pet của bạn bị tính ở cấp 120.</p>
      </Alert>

      <h3 id="growth">Cấp pet quan trọng dần theo mùa</h3>
      <p>Mọi pet dùng chung một đường tăng trưởng. Bốn con <Tip>Falko</Tip>, <Tip>Boaro</Tip>, <Tip>Mandragora</Tip>, <Tip>Zeioletus</Tip> có thêm hệ số riêng ghi trên thẻ.</p>
      <table className="data-table">
        <thead>
          <tr><th>Cấp pet</th><th>HP</th><th>ATK / DEF</th><th>SPD</th></tr>
        </thead>
        <tbody>
          {CURVE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Từ cấp 100 lên 150, chỉ số tăng khoảng 5.7 lần, từ 150 lên 200 thêm 4 lần nữa. Ở Season 1–2 pet thường quanh cấp 100–130 nên khác biệt chưa rõ. Đến mùa sau thì đây là một nguồn chỉ số lớn: top 48 server Holy Radiance (nhân vật Lv 177–182) đều giữ pet ở cấp 168–183.</p>

      <h3 id="treats">Treats</h3>
      <p>Pet lên cấp bằng <Tip>Basic Treats</Tip>, <Tip>Deluxe Treats</Tip> và <Tip>Premium Treats</Tip>, lấy từ phần thưởng treo máy của xe hàng, shop xe hàng hằng ngày (trả bằng <Tip>Rolla</Tip>) và shop guild. Chia đều cho 4 con ra trận vì Resonance.</p>

      <hr />

      <h2 id="aptitude">Aptitude</h2>
      <p>Mỗi vai trò có một cây Aptitude riêng, 10 trang, mỗi ô nâng 10 cấp. Mỗi cây dùng một loại nguyên liệu riêng, 4 cái cùng bậc ghép thành 1 cái bậc trên:</p>
      <table className="data-table">
        <thead>
          <tr><th>Cây</th><th>Nguyên liệu</th><th>Trang 1 cho nhân vật</th><th>Mỗi trang 2–10 cho nhân vật</th></tr>
        </thead>
        <tbody>
          <tr><td>DPS</td><td><Tip>Magic Wool</Tip> → <Tip>Bronze Wool</Tip> → <Tip>Silver Wool</Tip> …</td><td>+1% DMG Boost</td><td>+2% Crit Rate, +2% Accuracy</td></tr>
          <tr><td>Tank</td><td><Tip>Brown Egg</Tip> → <Tip>Bronze Egg</Tip> → <Tip>Silver Egg</Tip> …</td><td>+1% DMG RES</td><td>+2% Block Rate, +2% Crit RES</td></tr>
          <tr><td>Support</td><td><Tip>Fresh Essence</Tip> → <Tip>Focus Essence</Tip> → <Tip>Inspiration Essence</Tip> …</td><td>+1% DMG Boost</td><td>+1% DMG Boost, +1% DMG RES</td></tr>
        </tbody>
      </table>
      <p>Số liệu trên là của pet Mythic. Ngoài các dòng này, mỗi trang còn cộng HP, ATK, DEF, SPD (cả số cố định lẫn %) vào chính con pet, và nhân vật nhận phần đó theo tỉ lệ ô ở trên. Pet Legendary nhận 92%, Epic 83% so với Mythic.</p>
      <p>Wool, Egg và Essence không đổi qua lại được (chỉ có hộp nguyên liệu tự chọn). Nên một đội hình có đủ DPS, Tank và Support sẽ tiêu được cả ba loại thay vì để một loại nằm kho.</p>
      <p>Trang mở theo bậc nhân vật: trang 2 ở Expert I, trang 4 ở Champion I, trang 6 ở Master I, trang 8 ở Paragon I, trang 9 ở Saint I.</p>

      <h3 id="aptitude-order">Thứ tự nâng</h3>
      <p>Trang 1 rất rẻ (570 nguyên liệu bậc gốc) mà lời nhất: ở ô chính, 100 nguyên liệu cho khoảng 6,200 lực chiến, trang 2 chỉ còn khoảng 2,700 và giảm dần sau đó. Thứ tự tối ưu theo lực chiến:</p>
      <ol>
        <li>Trang 1 cho con ô chính.</li>
        <li>Trang 1 cho 3 con ô phụ.</li>
        <li>Trang 2–6 cho con ô chính.</li>
        <li>Trang 2 cho 3 con ô phụ.</li>
        <li>Trang 7–8 cho con ô chính.</li>
        <li>Trang 1 cho các con không ra trận.</li>
      </ol>
      <p>Dồn vào đội hình luôn hơn rải đều: cùng lượng nguyên liệu, rải đều cho cả kho pet mất 27–38% lực chiến. Aptitude reset được nếu bạn đổi con ra trận.</p>

      <hr />

      <h2 id="evolution">Tiến hoá và Materialization</h2>
      <h3 id="requirements">Điều kiện</h3>
      <ul>
        <li>Nhân vật cấp 108 (mở tính năng tiến hoá Fantomon).</li>
        <li>Pet đạt cấp 100.</li>
        <li>Skill hỗ trợ của pet đạt chất lượng Mythic. Skill bắt đầu thấp hơn pet một bậc (pet Mythic có skill Legendary) và nâng bằng mảnh của chính con đó.</li>
      </ul>
      <table className="data-table">
        <thead>
          <tr><th>Nâng skill</th><th>Mảnh</th></tr>
        </thead>
        <tbody>
          <tr><td>Rare → Epic</td><td>30</td></tr>
          <tr><td>Epic → Legendary</td><td>60</td></tr>
          <tr><td>Legendary → Mythic</td><td>120</td></tr>
          <tr><td>Mythic → Divine</td><td>120</td></tr>
          <tr><td>Divine → Immortal</td><td>240</td></tr>
        </tbody>
      </table>
      <p>Pet Mythic cần 120 mảnh để đủ điều kiện tiến hoá, pet Legendary 180, pet Epic 210.</p>

      <h3 id="materialization">Materialization</h3>
      <p>Sau tiến hoá, pet có thanh năng lượng Fantasmia (1,000). Mỗi con vào trận với một lượng sẵn, nạp thêm 50 mỗi lượt và 6 mỗi lần bạn trúng đòn. Đầy thanh thì pet hiện hình trên sân và đánh cùng bạn bằng các skill chiến đấu của dạng trưởng thành. Trong lúc hiện hình, thanh ngừng nạp.</p>
      <table className="data-table">
        <thead>
          <tr><th>Hiện hình sau</th><th>Pet (nếu không trúng đòn)</th></tr>
        </thead>
        <tbody>
          {MATERIALIZE.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <p>Trận PvP thường xong trong vài lượt, nên pet hiện hình sớm (<Tip>Nyxarchon</Tip>, <Tip>Pandarial</Tip>) có giá trị hơn hẳn pet phải chờ 7–8 lượt. Pet tank nạp nhanh hơn con số trong bảng vì bạn bị đánh nhiều.</p>

      <hr />

      <h2 id="synchro">Synchro (Season 4)</h2>
      <p>Synchro mở ở Season 4, khi bạn xem cảnh truyện của nó hoặc khám phá hết khu thứ 14 của Harpadia (khu Paragon III, cấp 178). Nó làm phần chỉ số mỗi pet cho bạn lớn hơn.</p>
      <ul>
        <li><strong>Miễn phí:</strong> game chỉ kiểm tra tổng số mảnh bạn đã dùng nâng skill của con đó (skill hỗ trợ và 2 skill chiến đấu của dạng trưởng thành). Mảnh đã tiêu từ trước khi Synchro mở vẫn được tính.</li>
        <li><strong>Pet Mythic +3% mỗi cấp</strong>, tối đa Synchro 40 = <strong>+120%</strong> (1,440 mảnh, tức 3 skill lên Immortal). Legendary tối đa +56%, Epic +40%.</li>
        <li><strong>Phần cộng thêm giống nhau ở mọi ô.</strong> Một con Mythic Synchro 40 nằm kho cho 20% + 120% = 140% chỉ số của nó, nhiều hơn một con ô chính chưa Synchro (100%).</li>
        <li>Reset skill trả lại mảnh nhưng đưa Synchro về 0.</li>
      </ul>
      <table className="data-table">
        <thead>
          <tr><th>3 skill của pet Mythic ở</th><th>Mảnh đã dùng</th><th>Synchro</th></tr>
        </thead>
        <tbody>
          <tr><td>Mythic</td><td>360</td><td>12 (+36%)</td></tr>
          <tr><td>Divine</td><td>720</td><td>24 (+72%)</td></tr>
          <tr><td>Immortal</td><td>1,440</td><td>40 (+120%)</td></tr>
        </tbody>
      </table>
      <Alert type="blue" title="Làm gì từ bây giờ">
        <p>Ưu tiên dùng mảnh nâng skill cho pet Mythic, kể cả con bạn ít mang vào trận. Mỗi mảnh vừa làm skill mạnh hơn bây giờ, vừa thành Synchro ở Season 4. Đừng reset skill pet nếu không thật cần.</p>
      </Alert>

      <hr />

      <h2 id="picks">Chọn pet theo class</h2>
      <table className="data-table">
        <thead>
          <tr><th>Class</th><th>Season 1 → ngày 45 Season 2</th><th>Từ ngày 46 Season 2</th></tr>
        </thead>
        <tbody>
          <tr><td>Duelist</td><td><Tip>Nyxarchon</Tip></td><td><Tip>Pandarial</Tip>; Nyxarchon vẫn tốt ở màn đông quái</td></tr>
          <tr><td>Knight</td><td><Tip>Aegiswing</Tip></td><td>Pandarial nếu chơi gây sát thương, Aegiswing nếu tank thuần</td></tr>
          <tr><td>Sorcerer</td><td>Nyxarchon</td><td>Pandarial</td></tr>
          <tr><td>Sage</td><td>Nyxarchon (Erosion), Aegiswing hoặc <Tip>Mandragora</Tip> (healer)</td><td>Pandarial</td></tr>
        </tbody>
      </table>
      <p>Số liệu đối chiếu: ở Jade Tide (Season 2), 19/21 Conqueror top và 22/27 Destroyer top dùng Nyxarchon, 10/14 Guardian top dùng Aegiswing. Ở Holy Radiance (đã qua Season 3), top 48 dùng 33 Pandarial, 8 Nyxarchon, 6 Aegiswing và 1 <Tip>Mumpkin</Tip>.</p>

      <h3 id="nyxarchon">Nyxarchon (Mythic, DPS)</h3>
      <p>Mỗi lần bạn dùng technique gây sát thương, <em>Requiem Blast</em> đánh thêm một đòn Bóng tối vào mục tiêu và mọi địch trong 2 ô, chắc chắn gây 1 tầng giảm 10% DEF (tối đa 3 tầng, 2 lượt). Kích hoạt tối đa 2 lần mỗi 2 lượt. Giảm 30% DEF có lợi cho cả đội. Dạng trưởng thành hiện hình ngay lượt đầu, <em>Nightshade Blast</em> mạnh thêm tới 50% lên mục tiêu thấp máu.</p>

      <h3 id="aegiswing">Aegiswing (Mythic, Tank)</h3>
      <p><em>Radiant Sanctuary</em> cho Guardian Angel 3 lượt đầu trận: đòn chí mạng sẽ để lại 1 HP thay vì hạ bạn. Hết 3 lượt, bạn hồi 50% lượng máu đã mất và nhận Power Unsealed (Accuracy và Crit Rate) cả trận. Đây là con giúp sống sót qua đợt dồn sát thương đầu trận trong PvP. Dạng trưởng thành có Taunt và giảm sát thương nhận từ địch bị Taunt.</p>

      <h3 id="pandarial">Pandarial (Mythic, Support)</h3>
      <p><em>Ink Burst</em>: đầu trận giảm 1 lượt hồi chiêu mọi technique và cho DMG Boost cả trận. Ra skill mạnh sớm hơn một lượt là lợi thế lớn trong PvP, nên con này thay gần hết các lựa chọn khác. Dạng trưởng thành hiện hình sau khoảng 2 lượt, <em>Verdant Spikes</em> chắc chắn gây Fragility (+5% sát thương nhận) và <em>Emerald Dew</em> hồi máu đồng minh đầu mỗi lượt.</p>

      <h3 id="others">Các lựa chọn khác</h3>
      <ul>
        <li><strong><Tip>Kels</Tip></strong> (shop Arena): khi bạn đánh, xoá ngẫu nhiên 1 buff của mục tiêu, tối đa 1 lần mỗi lượt. Hữu ích trong PvP nếu chưa có Pandarial.</li>
        <li><strong><Tip>Luminarch Steed</Tip></strong>: đầu trận giảm sát thương nhận trong 3 lượt và tăng Block Rate cả trận, đều không thể bị xoá. Hợp Knight lối Block.</li>
        <li><strong><Tip>Chomusuke</Tip></strong>: chỉ 30 mảnh. Thêm một đòn vật lý vùng mỗi lượt, 50% giảm 15% DEF. Dùng tạm khi mới chơi.</li>
        <li><strong><Tip>Prismora</Tip></strong> (ngày 46 Season 3): skill hỗ trợ dành cho người dùng nhiều technique không gây sát thương (hồi máu, buff). Top 48 Holy Radiance chưa ai dùng, nên chỉ cân nhắc nếu bạn là healer thuần.</li>
      </ul>

      <p className="muted">Nguồn: bảng pet, cây Aptitude và Synchro của Purrwikimania (lấy từ dữ liệu game), bảng xếp hạng Jade Tide và Holy Radiance.</p>
    </>
  );
}
