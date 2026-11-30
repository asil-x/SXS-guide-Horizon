import { Alert, Build, Con, Pro, ProsCons, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn chơi Knight',
  desc: 'Tank tuyến đầu, bảo vệ cả đội.',
  order: 2,
  short: 'Knight',
  category: 'class',
  cover: 'skills/classes/knight.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Knight là tuyến đầu chuyên trách của Sword x Staff, lối chơi xoay quanh việc <strong>đỡ đòn và chuyển chúng thành sát thương phản lại thông qua</strong> <Tip>Rebound</Tip>, đồng thời có thể chuyển sang lối Glass Cannon khi đánh boss nếu đã có người khác lo tank.</p>
      <ProsCons id="pros-cons" title="Điểm mạnh & điểm yếu của Knight">
        <Pro>Rebound cực kỳ hiệu quả trước kẻ địch đánh nhiều hit và các bầy quái AoE</Pro>
        <Pro>Một trong những class an toàn nhất để vượt màn chênh lệch lực chiến lớn, nhờ đỡ đòn ổn định và nhiều lớp phòng thủ</Pro>
        <Pro>Lựa chọn Glass Cannon cho phép chuyển sang build DPS ở những nội dung đã có người tank</Pro>
        <Pro>Ở các tier cao có rất nhiều cách bảo vệ cả đội: Taunt, khiên cho đồng minh yếu máu, giảm sát thương diện rộng và gánh đòn thay đồng minh</Pro>
        <Con>Thứ tự ưu tiên chỉ số rắc rối hơn so với các class DPS thuần</Con>
        <Con>Build tank thuần gây sát thương chậm, vì phần lớn sát thương đến từ phản đòn nên phụ thuộc vào việc kẻ địch có đánh bạn hay không</Con>
        <Con>Glass Cannon cần điều kiện thuận lợi mới dùng an toàn: phải có tank riêng hoặc quái gây áp lực thấp</Con>
      </ProsCons>
      <Alert title="Hãy thử nghiệm build!">
        <p><strong>Hãy nhớ đây chỉ là khung mẫu</strong> để bạn điều chỉnh theo trang bị, lối chơi, skill và Fantomon của mình.</p>
      </Alert>

      <hr />

      <h2 id="best-stats">Chỉ số tốt nhất</h2>
      <p>Knight có hai thứ tự ưu tiên chỉ số khác nhau, tuỳ vào build bạn dùng.</p>
      <p>Với Reflect Tank, sát thương của bạn tăng theo việc đỡ đòn ổn định. <strong>Block %</strong> và <strong>Block Rate</strong> là bắt buộc để build hoạt động, còn <strong>Physical Mastery</strong> quyết định lượng sát thương mà <Tip>Rebound</Tip> phản lại kẻ địch.</p>
      <p>Sau đó, <strong>Defense %</strong>, <strong>Flat Defense</strong>và kháng nguyên tố giúp bạn trụ lâu hơn nữa.</p>
      <p>Với build <strong>Glass Cannon</strong>, hãy xây chỉ số như mọi DPS vật lý khác. <strong>Physical Mastery</strong> trước, sau đó <strong>Crit Rate</strong> và <strong>Crit Damage</strong>, tiếp theo là <strong>Attack %</strong> và <strong>Flat Attack</strong>.</p>
      <p>Vài lưu ý áp dụng cho cả hai build:</p>
      <ul>
        <li>Damage Increase và Damage Reduction là chỉ số mạnh nhưng chủ yếu đến từ các hệ thống ngoài trang bị, đừng cố săn chúng trên trang bị</li>
        <li>Elemental Aegis là chỉ số phòng thủ mạnh, nhưng cũng chủ yếu đến từ hệ thống khác, nên không cần nhắm tới trên trang bị</li>
        <li>Effect Hit và Effect Resistance hiện ít giá trị, không đáng ưu tiên hơn các chỉ số cốt lõi khác</li>
        <li>Reflect Tank không cần Crit Resistance. Đòn đã bị đỡ thì không thể chí mạng, nên đầu tư vào Block hiệu quả hơn</li>
      </ul>

      <h3 id="best-stats-detail">Chi tiết hơn</h3>
      <ul>
        <li><strong>Bonus sẵn của class:</strong> nhánh Knight được cộng Block Rate: +10% (Knight), +15% (Paladin), +20% từ Guardian trở đi. Chỉ số gốc nghiêng về HP và DEF; từ Templar trở đi DEF cao nhất trong 4 nhánh.</li>
        <li><strong>Block hoạt động thế nào:</strong> tỉ lệ đỡ = Block Rate của bạn trừ Accuracy của địch. Đòn bị đỡ không thể chí mạng, và sát thương bị chia cho 1 + Block Efficiency (mặc định 100%, tức giảm một nửa; tối thiểu chia 1.5).</li>
        <li><strong>Block Efficiency hay Crit RES</strong> (hai dòng cùng đi kèm Block Rate): giữ Block Efficiency nếu tỉ lệ đỡ của bạn cao (trên khoảng 61–75%, thường là khi đánh boss); giữ Crit RES nếu tỉ lệ đỡ thấp hơn, ví dụ gặp địch có nhiều Accuracy. Crit RES hết tác dụng khi đã vượt Crit Rate của địch cộng 5%.</li>
        <li><strong>Block Rate dạng số cố định giảm mạnh theo level:</strong> Block Rate từ vũ khí phụ là số cố định (đầy đủ ở Season 2: 194% ở level 130 nhưng chỉ còn 20% ở level 200). Càng lên cao càng phải dựa vào nguồn % như cổ vật, set, cây Fantomon, companion và dòng phụ Block Rate % (tối đa +16%).</li>
        <li><strong>Reflect Tank:</strong> sát thương phản đòn của <Tip>Rebound</Tip> không chí mạng và không bị đỡ, nên Crit Rate/Crit DMG không giúp gì cho phần sát thương này.</li>
        <li><strong>Dòng phụ trang bị nên giữ:</strong> Block Rate %, DEF % (tối đa +40%), dòng <em>Gains X% of Effect RES as DEF</em> cho tank; build Glass Cannon thì giữ ATK %, Crit Rate % và dòng <em>Gains X% of DEF as ATK</em>.</li>
      </ul>

      <hr />

      <h2 id="fantomons">Fantomons</h2>
      <p><Tip>Nyxarchon</Tip> là lựa chọn tốt nhất cho build <strong>Glass Cannon</strong> nhờ có thêm ô charm và chỉ số gốc cao hơn.</p>
      <p>Với tank thật sự, <Tip>Armopi</Tip> là pet mặc định, vì lớp khiên thêm (và buff DEF) rất tốt cho mọi đội hình phòng thủ. Nếu quay xui, <Tip>Boaro</Tip> có thể dùng tạm cho tới khi có <Tip>Armopi</Tip>.</p>

      <hr />

      <h2 id="companions">Companions</h2>
      <p>Companion cho chỉ số bị động ở các mốc cấp nhất định, nên hãy tập trung nâng vài companion có lợi trực tiếp cho class lên cấp 50 trước, rồi mới nâng hết.</p>
      <p><strong>MỌI CLASS đều được lợi từ DMG Boost và Reduction</strong> để vừa tăng sát thương vừa tăng khả năng sống sót.</p>
      <p>Với build <strong>Reflect Tank</strong>, ưu tiên companion cho <strong>Block Rate</strong> như <Tip>Braulio</Tip>, <Tip>Darkness</Tip> hoặc <Tip>Mayoi</Tip>.</p>
      <p>Với build <strong>Glass Cannon</strong>, ưu tiên <strong>Attack</strong> và <strong>Physical Mastery</strong> để giữ sát thương ở mức cạnh tranh. <Tip>Akane</Tip>, <Tip>Hermes</Tip>, <Tip>Jiangwang</Tip> và <Tip>Ophelia</Tip> là lựa chọn tốt ở đây.</p>

      <hr />

      <h2 id="gems">Gems</h2>
      <Alert type="blue" title="Bậc Gem">
        <p>Mình lấy gem T10 làm ví dụ, nhưng <strong>bậc càng cao thì chỉ số càng tốt</strong>. Gem có từ T1 tới T15.</p>
      </Alert>
      <p><Tip>T10 Obsidian</Tip> tốt cho mọi class, vì ai cũng cần thêm sát thương dù chơi kiểu gì.</p>
      <p><Tip>T10 Moonstone</Tip> cũng khá phổ biến với mọi class để tăng khả năng sống sót.</p>
      <p>Với Knight, <Tip>T10 Sapphire</Tip> là lựa chọn tuyệt vời để tăng DEF, còn <Tip>T10 Beryl</Tip> giúp có thêm HP.</p>
      <p>Nếu đi build glass cannon, chỉ cần tập trung gem tấn công như <Tip>T10 Ruby</Tip> và <Tip>T10 Amethyst</Tip>.</p>

      <hr />

      <h2 id="builds">Builds</h2>
      <Alert type="blue" title="Cập nhật build 11/2026">
        <p>Build gắn nhãn <strong>Meta (top server)</strong> là bộ skill mà người chơi top đang dùng thật, lấy từ bảng xếp hạng hai server Holy Radiance và Jade Tide (dữ liệu của Purrwikimania). Build <strong>PvP</strong> lấy từ các loadout PvP được cộng đồng bình chọn cao nhất. Các build còn lại là lựa chọn thay thế cho từng tình huống.</p>
        <p>Class từ tier 6 trở lên chưa có người chơi top để đối chiếu, nên build ở đó vẫn là gợi ý dựa trên mô tả skill.</p>
        <p>Tier 1–3 (đang ở season 1) được đối chiếu với loadout cộng đồng và vài người chơi top còn ở tier 3.</p>
        <p>Build gắn nhãn <strong>PvP (Horizon xếp)</strong> là bộ do Horizon tự xếp cho class chưa có loadout PvP được kiểm chứng, theo một công thức chung: <strong>1 technique mở đầu</strong> (không hồi chiêu đầu trận, buff trước trận hoặc áp sát), <strong>2 technique sát thương đơn mục tiêu mạnh nhất</strong>, <strong>1 technique khống chế hoặc giải buff</strong>; charm gồm <strong>1 charm cứu mạng</strong> (mạng thứ hai hoặc khiên khi thấp máu), <strong>2 charm tăng sát thương</strong> đúng hệ của technique và <strong>1 charm tốc độ hoặc phòng thủ</strong>. Hãy coi đây là điểm khởi đầu và chỉnh theo cấp skill của bạn.</p>
      </Alert>
      <Tabs big>
        <Tab label="Warrior" icon="skills/classes/warrior.png">
          <p>Đầu game bạn bị giới hạn bởi số technique có được, nhưng Warrior có lựa chọn tốt cho cả AoE lẫn đơn mục tiêu ngay từ đầu.</p>
          <p><strong>Block Rate mạnh bất ngờ ở giai đoạn này</strong>, đầu tư sớm sẽ khiến bạn gần như bất khả xâm phạm ở nhiều nội dung so với Mage.</p>
          <Tabs>
            <Tab label="AoE">
              <Build
                techniques={[
                  'Leap Attack',
                  'Mountain Collapse',
                  'Gravity Pull',
                  'Whirlwind Slash',
                ]}
                charms={[
                  'Blade of Lament',
                  'Insightful Eye',
                  'Block Awareness',
                  'Blade Tempest',
                ]}
              />
              <p><strong>Build AoE mạnh, cân cả sát thương lẫn khả năng sống sót.</strong></p>
              <p>Đổi <Tip>Blade Tempest</Tip> sang <Tip>Strength Rules</Tip> nếu đánh kẻ địch kháng gió.</p>
              <p>Với nội dung dễ hơn, bỏ <Tip>Gravity Pull</Tip> và <Tip>Blade of Lament</Tip>, thay bằng lựa chọn tấn công hơn.</p>
              <p><em>Quan trọng: chỉ bỏ <Tip>Blade of Lament</Tip> nếu khả năng sống sót không thành vấn đề.</em></p>
              <p>Block Rate rất mạnh, nhưng nếu thiếu sát thương bạn có thể đổi <Tip>Block Awareness</Tip> sang <Tip>Counter Blade</Tip>, nhất là khi đánh cận chiến.</p>
            </Tab>
            <Tab label="Đơn mục tiêu">
              <Build
                techniques={[
                  'Leap Attack',
                  'Lion Combo',
                  'Quadrant Slash',
                  'Heavy Impact',
                ]}
                charms={[
                  'Blade of Lament',
                  'Insightful Eye',
                  'Block Awareness',
                  'Blade Tempest',
                ]}
              />
              <p><strong>Build đơn mục tiêu, tập trung vào sát thương ổn định.</strong></p>
              <p>Dùng chung bộ charm với build AoE, nên dễ chuyển qua lại tuỳ nội dung bạn đang chơi.</p>
              <p>Với nội dung dễ hơn, có thể bỏ <Tip>Blade of Lament</Tip>, thay bằng lựa chọn tấn công hơn.</p>
              <p><em>Quan trọng: chỉ bỏ <Tip>Blade of Lament</Tip> nếu khả năng sống sót không thành vấn đề.</em></p>
              <p>Block Rate rất mạnh, nhưng nếu thiếu sát thương bạn có thể đổi <Tip>Block Awareness</Tip> sang <Tip>Counter Blade</Tip>, nhất là khi đánh cận chiến.</p>
            </Tab>
            <Tab label="PvP (Horizon xếp)">
              <Build
                techniques={['Boiling Bloodlust', 'Leap Attack', 'Lion Combo', 'Heavy Impact']}
                charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Pure Protection']}
              />
              <p>Mở đầu bằng <Tip>Boiling Bloodlust</Tip> (tăng Crit Rate và Crit DMG 4 lượt, không hồi chiêu đầu trận), <Tip>Leap Attack</Tip> để áp sát, <Tip>Lion Combo</Tip> đánh 3 hit, <Tip>Heavy Impact</Tip> hất tung đối thủ.</p>
              <p><Tip>Insightful Eye</Tip> và <Tip>Warrior's Essence</Tip> tăng sát thương, <Tip>Blade of Lament</Tip> hút máu theo mỗi đòn, <Tip>Pure Protection</Tip> tạo khiên mỗi khi tụt dưới 50% HP.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Knight" icon="skills/classes/knight.png">
          <p>Knight mang tới người bạn thân mới của bạn: <Tip>Rebound</Tip>, chuyển các lần đỡ đòn thành sát thương phản lại. Đây là lúc class bắt đầu vận hành đúng như thiết kế.</p>
          <p>Đây cũng sẽ là build chính cho hầu hết nội dung.</p>
          <Alert type="red" title="LƯU Ý QUAN TRỌNG">
            <p><strong>Nội dung đánh nhóm</strong>: <Tip>Heart of Challenge</Tip> là bắt buộc với Reflect Tank khi đánh party. Không có nó bạn sẽ mất kiểm soát việc ai đang đánh mình, và <Tip>Rebound</Tip> kích hoạt kém ổn định hơn.</p>
            <p><strong>Block Rate giờ là tối quan trọng</strong>: Sát thương phụ thuộc vào việc đỡ đòn ổn định. Hãy đầu tư vào nó qua trang bị và charm.</p>
            <p><strong>Physical Mastery</strong>: Cách chính để <Tip>Rebound</Tip> tăng sát thương phản lại. Đừng bỏ qua chỉ số này trên trang bị, kể cả ở build tank.</p>
          </Alert>
          <br />
          <Tabs>
            <Tab label="Reflect Tank">
              <Build
                techniques={[
                  'Luminous Shield',
                  'Valor Surge',
                  'Leap Attack',
                  'Guardian Ring',
                ]}
                charms={[
                  'Block Awareness',
                  'Counter Blade',
                  'Rebound',
                  'Iron Fortress',
                ]}
              />
              <p><strong>Trụ vững trước đòn đánh nhờ đỡ đòn ổn định, rồi để <Tip>Rebound</Tip> phản sát thương đó lại.</strong></p>
              <p>Mỗi lần đỡ đòn kích hoạt <Tip>Rebound</Tip> một lần, nên build này đặc biệt mạnh trước đòn đánh nhiều hit, bầy quái AoE và kẻ địch tấn công liên tục.</p>
              <p>Một skill đánh 5 hit sẽ kích hoạt <Tip>Rebound</Tip> 5 lần riêng biệt.</p>
              <p><strong>Đổi tuỳ tình huống:</strong></p>
              <ul>
                <li><Tip>Valor Surge</Tip>: Buff và giải hiệu ứng. Mạnh cả khi solo lẫn đánh nhóm nhưng không bắt buộc</li>
                <li><Tip>Heart of Challenge</Tip>: Khiêu khích diện rộng, bắt buộc khi đánh nhóm, trừ khi bạn chơi build glass cannon</li>
                <li><Tip>Heavy Impact</Tip>: Sát thương bùng nổ cho boss và PvP</li>
                <li><Tip>Whirlwind Slash</Tip>: Thêm DPS diện rộng</li>
                <li><Tip>Boiling Bloodlust</Tip>: Tăng DPS, không bắt buộc</li>
              </ul>
            </Tab>
            <Tab label="PvP (cộng đồng)">
              <Build
                techniques={['Luminous Shield', 'Heavy Impact', 'Stunning Strike', 'Lion Combo']}
                charms={["Warrior's Essence", 'Strength Rules', 'Block Awareness', 'Rebound']}
              />
              <p>Build PvP của cộng đồng khi cấp skill còn thấp. <Tip>Luminous Shield</Tip> tăng Block ngay lượt đầu, <Tip>Stunning Strike</Tip> có 40% gây Stun, <Tip>Heavy Impact</Tip> hất tung, <Tip>Lion Combo</Tip> đánh 3 hit (có thể đổi sang <Tip>Edge Strike</Tip>).</p>
              <p>Trong PvP khiên bị giảm hiệu quả nên build thiên về sát thương: <Tip>Warrior's Essence</Tip> và <Tip>Strength Rules</Tip> tăng ATK và Physical Mastery, <Tip>Block Awareness</Tip> và <Tip>Rebound</Tip> phản đòn khi chặn.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Paladin" icon="skills/classes/paladin.png">
          <p>Nâng class lên Paladin mở rộng bộ kỹ năng đáng kể và mở ra build <strong>Glass Cannon</strong>, một lựa chọn khả thi cho nội dung đánh boss.</p>
          <p>Reflect Tank vẫn là build tổng quát mạnh nhất, nhưng giờ bạn có thể linh hoạt đổi hướng tuỳ yêu cầu của trận đấu.</p>
          <Alert type="red" title="LƯU Ý QUAN TRỌNG">
            <p><strong>Nội dung đánh nhóm</strong>: <Tip>Heart of Challenge</Tip> là bắt buộc với Reflect Tank khi đánh party. Không có nó bạn sẽ mất kiểm soát việc ai đang đánh mình, và <Tip>Rebound</Tip> kích hoạt kém ổn định hơn.</p>
            <p><strong>Điều kiện dùng Glass Cannon</strong>: Chỉ chuyển sang build này khi đã có tank riêng, hoặc khi sát thương nhận vào đủ thấp để không phải lo sống sót.</p>
          </Alert>
          <br />
          <Tabs>
            <Tab label="Reflect Tank">
              <Build
                techniques={[
                  'Luminous Shield',
                  'Valor Surge',
                  'Heart of Challenge',
                  'Guardian Ring',
                ]}
                charms={[
                  'Block Awareness',
                  'Block Mastery',
                  'Rebound',
                  'Iron Fortress',
                ]}
              />
              <p><Tip>Heart of Challenge</Tip> thi triển trước trận và Taunt mọi kẻ địch trong 3 ô, nên đòn đánh dồn về bạn ngay từ đầu và <Tip>Rebound</Tip> kích hoạt đều hơn.</p>
              <p><strong>Đổi tuỳ tình huống:</strong></p>
              <ul>
                <li><Tip>Valor Surge</Tip>: Buff và giải hiệu ứng. Mạnh cả khi solo lẫn đánh nhóm nhưng không bắt buộc</li>
                <li><Tip>Leap Attack</Tip>: Khi farm một mình có thể thay <Tip>Heart of Challenge</Tip> bằng skill này để lao vào cụm quái và gây Armor Break</li>
                <li><Tip>Desperate Protection</Tip>: Khiên khẩn cấp, thay thế cho <Tip>Guardian Ring</Tip></li>
                <li><Tip>Lunarwater Threads</Tip>: Công cụ kéo kẻ địch đánh xa</li>
                <li><Tip>Star Shattering Slash</Tip> / <Tip>Heavy Impact</Tip>: Sát thương bùng nổ cho boss và PvP</li>
                <li><Tip>Whirlwind Slash</Tip>: Thêm DPS diện rộng</li>
                <li><Tip>Boiling Bloodlust</Tip>: Tăng DPS, không bắt buộc</li>
                <li><Tip>Counter Blade</Tip>: Thay thế sớm cho <Tip>Rebound</Tip>, tăng theo Attack. Vẫn có thể dùng cùng <Tip>Rebound</Tip> trong đội hình thiên tank</li>
              </ul>
              <p><strong>Đã đối chiếu:</strong> Paladin còn ở tier 3 trong top 100 Jade Tide dùng đúng bộ này (cả technique lẫn charm), với pet <Tip>Aegiswing</Tip>.</p>
            </Tab>
            <Tab label="Glass Cannon">
              <Build
                techniques={[
                  'Valor Surge',
                  'Leap Attack',
                  'Heavy Impact',
                  'Star Shattering Slash',
                ]}
                charms={[
                  'Strength Rules',
                  'Insightful Eye',
                  'Pursuit of Victory',
                  "Warrior's Essence",
                ]}
              />
              <p><strong>Build sát thương boss khi không cần lo sống sót.</strong> Dùng khi đã có tank riêng hoặc sát thương nhận vào đủ thấp để không cần tank.</p>
              <p>Tập trung hoàn toàn vào tối đa tổng sát thương qua buff và debuff. Ở các trận boss tính sát thương trong số lượt cố định, build này vượt trội hẳn so với Reflect Tank.</p>
              <p><strong>Đổi tuỳ tình huống:</strong></p>
              <ul>
                <li><Tip>Boiling Bloodlust</Tip>: Tăng DPS, không bắt buộc, mạnh hơn ở bậc này vì chỉ số gốc đã cao hơn</li>
                <li><Tip>Guardian Ring</Tip>: Chỉ đáng dùng nếu bạn đã có <Tip>Defensive Assault</Tip></li>
                <li><Tip>Defensive Assault</Tip>: Tạo cộng hưởng với <Tip>Guardian Ring</Tip></li>
                <li><Tip>Feline Dance</Tip>: Tăng Speed để có thêm lượt</li>
                <li><Tip>Blade of Lament</Tip>: Hút máu nếu cần thêm chút an toàn</li>
              </ul>
            </Tab>
            <Tab label="Tank dungeon (Hellhold)">
              <Build
                techniques={['Valor Surge', 'Desperate Protection', 'Lunarwater Threads', 'Heart of Challenge']}
                charms={['Block Mastery', 'Block Awareness', 'Stone Skin', 'Iron Fortress']}
              />
              <p><strong>Build tank dungeon được cộng đồng bình chọn</strong>, làm cho phần đầu Hellhold Nightmare. <Tip>Lunarwater Threads</Tip> gom quái được triệu hồi và quái lao tới, <Tip>Desperate Protection</Tip> tạo khiên cho đồng minh yếu nhất (dùng thay <Tip>Luminous Shield</Tip> vì quái trước boss có giải buff).</p>
              <p><Tip>Stone Skin</Tip> giảm sát thương theo số lần bị đánh, rất hợp khi bị nhiều đòn nhỏ. <Tip>Iron Fortress</Tip> tăng DEF cho cả đội theo DEF của bạn.</p>
              <p><strong>Khi vào boss:</strong> đổi <Tip>Desperate Protection</Tip> sang <Tip>Luminous Shield</Tip> và <Tip>Stone Skin</Tip> sang <Tip>Pure Protection</Tip> (hoặc <Tip>Rebound</Tip> nếu không cần trụ thêm).</p>
            </Tab>
            <Tab label="PvP Arena">
              <Build
                techniques={['Luminous Shield', 'Lion Combo', 'Heavy Impact', 'Star Shattering Slash']}
                charms={['Block Awareness', 'Rebound', 'Strength Rules', 'Insightful Eye']}
              />
              <p>Build Arena của cộng đồng. Khiên bị giảm hiệu quả trong PvP nên tập trung vào sát thương: <Tip>Lion Combo</Tip> để áp sát, <Tip>Heavy Impact</Tip> hất tung, <Tip>Star Shattering Slash</Tip> dồn sát thương.</p>
              <p><Tip>Strength Rules</Tip> rất tốt ở season 1. Nếu <Tip>Luminous Shield</Tip> và <Tip>Block Awareness</Tip> đã đưa Block Rate gần 100%, đổi <Tip>Insightful Eye</Tip> sang <Tip>Block Mastery</Tip>. Đừng cố quay thêm skill tier 3, tier 4 Knight có nhiều skill tốt hơn.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Guardian" icon="skills/classes/guardian.png">
          <p>Guardian là bậc Knight bắt đầu có <strong>sát thương Nước và vòng lặp khiên</strong>: vừa giữ khiên để tăng sát thương, vừa biến lúc khiên vỡ thành một đợt phản công.</p>
          <p><Tip>Swirling Blade</Tip> chuyển 20% sát thương gây ra thành khiên (tối đa 50% Max HP), còn <Tip>Seismic Tide</Tip> là đòn Nước diện rộng 2 ô quanh bản thân. Cùng <Tip>Guardian Ring</Tip>, bạn gần như lúc nào cũng có khiên trên người.</p>
          <p>Ở hướng tank thuần, <Tip>Hamper Strike</Tip> gây Taunt từ xa (vùng 2 ô quanh ô chọn) và <Tip>Oath of Vigil</Tip> gánh 50% sát thương cho adventurer đồng minh yếu máu nhất.</p>
          <Alert type="red" title="Lưu ý quan trọng">
            <p><Tip>Defensive Assault</Tip> chỉ tăng ATK <strong>khi đang có khiên</strong>, nên hãy giữ <Tip>Guardian Ring</Tip> và <Tip>Swirling Blade</Tip> trong bộ skill nếu dùng nó.</p>
            <p><Tip>Ripple Impact</Tip> kích hoạt khi khiên bị phá hoàn toàn: gây sát thương Nước quanh bản thân và 100% gây 3 tầng Cold. Khiên vỡ không còn là thiệt hại mà thành một đòn đánh.</p>
            <p><Tip>Holy Aegis</Tip> tăng cả DEF lẫn độ dày của khiên dựa trên DEF, rất đáng cân nhắc nếu bạn thiên về phòng thủ.</p>
          </Alert>
          <Tabs>
            <Tab label="Meta (top server)">
              <Build
                techniques={['Valor Surge', 'Swirling Blade', 'Light Sword Array', 'Star Shattering Slash']}
                charms={['Block Awareness', 'Holy Aegis', 'Rebound', 'Soul Protection']}
              />
              <p><strong>Build phổ biến nhất của Guardian top server.</strong> <Tip>Valor Surge</Tip> có mặt ở 10/14 Guardian top Jade Tide: thi triển trước trận, tăng sát thương cho đồng minh trong 5 ô và giải 1 debuff.</p>
              <p><Tip>Swirling Blade</Tip> tạo khiên, <Tip>Light Sword Array</Tip> phản đòn bằng Ánh sáng mỗi lần bị đánh, <Tip>Star Shattering Slash</Tip> dồn sát thương vào một mục tiêu. <Tip>Holy Aegis</Tip> và <Tip>Soul Protection</Tip> giữ khiên dày, <Tip>Block Awareness</Tip> tăng tỉ lệ chặn, <Tip>Rebound</Tip> phản đòn.</p>
              <p>Biến thể của người chơi hạng 13: đổi <Tip>Holy Aegis</Tip> và <Tip>Rebound</Tip> sang <Tip>Block Mastery</Tip> và <Tip>Reflective Armor</Tip> (phản sát thương khi có khiên).</p>
              <p><strong>Pet đề xuất: <Tip>Aegiswing</Tip></strong> (10/14 Guardian top đang dùng).</p>
            </Tab>
            <Tab label="Tank đội / PvP 4v4">
              <Build
                techniques={['Valor Surge', 'Heart of Challenge', 'Lunarwater Threads', 'Hamper Strike']}
                charms={['Iron Will', 'Oath of Vigil', 'Block Awareness', 'Soul Protection']}
              />
              <p><strong>Bộ tank 4v4 chuẩn</strong>, được cộng đồng bình chọn, gần giống bộ của Guardian hạng 28 Jade Tide (người này dùng <Tip>Holy Aegis</Tip> thay cho <Tip>Block Awareness</Tip>). <Tip>Heart of Challenge</Tip> Taunt từ trước trận, <Tip>Hamper Strike</Tip> Taunt lại cả cụm từ xa, <Tip>Lunarwater Threads</Tip> kéo kẻ địch về và có thể gây Cold.</p>
              <p><Tip>Iron Will</Tip> giảm sát thương từ kẻ đang bị Taunt, <Tip>Oath of Vigil</Tip> gánh 50% sát thương cho đồng minh yếu máu nhất.</p>
              <p>Nếu cần chạy nhanh hơn tank đối thủ, dùng <Tip>Feline Dance</Tip>. Nếu đội đối thủ không có giải buff, <Tip>Luminous Shield</Tip> có thể thay cho <Tip>Valor Surge</Tip>. <strong>Pet đề xuất: <Tip>Pandarial</Tip></strong>.</p>
            </Tab>
            <Tab label="Nước diện rộng">
              <Build
                techniques={['Lunarwater Threads', 'Seismic Tide', 'Raging Maelstrom', 'Swirling Blade']}
                charms={['Frigid Glint', 'Frigid Aura', 'Pursuit of Victory', 'Defensive Assault']}
              />
              <p><strong>Dùng cho màn nhiều quái và Chaos Invasion.</strong> <Tip>Lunarwater Threads</Tip> kéo mọi kẻ địch trong 5 ô về chỗ bạn, rồi <Tip>Seismic Tide</Tip> và <Tip>Raging Maelstrom</Tip> đánh cả cụm. Kẻ địch kết thúc lượt trong 2 ô quanh bạn còn dính thêm sát thương Nước từ <Tip>Frigid Aura</Tip>.</p>
              <p><Tip>Frigid Glint</Tip> tăng Water Affinity và 100% gây Cold mỗi lần technique gây sát thương Nước, nên <Tip>Pursuit of Victory</Tip> (tăng sát thương lên kẻ địch dính Ailment/Debuff) gần như luôn có hiệu lực. <Tip>Swirling Blade</Tip> tạo khiên để giữ <Tip>Defensive Assault</Tip>.</p>
              <p>Build không có <Tip>Block Awareness</Tip> nên hứng đòn kém hơn. Nếu hay chết, đổi <Tip>Raging Maelstrom</Tip> sang <Tip>Guardian Ring</Tip> để có thêm khiên.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Templar" icon="skills/classes/templar.png">
          <p>Templar đẩy Knight thành <strong>tank bảo vệ đội</strong> đúng nghĩa: thêm cách gây Taunt, giảm sát thương cho cả đội và biến hồi máu thành khiên.</p>
          <p><Tip>Last Stand</Tip> di chuyển tới mục tiêu trong 4 ô và gây Taunt (ưu tiên mục tiêu lớn). <Tip>Sanctified Soul</Tip> giảm sát thương nhận vào cho bản thân và mọi đồng minh trong 4 ô suốt 2 lượt, dùng được ngay từ lượt đầu.</p>
          <p>Ở hướng tấn công, <Tip>Dawnburst</Tip> là đòn Ánh sáng diện rộng 3 ô, còn <Tip>First Light</Tip> tiêu hết khiên đang có để gây sát thương Ánh sáng theo lượng khiên đã tiêu.</p>
          <Alert type="red" title="Lưu ý quan trọng">
            <p><Tip>Healing Shift</Tip> chuyển <strong>mọi lượng hồi máu</strong> bạn nhận thành khiên trong 2 lượt, phần còn dư sẽ quay lại thành HP. Rất mạnh khi đội có healer.</p>
            <p><Tip>Heart of Challenge</Tip> thi triển trước trận, nên kẻ địch bị Taunt ngay từ đầu. Kết hợp với <Tip>Iron Will</Tip> để giảm sát thương từ chúng.</p>
            <p><Tip>Holy Recuperation</Tip> chỉ kích hoạt ở lượt bạn <strong>không</strong> dùng technique nào, nên nó không hợp với build tank cần dùng skill mỗi lượt.</p>
          </Alert>
          <Tabs>
            <Tab label="Meta (top server)">
              <Build
                techniques={['Valor Surge', 'Iron Slashes', 'Last Stand', 'Light Sword Array']}
                charms={['Block Awareness', 'Iron Will', 'Rebound', 'Soul Protection']}
              />
              <p><strong>Bộ của Templar hạng 2 Holy Radiance.</strong> Templar top không chơi tank thuần mà vừa giữ đòn vừa gây sát thương: <Tip>Valor Surge</Tip> có ở 7/9 người, <Tip>Lunarwater Threads</Tip> ở 6/9.</p>
              <p><Tip>Last Stand</Tip> lao tới và Taunt mục tiêu, nên <Tip>Iron Will</Tip> luôn có tác dụng. <Tip>Iron Slashes</Tip> đánh 2 hit vật lý, <Tip>Light Sword Array</Tip> phản đòn mỗi lần bị đánh.</p>
              <p>Biến thể của người chơi hạng 10: <Tip>Iron Slashes</Tip>, <Tip>Lunarwater Threads</Tip>, <Tip>Star Shattering Slash</Tip>, <Tip>Valor Surge</Tip>, với <Tip>Defensive Assault</Tip> (tăng ATK khi có khiên) và <Tip>Block Mastery</Tip> thay cho <Tip>Iron Will</Tip> và <Tip>Rebound</Tip>. <strong>Pet đề xuất: <Tip>Pandarial</Tip></strong>.</p>
            </Tab>
            <Tab label="Tank đội">
              <Build
                techniques={['Guardian Ring', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']}
                charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']}
              />
              <p><strong>Build tank chính.</strong> <Tip>Heart of Challenge</Tip> và <Tip>Last Stand</Tip> giữ kẻ địch nhắm vào bạn, <Tip>Guardian Ring</Tip> bảo vệ bản thân, còn <Tip>Desperate Protection</Tip> tạo khiên cho đồng minh yếu máu nhất.</p>
              <p>Charm tập trung hoàn toàn vào sống sót. Nếu đội đã đủ an toàn, có thể đổi <Tip>Last Stand</Tip> sang <Tip>Sanctified Soul</Tip> để giảm sát thương cho cả đội. Đừng bỏ <Tip>Heart of Challenge</Tip>, vì <Tip>Iron Will</Tip> chỉ có tác dụng với kẻ địch đang bị Taunt.</p>
            </Tab>
            <Tab label="Ánh sáng phản đòn">
              <Build
                techniques={['Light Sword Array', 'Dawnburst', 'Guardian Ring', 'First Light']}
                charms={['Rebound', 'Holy Bulwark', 'Holy Restoration', 'Holy Aegis']}
              />
              <p><strong>Dùng khi chơi một mình hoặc đội đã có tank khác.</strong> <Tip>Guardian Ring</Tip> tạo khiên, rồi <Tip>First Light</Tip> tiêu khiên đó thành sát thương Ánh sáng. <Tip>Holy Aegis</Tip> làm khiên dày hơn, nghĩa là <Tip>First Light</Tip> cũng mạnh hơn.</p>
              <p><Tip>Light Sword Array</Tip> thi triển trước trận, tạo 4 kiếm phản đòn bằng sát thương Ánh sáng mỗi khi bạn bị technique đánh trúng. <Tip>Holy Bulwark</Tip> tăng sát thương phản đòn của cả kiếm lẫn <Tip>Rebound</Tip>. <Tip>Holy Restoration</Tip> hồi máu sau mỗi 6 technique Ánh sáng.</p>
              <p>Nếu đội cần giảm sát thương, đổi <Tip>Dawnburst</Tip> sang <Tip>Sanctified Soul</Tip>.</p>
            </Tab>
            <Tab label="PvP Arena">
              <Build
                techniques={['Last Stand', 'Light Sword Array', 'Swirling Blade', 'Star Shattering Slash']}
                charms={['Iron Will', 'Sacred Rhythm', 'Rebound', 'Block Awareness']}
              />
              <p><strong>Build Arena cho F2P.</strong> <Tip>Last Stand</Tip> Taunt đối thủ để <Tip>Iron Will</Tip> giảm sát thương nhận vào, <Tip>Swirling Blade</Tip> tạo khiên, <Tip>Light Sword Array</Tip> và <Tip>Rebound</Tip> phản đòn. <Tip>Sacred Rhythm</Tip> tăng sát thương từ lượt thứ 3, hợp với trận Arena kéo dài.</p>
              <p>Nếu <Tip>Iron Slashes</Tip> của bạn có cấp cao, có thể thay nó vào một skill sát thương. Nếu cấp skill còn thấp, đổi <Tip>Sacred Rhythm</Tip> sang <Tip>Soul Protection</Tip>. <strong>Pet: <Tip>Pandarial</Tip> hoặc <Tip>Aegiswing</Tip></strong>.</p>
            </Tab>
            <Tab label="PvP 4v4">
              <Build
                techniques={['Valor Surge', 'Sanctified Soul', 'Lunarwater Threads', 'Heart of Challenge']}
                charms={['Iron Will', 'Block Mastery', 'Block Awareness', 'Oath of Vigil']}
              />
              <p><strong>Tank chính cho 4v4.</strong> <Tip>Heart of Challenge</Tip> Taunt ngay trước trận trong khi <Tip>Valor Surge</Tip> buff cả đội, rồi <Tip>Sanctified Soul</Tip> giảm sát thương nhận vào cho bạn và mọi đồng minh trong 4 ô suốt 2 lượt (không thể bị xoá).</p>
              <p><Tip>Lunarwater Threads</Tip> kéo kẻ địch lại gần, <Tip>Oath of Vigil</Tip> che cho đồng minh yếu máu nhất, còn hai charm Block giúp chặn đòn ổn định.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Justicar" icon="skills/classes/justicar.png">
          <p>Justicar mở rộng bộ công cụ theo hai hướng: <strong>Ánh sáng tích Charge</strong> và <strong>Băng giảm sát thương cho đội</strong>.</p>
          <p><Tip>Radiant Spiritblade</Tip> nảy giữa tối đa 5 kẻ địch và được thêm 50% sát thương nếu tiêu 5 tầng Charge; <Tip>Skyglow</Tip> cho 2 tầng Charge mỗi cuối lượt, vừa đủ để duy trì. <Tip>Prism Aegis</Tip> phản đòn bằng sát thương Ánh sáng dựa trên DEF mỗi khi bạn trúng technique.</p>
          <p>Ở hướng Băng, <Tip>Ice Shackles</Tip> giảm sát thương bạn và đồng minh trong 5 ô nhận từ kẻ địch đang bị Cold, mỗi tầng Cold tăng thêm 20%. <Tip>Phantom Current</Tip> gây Cold và kéo kẻ địch trong 4 ô lại gần.</p>
          <p><Tip>Aether Rush</Tip> có 150% Base Chance gây Stun, gần như chắc chắn khống chế được một mục tiêu lớn.</p>
          <Alert type="red" title="Lưu ý quan trọng">
            <p><Tip>Twin Radiance Shield</Tip> là bản nâng cấp của <Tip>Desperate Protection</Tip>: tầm 5 ô thay vì 3, nhưng chỉ kéo dài 2 lượt.</p>
            <p><Tip>Sacred Blessing</Tip> giảm sát thương nhận vào theo số technique Ánh sáng bạn trang bị (tối đa 3). Chỉ nên dùng khi build có ít nhất 2–3 technique Ánh sáng.</p>
            <p><Tip>Tide Sigil</Tip> cần 15 lần trúng technique mới phản đòn một lần, nên chỉ hiệu quả ở trận dài và đông kẻ địch.</p>
          </Alert>
          <Tabs>
            <Tab label="Tank đội">
              <Build
                techniques={['Twin Radiance Shield', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']}
                charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']}
              />
              <p><strong>Giữ nguyên lối tank của Templar</strong>, chỉ thêm <Tip>Twin Radiance Shield</Tip> để có hai skill tạo khiên cho đồng minh. Hai khiên có tầm khác nhau nên phủ được cả đồng minh ở xa.</p>
            </Tab>
            <Tab label="Ánh sáng">
              <Build
                techniques={['Radiant Spiritblade', 'Prism Aegis', 'Dawnburst', 'Guardian Ring']}
                charms={['Skyglow', 'Sacred Blessing', 'Holy Aegis', 'Soul Protection']}
              />
              <p><Tip>Skyglow</Tip> tăng sát thương Ánh sáng và cho Charge để <Tip>Radiant Spiritblade</Tip> luôn có thêm 50% sát thương. <Tip>Prism Aegis</Tip> và <Tip>Holy Aegis</Tip> đều dựa trên DEF, nên build vẫn trâu dù thiên về tấn công.</p>
            </Tab>
            <Tab label="Băng">
              <Build
                techniques={['Phantom Current', 'Tidal Whirl', 'Swirling Blade', 'Guardian Ring']}
                charms={['Ice Shackles', 'Frigid Glint', 'Ripple Impact', 'Holy Aegis']}
              />
              <p><Tip>Frigid Glint</Tip> 100% gây 1 tầng Cold mỗi lần technique Nước trúng đích, nên Cold cộng dồn rất nhanh, và mỗi tầng lại tăng hiệu quả giảm sát thương của <Tip>Ice Shackles</Tip> cho cả đội.</p>
            </Tab>
            <Tab label="PvP (cộng đồng)">
              <Build
                techniques={['Last Stand', 'Iron Slashes', 'Aether Rush', 'Phantom Assault']}
                charms={['Power of Retribution', 'Iron Will', 'Fortified Shell', 'Soul Protection']}
              />
              <p>Build Arena của cộng đồng (chưa có phiếu bầu). <Tip>Last Stand</Tip> Taunt đối thủ để <Tip>Iron Will</Tip> có tác dụng, <Tip>Aether Rush</Tip> có 150% cơ hội gây Stun, <Tip>Phantom Assault</Tip> đánh rồi lùi 3 ô để né đối thủ chậm.</p>
              <p><Tip>Power of Retribution</Tip> gây Cripple theo mỗi đòn vật lý, <Tip>Fortified Shell</Tip> tăng DEF khi mất máu. Có thể đổi <Tip>Iron Slashes</Tip> sang <Tip>Star Shattering Slash</Tip> để thêm sát thương.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Vindicator" icon="skills/classes/compass/class-23.webp">
          <p>Vindicator biến Knight thành <strong>tank gây sát thương theo DEF</strong>: càng trâu, đòn đánh càng đau.</p>
          <p><Tip>Flurry Strike</Tip> đánh 3 hit vùng 3×1, mỗi 5% DEF bạn vượt mục tiêu tăng thêm 5% sát thương (tối đa 50%). <Tip>Warforged Edge</Tip> mạnh dần qua mỗi lần dùng trong trận, tối đa +100%. <Tip>Frost Protection</Tip> tạo khiên và gây Cold lên kẻ tấn công.</p>
          <p>Charm mới có hai lựa chọn bảo vệ đội đáng chú ý: <Tip>Covenant Aegis</Tip> gánh thay sát thương cho adventurer đồng minh khi họ lần đầu xuống dưới 40% HP, và <Tip>Iron Solidarity</Tip> ban Solidarity cho đồng minh quanh bạn trước trận.</p>
          <Alert type="red" title="Lưu ý quan trọng">
            <p><strong>DEF là chỉ số tấn công</strong> của build chính: nó vừa tăng sát thương <Tip>Flurry Strike</Tip>, vừa làm dày khiên qua <Tip>Holy Aegis</Tip>, vừa tăng sống sót.</p>
            <p><Tip>Fortified Shell</Tip> tăng DEF theo mỗi 10% HP đã mất (tối đa 5 tầng), nên càng bị đánh, <Tip>Flurry Strike</Tip> càng mạnh.</p>
            <p><Tip>Warforged Edge</Tip> cần thời gian để đạt tối đa, nên nó mạnh nhất ở trận dài như boss.</p>
          </Alert>
          <Tabs>
            <Tab label="DEF tấn công">
              <Build
                techniques={['Aether Rush', 'Warforged Edge', 'Flurry Strike', 'Frost Protection']}
                charms={['Soul Protection', 'Holy Aegis', 'Power of Retribution', 'Fortified Shell']}
              />
              <p><Tip>Aether Rush</Tip> khống chế mục tiêu lớn, <Tip>Flurry Strike</Tip> và <Tip>Warforged Edge</Tip> gây sát thương chính, <Tip>Frost Protection</Tip> giữ khiên.</p>
              <p><Tip>Power of Retribution</Tip> tăng Physical Mastery và có thể gây Cripple qua mỗi đòn Vật lý.</p>
            </Tab>
            <Tab label="Charge Ánh sáng">
              <Build
                techniques={['Charged Slash', 'Radiant Roar', 'Radiant Spiritblade', 'Prism Aegis']}
                charms={['Energy Flux', 'Skyglow', 'Sacred Blessing', 'Holy Aegis']}
              />
              <p><Tip>Energy Flux</Tip> cho 14 tầng Charge ngay đầu trận, và mỗi lần tiêu 2 tầng sẽ tăng ATK. <Tip>Radiant Roar</Tip> tiêu 10 tầng để thi triển lại, <Tip>Radiant Spiritblade</Tip> tiêu 5 tầng để thêm 50% sát thương, còn <Tip>Charged Slash</Tip> và <Tip>Skyglow</Tip> nạp lại Charge.</p>
              <p>Có 3 technique Ánh sáng nên <Tip>Sacred Blessing</Tip> đạt tối đa.</p>
            </Tab>
            <Tab label="PvP (Horizon xếp)">
              <Build
                techniques={['Counter Stance', 'Aether Rush', 'Warforged Edge', 'Last Stand']}
                charms={['Bulwark Will', 'Fortified Shell', 'Power of Retribution', 'Iron Will']}
              />
              <p>Vì khiên yếu trong PvP, build này thắng bằng phản đòn và khống chế: <Tip>Counter Stance</Tip> phản đòn theo DEF (không thể bị xoá), <Tip>Aether Rush</Tip> gây Stun, <Tip>Last Stand</Tip> Taunt đối thủ, <Tip>Warforged Edge</Tip> mạnh dần mỗi lần dùng.</p>
              <p><Tip>Bulwark Will</Tip> tăng DEF mỗi lần bị đánh (nên đòn phản cũng mạnh hơn), <Tip>Fortified Shell</Tip> tăng DEF khi mất máu, <Tip>Iron Will</Tip> giảm sát thương từ đối thủ đang bị Taunt.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Caelifer" icon="skills/classes/compass/class-27.webp">
          <Alert type="red" title="Class chưa ra mắt">
            <p>Caelifer là class bậc 8 của nhánh này và <strong>chưa có ở bản hiện tại</strong>. Dữ liệu skill lấy từ file game nên có thể thay đổi khi ra mắt. Build dưới đây chỉ để tham khảo trước.</p>
          </Alert>
          <p>Caelifer hoàn thiện lối <strong>Charge Ánh sáng</strong> của Vindicator: <Tip>Lucent Edge</Tip> nhận 1 tầng Charge mỗi lần gây sát thương (đánh trúng càng nhiều kẻ địch càng nạp nhanh), và <Tip>Lumen Nova</Tip> tiêu toàn bộ Charge để tăng 7% sát thương cho mỗi tầng.</p>
          <p><Tip>Luminous Restoration</Tip> hồi máu mỗi khi bạn tiêu từ 5 tầng Charge trở lên cùng lúc, nên vòng nạp rồi tiêu Charge cũng là nguồn hồi máu.</p>
          <p>Ngoài ra có hướng Băng với <Tip>Vapor Bloom</Tip>, <Tip>Frostcast</Tip> và <Tip>Skyrider Rimefield</Tip>, cùng <Tip>Stoneward Prayer</Tip> tạo khiên cho mọi đồng minh trong 5 ô trước trận.</p>
          <Tabs>
            <Tab label="Charge Ánh sáng">
              <Build
                techniques={['Lucent Edge', 'Charged Slash', 'Radiant Roar', 'Lumen Nova']}
                charms={['Skyglow', 'Fortified Shell', 'Energy Flux', 'Luminous Restoration']}
              />
              <p>Nạp Charge bằng <Tip>Lucent Edge</Tip>, <Tip>Charged Slash</Tip>, <Tip>Skyglow</Tip> và <Tip>Energy Flux</Tip>, rồi xả bằng <Tip>Radiant Roar</Tip> và <Tip>Lumen Nova</Tip>. Nên để <Tip>Lumen Nova</Tip> cuối thứ tự để tiêu được nhiều tầng nhất.</p>
            </Tab>
            <Tab label="Băng">
              <Build
                techniques={['Vapor Bloom', 'Frostcast', 'Phantom Current', 'Frost Protection']}
                charms={['Skyrider Rimefield', 'Frost Domain', 'Ice Shackles', 'Stoneward Prayer']}
              />
              <p><Tip>Frost Domain</Tip> và <Tip>Skyrider Rimefield</Tip> liên tục cộng Cold cho kẻ địch quanh bạn, <Tip>Ice Shackles</Tip> biến số tầng Cold đó thành giảm sát thương cho cả đội.</p>
            </Tab>
            <Tab label="PvP (Horizon xếp)">
              <Build
                techniques={['Starfall Sever', 'Aether Rush', 'Counter Stance', 'Fatal Verdict']}
                charms={['Adamant Reprisal', 'Last Bastion', "Skyknight's Might", 'Bulwark Will']}
              />
              <p><Tip>Starfall Sever</Tip> nhảy tới đối thủ và chém 2 lần, <Tip>Aether Rush</Tip> gây Stun, <Tip>Counter Stance</Tip> phản đòn, <Tip>Fatal Verdict</Tip> kết liễu (thêm 50% sát thương khi đối thủ dưới 30% HP).</p>
              <p><Tip>Adamant Reprisal</Tip> phản đòn mỗi lần bị technique đánh, <Tip>Last Bastion</Tip> tạo khiên khi tụt dưới 40% HP rồi nổ sát thương, <Tip>Skyknight's Might</Tip> giảm Physical RES của đối thủ, <Tip>Bulwark Will</Tip> tăng DEF theo số đòn nhận.</p>
            </Tab>
          </Tabs>
        </Tab>
      </Tabs>
    </>
  );
}
