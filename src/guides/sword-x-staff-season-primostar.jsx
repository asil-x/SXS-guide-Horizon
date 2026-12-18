import { Link } from 'react-router-dom';
import { Alert, Img, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Season, Primostar & Astral Pact: giữ được gì sau mỗi mùa',
  desc: 'Checklist chuyển mùa, cách tính Primostar, Astral Pact, mục tiêu theo mức nạp, Kingdom Shop và lịch Season 2.',
  order: 2,
  short: 'Season & Primostar',
  category: 'guide',
  cover: 'guides/season-upgrade.webp',
  icon: 'tooltips/Money_61.png',
  topic: 'season',
};

const PACT = [
  ['1', 'ATK', '+1%'],
  ['2', 'Dungeon: Gear Drop Ascension Rate', '+3%'],
  ['3', 'DEF', '+1%'],
  ['4', 'Gem Drop', '+5%'],
  ['5', 'HP', '+1%'],
  ['6', 'Dungeon: 2× Rating Reward Rate', '+2%'],
  ['7', 'SPD', '+1%'],
  ['8', 'EXP Gain', '+2%'],
];

const GOALS = [
  ['Season 1 · Witching Hours', 'Mốc 5 → 480', [['128', 'F2P và nạp ít'], ['152', 'Nạp ít đến vừa'], ['176', 'Nạp vừa'], ['200', 'Nạp vừa đến nhiều'], ['230', 'Nạp nhiều']]],
  ['Season 2 · Crossed Paths', 'Mốc 505 → 1.880', [['800', 'F2P và nạp ít'], ['920', 'Nạp ít đến vừa'], ['1.060', 'Nạp ít và vừa: dừng ở đây'], ['1.200', 'Nạp nhiều'], ['1.280', 'Nạp nhiều: dừng ở đây']]],
  ['Season 3 · Finale of Chaos', 'Mốc 1.940 → 4.680', [['2.880', 'F2P và nạp ít'], ['3.160', 'F2P: dừng ở đây'], ['3.300', 'Nạp ít đến vừa'], ['3.590', 'Nạp ít: dừng ở đây'], ['3.740', 'Nạp vừa đến nhiều'], ['3.890', 'Nạp vừa: dừng ở đây'], ['4.040', 'Nạp rất nhiều']]],
  ['Season 4 · Bizarre Spectacle', 'Mốc 4.770 → 11.800', [['7.080', 'F2P'], ['7.560', 'Nạp ít'], ['8.040', 'Nạp vừa'], ['9.080', 'Nạp vừa đến nhiều'], ['10.200', 'Nạp nhiều']]],
  ['Season 5 · Frostfire Anthem', 'Mốc 12.040 → 24.520', [['15.480', 'F2P và nạp ít'], ['16.280', 'Nạp vừa bắt đầu từ đây'], ['17.080', 'Nạp vừa'], ['17.960', 'Nạp vừa, class yếu hơn'], ['18.840', 'Nạp vừa đến nhiều'], ['19.800', 'Nạp nhiều bắt đầu từ đây'], ['20.760', 'Nạp nhiều'], ['22.840', 'Top server']]],
];

const SCORE = [
  ['Season 1', '100', '38', '13', '14', '57', '100', '10'],
  ['Season 2', '100', '18', '7', '8', '33', '27', '45'],
  ['Season 3', '100', '14', '5', '6', '26', '13', '65'],
  ['Season 4', '100', '17', '5', '11', '28', '7', '120'],
  ['Season 5', '100', '18', '6', '12', '30', '4', '150'],
  ['Season 6', '100', '20', '6', '12', '35', '2,6', '200'],
];

