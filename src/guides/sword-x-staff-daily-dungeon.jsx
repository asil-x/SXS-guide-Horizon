import { Link } from 'react-router-dom';
import { Alert, Img, Tip } from '../components/guide';

export const meta = {
  title: 'Daily Dungeon (hầm ngục hằng ngày)',
  desc: 'Lịch mở dungeon Season 2, Power cần cho từng độ khó, hạng S, rương xếp hạng và vì sao 2× Rating Reward thắng Ascension.',
  order: 3,
  category: 'guide',
  cover: 'guides/dungeon-guide.webp',
  icon: 'treasures/treasure_61003.png',
  topic: 'farm',
};

export default function Page() {
  return (
    <>
      <p>Daily Dungeon là nguồn trang bị chính của game. Mỗi kingdom có 3–5 dungeon mở dần theo ngày, mỗi dungeon có nhiều độ khó, và đồ tốt nhất của mùa (có set, có Season Level cao) chỉ rơi ở các dungeon mở muộn và độ khó cao.</p>
      <p>Mỗi ngày bạn có 2 lượt miễn phí, mua thêm được 2 lượt bằng <Tip>Dawnium</Tip> (100 và 150). Nếu Dawnium dư, mua đủ mỗi ngày là cách tiêu Dawnium đáng nhất cho trang bị.</p>
      <p><Img src="guides/daily-dungeon-sxs.webp" alt="sword x staff daily dungeon" /></p>

      <hr />

      <h2 id="season-2">Dungeon Season 2 (Loong Haven)</h2>
      <p>Ngày tính từ ngày Loong Haven mở trên server của bạn. Con số trong bảng là <strong>Power</strong> cần cho từng độ khó.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Dungeon</th><th>Mở</th><th className="num">Normal</th><th className="num">Hard</th><th className="num">Nightmare</th><th className="num">Purgatory</th><th>Đồ rơi (set)</th></tr></thead>
          <tbody>
            <tr><td>Demonseal Gorge</td><td>Ngày 1</td><td className="num">Không cần</td><td className="num">2.35M</td><td className="num">–</td><td className="num">–</td><td>Jade (không set)</td></tr>
            <tr><td>Warlord's Rest</td><td>Ngày 14, cần Lv 130</td><td className="num">3.55M</td><td className="num">5M</td><td className="num">6M</td><td className="num">–</td><td>Ink: Assimilation, Indomitable</td></tr>
            <tr><td>Cloudcrest Temple</td><td>Ngày 27</td><td className="num">6.2M</td><td className="num">7.7M</td><td className="num">9.8M</td><td className="num">–</td><td>Cloud: Cratering, Ephemeral</td></tr>
            <tr><td>Bladeshire</td><td>Ngày 40</td><td className="num">10M</td><td className="num">12.5M</td><td className="num">15.8M</td><td className="num">–</td><td>Crimson: Pursuit, Masterful</td></tr>
            <tr><td>Celestship</td><td>Ngày 53</td><td className="num">16.5M</td><td className="num">20M</td><td className="num">24.5M</td><td className="num">40M</td><td>Qilin's: Immolation, Cold; Celestial: Chanting Prelude</td></tr>
          </tbody>
        </table>
      </div>
      <p>Hiệu ứng từng set và set nào hợp class nào xem trong bài class: <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>, <Link to="/guides/sword-x-staff-how-to-play-knight">Knight</Link>, <Link to="/guides/sword-x-staff-how-to-play-sorcerer">Sorcerer</Link>, <Link to="/guides/sword-x-staff-how-to-play-sage">Sage</Link>.</p>
      <Alert type="red" title="Đồ Season 1 mất sức mạnh khi sang Season 2">
        <p>Phần lớn chỉ số của đồ dungeon nằm ở <strong>Season Level</strong> của món đồ, và Season Level chỉ có tác dụng khi món đồ thuộc đúng mùa server đang chạy. Sang Season 2, vũ khí Hellhold (Season Level 90) tụt từ khoảng 18,900 ATK chính xuống khoảng 2,000, trong khi vũ khí Jade của Demonseal Gorge (lv 130) đã có khoảng 4,460. Hãy thay đồ ngay từ ngày đầu Season 2. Mức cường hoá (+N) gắn với ô trang bị nên không mất.</p>
      </Alert>

      <h3 id="unlock">Điều kiện mở độ khó</h3>
      <ul>
        <li><strong>Power</strong> đủ con số trong bảng. Game kiểm tra lại mỗi lần bạn vào hàng chờ, nên ngày đánh cũng phải đủ Power.</li>
        <li><strong>Hạng S ở độ khó thấp hơn</strong> của cùng dungeon: Hard cần S ở Normal, Nightmare cần S ở Hard, Purgatory cần S ở Nightmare.</li>
        <li>Vùng chứa dungeon trên bản đồ kingdom phải là <strong>Blessed Land</strong> (đã kích hoạt tượng hoặc khám phá 100%).</li>
        <li>Dungeon thứ hai của mỗi kingdom cần level nhân vật (Warlord's Rest cần Lv 130).</li>
        <li>Từ Champion I, nếu bậc của bạn cao hơn bậc của dungeon thì được bỏ qua yêu cầu Power (game gọi là <em>Rank Overpower</em>).</li>
        <li>Khi server bật <strong>Nexus Surge</strong>, mỗi ngày tính gấp đôi cho lịch mở của kingdom mới nhất.</li>
      </ul>

      <hr />

      <h2 id="rewards">Một lượt dungeon trả gì</h2>
      <ul>
        <li><strong>Đồ rơi ở phòng:</strong> mỗi phòng Elite, Boss và boss cuối rơi 1 món. Khi nhận, mỗi món có một lần thử nâng lên bậc chất lượng trên: Rare → Epic 30%, Epic → Legendary 20%, Legendary → Mythic chỉ 0.5%.</li>
        <li><strong>Rương xếp hạng:</strong> 1 rương cuối lượt theo hạng của bạn. Ở độ khó cao, rương này cho mảnh Mythic và có tỉ lệ ra thẳng một món Mythic hoặc Divine.</li>
        <li><strong>Mảnh trang bị:</strong> đủ 100 mảnh đổi được một món tuỳ chọn. Khi mở dungeon mới, mảnh của dungeon cũ chỉ còn phân giải được, nên đừng giữ một đống mảnh cũ.</li>
      </ul>
      <p>Ví dụ Gate of Genesis Hard, hạng S: rương cho 96.1% là 10 mảnh Mythic, 2.8% một món Mythic, 1.1% một món Divine, tức khoảng <strong>0.135 món Mythic trở lên mỗi lượt</strong>. Hai lần thử nâng bậc ở phòng boss chỉ đáng khoảng 0.01. <strong>Đồ endgame đến từ rương, không phải từ phòng.</strong></p>

      <h3 id="ranking">Hạng S</h3>
      <p>Hạng chỉ phụ thuộc bạn đi được bao xa, không phụ thuộc các ô bạn chọn trên đường. Hạ được boss là chắc chắn hạng S. Vì rương cuối là phần giá trị nhất, hãy chọn đường để tới được boss chứ đừng chọn ô "an toàn" hay ô "nhiều quà".</p>

      <hr />

      <h2 id="boosting-drops">Tăng phần thưởng: 2× Rating Reward hay Ascension</h2>
      <ul>
        <li><strong>2× Rating Reward Rate:</strong> tỉ lệ rương xếp hạng được trả hai lần.</li>
        <li><strong>Gear Drop Ascension Rate</strong> (có dòng ghi là Promotion Rate): tăng tỉ lệ đồ rơi ở phòng được nâng bậc.</li>
      </ul>
      <p>Số món Mythic trở lên nhận thêm sau 100 lượt Gate of Genesis Hard, hạng S:</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Nguồn</th><th className="num">2× Rating</th><th className="num">Ascension</th><th className="num">2× hơn</th></tr></thead>
          <tbody>
            <tr><td>1 dòng kingdom cũ (2× +5%, Ascension +10%)</td><td className="num">+0.68</td><td className="num">+0.1</td><td className="num">6.8 lần</td></tr>
            <tr><td>1 dòng kingdom mới (2× +10%, Ascension +20%)</td><td className="num">+1.35</td><td className="num">+0.2</td><td className="num">6.8 lần</td></tr>
            <tr><td>Astral Pact mốc 200 (2× +50%, Ascension +75%)</td><td className="num">+6.75</td><td className="num">+0.75</td><td className="num">9 lần</td></tr>
          </tbody>
        </table>
      </div>
      <p>Dòng 2× chỉ có nửa số % so với dòng Ascension nhưng mang về gần <strong>7 lần</strong> nhiều đồ hơn, vì nó nhân đôi cả rương. Từ Nightmare trở lên càng nên bỏ Ascension: rương ở đó trả đồ Divine, còn Ascension chỉ nâng đồ phòng lên Mythic.</p>
      <p className="muted"><small>Cả hai lần roll diễn ra trên server. Cách tính trên hiểu Ascension là nhân với tỉ lệ gốc, khớp với quan sát của người chơi nhưng chưa được game xác nhận.</small></p>

      <h3 id="lines">Dòng chỉ số trên trang bị</h3>
      <p>Mỗi dungeon chỉ dùng dòng mang tên kingdom của nó. Dòng của kingdom khác không có tác dụng.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Kingdom</th><th className="num">2× Rating Reward</th><th className="num">Ascension</th><th>Món nào ra được dòng</th></tr></thead>
          <tbody>
            <tr><td>Verdantglade, Cinder Ridge, Aqualis</td><td className="num">+5%</td><td className="num">+10%</td><td>Hầu hết các ô, từ Epic trở lên</td></tr>
            <tr><td>Loong Haven trở đi</td><td className="num">+10%</td><td className="num">+20%</td><td><strong>Chỉ vũ khí phụ</strong> Mythic và Divine (Orb, Spellbook, Shield, Gloves)</td></tr>
          </tbody>
        </table>
      </div>
      <Alert type="blue" title="Từ Season 2 chỉ còn một ô cho dòng dungeon">
        <p>Ở Season 1 bạn có thể làm cả một bộ đồ farm với dòng 2× trên mọi món. Từ đồ Loong Haven, chỉ vũ khí phụ Mythic và Divine ra được dòng này, nên hãy giữ một vũ khí phụ có dòng <strong>[Loong Haven Dungeon] 2× Rating Reward Rate</strong> và đổi vào trước khi đánh dungeon.</p>
      </Alert>

      <h3 id="other-sources">Nguồn 2× khác</h3>
      <ul>
        <li><strong><Tip>Lucky Statue</Tip></strong> (cổ vật từ Grand Treasure Hunt): +10% 2× Rating Reward ở 0 sao, tới +40% ở 6 sao. Đeo trước khi đánh, đánh xong tháo ra.</li>
        <li><strong>Astral Pact</strong> (mở bằng Primostar, giữ qua các mùa): 2× Rating Reward +2% ở mốc 6, +50% ở mốc 200, tối đa +70% ở mốc 278. Ascension +3% ở mốc 2, +75% ở mốc 200, tối đa +255% ở mốc 518. Có tác dụng ở mọi dungeon.</li>
      </ul>
      <p><Img src="guides/lucky-statue.webp" alt="sword x staff lucky statue" /></p>

      <hr />

      <h2 id="season-end">Cuối mùa: để dành lượt</h2>
      <p>Bạn tích được tối đa <strong>4 lượt nhận thưởng</strong>. Một ngày trước khi mùa kết thúc, ngừng nhận thưởng dungeon; reset ngày cộng thêm 2 lượt, nên bạn vào mùa mới với 6 lượt. Đây đúng là lúc nên dùng: đồ mùa cũ vừa mất Season Level, còn đồ Jade của dungeon đầu mùa mới đã mạnh hơn hẳn.</p>
      <p>Phần thưởng nhận lại qua Reward Retrieval vẫn được tính cả 2× Rating Reward lẫn Ascension.</p>

      <hr />

      <p className="muted"><small>Nguồn số liệu: yêu cầu mở dungeon, lịch mở, bảng rương, tỉ lệ nâng bậc và dòng chỉ số dungeon từ dữ liệu game trên Purrwikimania. Cập nhật 12/2026.</small></p>
    </>
  );
}