const SHOPS = [
  ['Verdantglade', 'S1', 'Abundance Leaf', '128.800'],
  ['Cinder Ridge', 'S1', 'Alloy Gear', '137.800'],
  ['Aqualis', 'S1', 'Shimmer Scale', '110.200'],
  ['Loong Haven', 'S2', 'Blade Coin', '110.800'],
  ['Aethyris', 'S3', 'Aethyrine Crest', '116.800'],
  ['Harpadia', 'S4', 'Points', '112.800'],
  ['Ignis', 'S5', 'Frostflame Coin', '112.800'],
  ['Aeperis', 'S6', 'Chưa có tên tiếng Anh', '46.800 (chưa đủ dữ liệu)'],
];

export default function Page() {
  return (
    <>
      <p>Mỗi mùa kéo dài khoảng 3 tháng. Hết mùa, mọi <strong>Season Level</strong> (phần level vượt cap của mùa) bị đưa về mức cap, nhưng không mất trắng: phần vượt được quy ra <strong>Primostar</strong>, dùng để mở chỉ số cộng <strong>vĩnh viễn</strong> trong Astral Pact.</p>
      <p>Hiểu cách tính này giúp bạn biết nên dồn tài nguyên vào đâu trong mùa, nên dừng ở đâu, và phải làm gì trong mấy ngày chuyển mùa để không phí thứ gì.</p>

      <hr />

      <h2 id="checklist">Checklist chuyển mùa</h2>
      <Tabs>
        <Tab label="2 tuần cuối">
          <ul>
            <li>Chọn mục tiêu Primostar (bảng ở dưới) rồi tính bằng <Link to="/guides/sword-x-staff-primostar-calculator">Máy tính Primostar</Link>. Astral Pact là thứ duy nhất của mùa bạn giữ mãi.</li>
            <li>Bắt đầu để dành dụng cụ Material Realm, Speed-Up và Temporal Crystal: sang mùa sau chúng đáng giá hơn (tượng Nữ thần mới, bậc cao hơn).</li>
            <li>Stamina chỉ tự hồi tới 300 (giữ được tối đa 1.200 từ phần thưởng). Để đầy 300 trước khi hết mùa, tiêu phần sắp tràn.</li>
            <li>Đẩy <strong>Gameplay Rating</strong>: hạng dungeon tốt nhất, tầng Fantasia Ascent, hạng Arena, Nexus và độ khám phá bản đồ đều được tính. SSS cần 27.200 điểm, thưởng 80 Stellatie, 800 Rare Auroral Badge, 80 Bond Trinket và 1.200 Fatum Sigil.</li>
            <li>Khám phá 100% bản đồ mùa: tới 3.000 điểm Gameplay, cộng thưởng giảm dần theo mỗi ngày trễ.</li>
            <li>Chọn đồ Mythic trở lên muốn giữ dòng phụ và để dành Divinecraft Stone: 300 cho 1 dòng, 1.200 cho 2 dòng, 3.200 cho 3 dòng, 8.000 cho 4 dòng.</li>
            <li>F2P: Dawnium tiêu cho lượt dungeon trước, rồi quyên góp Guild, phần còn lại để dành cho mùa mới. Người nạp: tiêu vào thứ giữ qua mùa (cổ vật, rồi Fantomon, rồi skill); gói Season Level mua cuối mùa là kém giá trị nhất. Đừng mua Battle Pass hay Monthly Pass trong những ngày cuối.</li>
          </ul>
        </Tab>
        <Tab label="3 ngày cuối">
          <ul>
            <li>Mặc bộ đồ mùa tốt nhất và giữ nguyên. Gear Rating (D đến SSS) tính theo bộ <strong>đang mặc</strong> lúc hết mùa, cho tới +5% HP, ATK, DEF, SPD và +2% DMG RES, DMG Boost vĩnh viễn.</li>
            <li>Bán mảnh trang bị ở Trading House: hết mùa là không đăng bán được nữa.</li>
            <li>Nhận hết Reward Retrieval và các level Battle Pass đã đạt.</li>
            <li>Cổ vật hay Fantomon sắp lên sao thì làm nốt: sao được giữ lại.</li>
            <li>Tiêu hết tiền của các sự kiện kết thúc cùng mùa.</li>
          </ul>
        </Tab>
        <Tab label="36 giờ cuối">
          <ul>
            <li>Ngừng nhận EXP từ Giường và tắt Quick Claim. Sang mùa mới, sau khi thắp tượng mới, EXP này đáng giá hơn. Phần vượt giới hạn không mất mà được quy ra Primostar.</li>
            <li>Trước 1 ngày, ngừng nhận thưởng dungeon và giữ 4 lượt (mức tối đa). Reset ngày cộng thêm 2, nên bạn vào mùa mới với 6 lượt.</li>
            <li>Giữ mọi Speed-Up và Temporal Crystal. Năng lượng Grand Treasure Hunt được giữ, không cần đốt.</li>
          </ul>
        </Tab>
        <Tab label="Ngày đầu mùa mới">
          <ol>
            <li>Nhận thưởng mùa: Primostar, thưởng xếp hạng, Arena, Guild Clash.</li>
            <li>Tiêu hết Primostar vào Astral Pact.</li>
            <li><strong>Thay đồ:</strong> đồ mùa cũ mất Season Level ngay khi server sang mùa mới và yếu hơn cả đồ thường của dungeon đầu mùa. Dùng 6 lượt dungeon đã để dành ở Demonseal Gorge.</li>
            <li>Thắp tượng mới, nhận EXP Giường, đẩy level hết mức trước khi dùng Speed-Up.</li>
            <li>Giờ mới mua Monthly Pass và Battle Pass mới.</li>
            <li>Chỉ dùng Speed-Up để chạm mốc mở khoá: Lv 106 thăng class tier IV, Lv 108 tiến hoá Fantomon, Lv 116 mở Split Mirage.</li>
            <li>Tái chế gem mùa cũ thành <Tip>Rolla</Tip> và chuyển các dòng phụ đã giữ sang đồ mới.</li>
            <li>Giữ lại một ít Auroral Badge: gacha cổ vật Ethereal Oracle mở ngày 32.</li>
          </ol>
        </Tab>
      </Tabs>

      <hr />

      <h2 id="keep-reset">Cái gì giữ lại, cái gì mất</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Được giữ lại</th><th>Bị reset hoặc mất</th></tr></thead>
          <tbody>
            <tr><td>Cổ vật, Fantomon, skill, đồng hành và số sao của chúng</td><td>Season Level: level về mức cap của mùa, phần vượt được quy ra Primostar</td></tr>
            <tr><td>Primostar và toàn bộ chỉ số Astral Pact</td><td>Season Level trên trang bị mùa cũ hết tác dụng</td></tr>
            <tr><td>Bonus Gear Rating, theo bộ đồ <strong>đang mặc</strong> lúc hết mùa</td><td>Nhiệm vụ Season Trial, huy hiệu mùa chưa xong, Battle Pass của mùa</td></tr>
            <tr><td>Dòng phụ trang bị đã trả Divinecraft Stone để mang theo</td><td>Kỷ lục dungeon và Fantasia Ascent</td></tr>
            <tr><td>Năng lượng Grand Treasure Hunt</td><td>EXP và Stamina đang chờ trong Reward Retrieval</td></tr>
            <tr><td>EXP trong Giường (phần vượt giới hạn quy ra Primostar)</td><td>Giao dịch mảnh trang bị mùa cũ ở Trading House</td></tr>
            <tr><td>Mức cường hoá cơ bản của từng ô trang bị (tới cap của bậc; phần vượt cap là Season Level)</td><td>Điểm Guild Clash (guild chuyển sang League mới); gem mùa cũ nên tái chế thành Rolla</td></tr>
          </tbody>
        </table>
      </div>

      <hr />

      <h2 id="primostar">Primostar tính thế nào</h2>
      <p>Hết mùa, game cộng điểm cho từng level <strong>vượt cap</strong> bạn đã mua trong mùa, chia cho một hệ số, làm tròn xuống rồi cộng thêm một lượng cố định:</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Mùa</th><th className="num">Nhân vật</th><th className="num">Trang bị</th><th className="num">Skill</th><th className="num">Fantomon</th><th className="num">Cổ vật</th><th className="num">Điểm / 1 Primostar</th><th className="num">Cố định</th></tr></thead>
          <tbody>{SCORE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? 'num' : ''}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="muted">Các cột Nhân vật đến Cổ vật là điểm cho mỗi level mùa. Trang bị cộng dồn 5 món, skill cộng dồn 8 ô, cổ vật cộng dồn 20 món (5 hệ cộng hưởng × 4).</p>
      <ul>
        <li><strong>Cổ vật cho nhiều điểm nhất mỗi level</strong> ở mọi mùa, sau đó là trang bị; skill ít nhất. Nhưng giới hạn level mùa của trang bị, skill, Fantomon, cổ vật mở dần theo <strong>Season Character Level</strong>: lên được vài level nhân vật là mở thêm chỗ cho cả bốn hệ.</li>
        <li>Thanh EXP nhân vật cũng tính: 1% thanh = 1 điểm.</li>
        <li>Hệ số quy đổi giảm mạnh qua từng mùa (100 → 2,6), nên mùa sau cho nhiều Primostar hơn hẳn. Đó là lý do các mốc Astral Pact cũng tăng rất nhanh.</li>
      </ul>
      <p>Muốn biết còn thiếu bao nhiêu điểm và nên nâng hệ nào, dùng <Link to="/guides/sword-x-staff-primostar-calculator">Máy tính Primostar</Link>.</p>

      <hr />

      <h2 id="astral-pact">Astral Pact</h2>
      <p>Primostar là <strong>tổng cộng dồn qua mọi mùa</strong>. Mỗi khi tổng chạm một mốc, bạn mở một chỉ số cộng vĩnh viễn. Các mốc lặp theo chu kỳ 8:</p>
      <table className="data-table">
        <thead><tr><th>Thứ tự trong chu kỳ</th><th>Chỉ số</th><th className="num">Mỗi mốc</th></tr></thead>
        <tbody>{PACT.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td className="num">{r[2]}</td></tr>)}</tbody>
      </table>
      <ul>
        <li>Hai chỉ số dungeon đáng giá nhất: 2× Rating Reward +50% ở mốc 200, tối đa +70% ở mốc 278; Ascension +75% ở mốc 200, tối đa +255% ở mốc 518. Xem <Link to="/guides/sword-x-staff-daily-dungeon">Daily Dungeon</Link> để biết vì sao 2× quan trọng hơn.</li>
        <li>Từ mốc 204 (16.280 Primostar), Astral Pact còn tăng sản lượng Material Realms, tới +50% mỗi Realm.</li>
      </ul>

      <h3 id="goals">Nên nhắm bao nhiêu Primostar</h3>
      <p>Mức người chơi lâu năm thường nhắm tới vào cuối mỗi mùa, theo mức nạp (tổng cộng dồn):</p>
      <Tabs>
        {GOALS.map(([name, range, rows]) => (
          <Tab label={name.split(' · ')[0]} key={name}>
            <p><strong>{name}</strong> <span className="muted">({range})</span></p>
            <table className="data-table">
              <thead><tr><th className="num">Tổng Primostar</th><th>Phù hợp với</th></tr></thead>
              <tbody>{rows.map(([n, who]) => <tr key={n}><td className="num">{n}</td><td>{who}</td></tr>)}</tbody>
            </table>
          </Tab>
        ))}
      </Tabs>
      <Alert title="“Dừng ở đây” nghĩa là gì">
        <p>Qua mốc đó, mỗi Primostar thêm tốn rất nhiều tài nguyên mà chỉ đổi được khoảng 1% chỉ số. Nếu bạn nạp ít hoặc vừa, dừng đúng mốc rồi dồn tài nguyên sang thứ giữ lại được (cổ vật, Fantomon) sẽ lời hơn.</p>
      </Alert>

      <hr />

      <h2 id="season-2">Lịch Season 2 (Loong Haven)</h2>
      <p>Ngày tính từ ngày Loong Haven mở trên server. Season 2 bắt đầu cho nhân vật của bạn khi đạt <strong>Lv 130</strong> (Season 1 là Lv 100).</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Ngày</th><th>Mở</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Dungeon Demonseal Gorge (Normal, Hard)</td></tr>
            <tr><td>14</td><td>Dungeon Warlord's Rest (cần Lv 130)</td></tr>
            <tr><td>15</td><td>Bản đồ mùa Acme Nexus (vùng cuối mở ngày 59)</td></tr>
            <tr><td>27</td><td>Dungeon Cloudcrest Temple</td></tr>
            <tr><td>32</td><td>Gacha cổ vật Ethereal Oracle</td></tr>
            <tr><td>40</td><td>Dungeon Bladeshire</td></tr>
            <tr><td>46</td><td>Sự kiện Fantomon Advent of <Tip>Pandarial</Tip></td></tr>
            <tr><td>53</td><td>Dungeon Celestship (có Purgatory)</td></tr>
          </tbody>
        </table>
      </div>
      <p>Theo level nhân vật: Lv 106 thăng class tier IV (gặp Ming ở Nimbuville, sau Loong Haven V), Lv 108 tiến hoá Fantomon, Lv 116 mở Split Mirage.</p>

      <hr />

      <h2 id="kingdom-shop">Kingdom Shop</h2>
      <p>Mỗi kingdom có một shop trả bằng tiền tệ riêng của kingdom đó. Shop có <strong>4 bậc</strong>: bậc 1 mở khi tới kingdom, bậc 2, 3, 4 mở khi bạn đã <strong>tiêu tổng cộng 3.500, 8.000 và 13.000</strong> tiền của shop. Hàng tính theo tài khoản và <strong>không tự làm mới</strong>.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Kingdom</th><th>Mùa</th><th>Tiền tệ</th><th className="num">Mua hết hàng có giới hạn</th></tr></thead>
          <tbody>{SHOPS.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="num">{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 id="shop-priority">Nên mua gì trước</h3>
      <ol>
        <li><strong>Ô giảm 90% và 70%</strong>: Stellatie, Refined Ore, Covenite, Mythic Auroral Badge. Ô giảm 90% chỉ tốn 10% giá của chính món đó ở ô bên cạnh. Mua chúng trước còn giúp mở bậc shop nhanh hơn, vì số tiền thực trả được tính vào tiến độ.</li>
        <li><strong>Covenite</strong> (bậc 3 và 4): Goddess Prayer ra skill của đúng class hiện tại, giá trị hơn Stellatie.</li>
        <li><strong>Auroral Badge</strong> các loại (đều đang giảm giá) để quay gacha cổ vật.</li>
        <li><strong>Lucky Ticket và Gateway Key</strong>: mỗi bậc chỉ có 1 cái.</li>
        <li><strong>Chìa khoá bản đồ</strong> của kingdom (Withering Potion, Magic Drill…) nếu còn chướng ngại chưa phá.</li>
        <li>Quà đồng hành không giới hạn: chỗ tiêu tiền thừa khi đã mua hết hàng có giới hạn.</li>
      </ol>
      <p><strong>Season Shop</strong> trả bằng Fatum Sigil và chỉ bán đồ trang trí (Skill Chroma, Visage vũ khí, ngoại hình tượng Nữ thần…), không ảnh hưởng sức mạnh. Gameplay Rating SSS cuối mùa cho 1.200 Fatum Sigil.</p>
      <p><Img src="guides/season-upgrade.webp" alt="sword x staff astral pact" /></p>

      <hr />

      <p className="muted"><small>Nguồn số liệu: hệ số điểm và mốc Astral Pact từ dữ liệu game (bộ công cụ của kakotheris và Purrwikimania); lịch Season 2, mốc level mở tính năng từ Purrwikimania; mục tiêu Primostar theo mức nạp tổng hợp từ cộng đồng. Cập nhật 12/2026.</small></p>
    </>
  );
}
