import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn chơi Knight',
  desc: 'Nhánh tank: chặn đòn, khiên theo DEF, phản đòn. Lộ trình class, chỉ số, build từng tier, set đồ S2, gem, Fantomon.',
  order: 2,
  short: 'Knight',
  category: 'class',
  cover: 'skills/classes/knight.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Knight là nhánh <strong>tank</strong> của Warrior. Knight không chỉ đứng chịu đòn: nhánh này kéo kẻ địch về phía mình (Taunt), chặn đòn, bọc khiên cho cả đội, và biến chính lượng DEF của mình thành sát thương qua phản đòn.</p>

      <Parts>
      <Part id="builds" title="Build theo tier" desc="Meta và PvP cho từng tier" icon="skills/classes/templar.png" main>
        <Alert type="blue" title="Đọc build thế nào">
          <p>Build <strong>Meta</strong> là bộ người chơi top đang dùng thật (bảng xếp hạng Holy Radiance và Jade Tide, dữ liệu Purrwikimania). Build <strong>PvP</strong> lấy từ loadout cộng đồng hoặc do Horizon xếp theo một công thức chung: 1 skill mở đầu, 2 skill sát thương, 1 skill khống chế; charm gồm 1 cứu mạng, 2 sát thương, 1 tốc độ hoặc phòng thủ.</p>
          <p>Skill thi triển trước trận (<Tip>Valor Surge</Tip>, <Tip>Heart of Challenge</Tip>, <Tip>Light Sword Array</Tip>) nên đặt đầu.</p>
        </Alert>
        <Tabs big>
          <Tab label="Warrior" icon="skills/classes/warrior.png">
            <p>Warrior chung cho cả nhánh Knight và Duelist. Ở tier 1 cứ chơi thiên sát thương để lên Lv 44 nhanh, vai trò tank chỉ thật sự bắt đầu từ Knight.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Whirlwind Slash', 'Quadrant Slash']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Block Awareness']} />
                <p>Nhảy vào giữa đám quái bằng <Tip>Leap Attack</Tip>, dọn quanh người bằng <Tip>Whirlwind Slash</Tip> và <Tip>Quadrant Slash</Tip>. <Tip>Block Awareness</Tip> đã bắt đầu quen tay cho vai trò tank sau này.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Lion Combo', 'Heavy Impact']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Pure Protection']} />
                <p>Buff crit, nhảy tới, đánh 3 hit rồi hất tung. <Tip>Pure Protection</Tip> tạo khiên theo DEF mỗi khi tụt dưới 50% HP.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Knight" icon="skills/classes/knight.png">
            <p>Knight có bộ khung tank đầu tiên: <Tip>Valor Surge</Tip> (buff sát thương cả đội và giải 1 debuff, thi triển trước trận), <Tip>Guardian Ring</Tip> (khiên theo DEF, không hồi chiêu đầu trận), <Tip>Heart of Challenge</Tip> (Taunt quanh 3 ô) và <Tip>Rebound</Tip>.</p>
            <Tabs>
              <Tab label="Tank phản đòn">
                <Build techniques={['Luminous Shield', 'Valor Surge', 'Leap Attack', 'Guardian Ring']} charms={['Block Awareness', 'Counter Blade', 'Rebound', 'Iron Fortress']} />
                <p><Tip>Luminous Shield</Tip> tăng Block Rate và Block Efficiency 3 lượt ngay từ lượt đầu, mỗi lần chặn được <Tip>Rebound</Tip> phản đòn. <Tip>Counter Blade</Tip> thêm 50% phản công khi bị đánh trong 2 ô. <Tip>Iron Fortress</Tip> cộng DEF cho cả đội trước trận theo DEF của bạn.</p>
              </Tab>
              <Tab label="PvP (cộng đồng)">
                <Build techniques={['Luminous Shield', 'Heavy Impact', 'Stunning Strike', 'Lion Combo']} charms={["Warrior's Essence", 'Strength Rules', 'Block Awareness', 'Rebound']} />
                <p>Khiên bị giảm hiệu quả trong PvP, nên bộ này thiên sát thương: <Tip>Stunning Strike</Tip> có 40% gây Stun, <Tip>Heavy Impact</Tip> hất tung, Block vẫn đủ để <Tip>Rebound</Tip> phản đòn.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Paladin" icon="skills/classes/paladin.png">
            <p>Paladin là tier của Season 1. Thêm <Tip>Block Mastery</Tip> (Block Efficiency), <Tip>Desperate Protection</Tip> (khiên cho đồng minh yếu nhất), <Tip>Lunarwater Threads</Tip> (kéo mọi địch trong 5 ô về và gây Cold) và <Tip>Star Shattering Slash</Tip> (đòn đơn mục tiêu mạnh).</p>
            <Tabs>
              <Tab label="Tank phản đòn">
                <Build techniques={['Luminous Shield', 'Valor Surge', 'Heart of Challenge', 'Guardian Ring']} charms={['Block Awareness', 'Block Mastery', 'Rebound', 'Iron Fortress']} />
                <p><strong>Đã đối chiếu:</strong> đây đúng là bộ (cả technique lẫn charm) của Paladin tier 3 trong top 100 Jade Tide, kèm pet <Tip>Aegiswing</Tip>.</p>
                <p>Hai charm Block lo tỉ lệ chặn và lượng giảm sát thương khi chặn, <Tip>Rebound</Tip> biến mỗi lần chặn thành sát thương. <Tip>Heart of Challenge</Tip> Taunt từ trước trận nên địch đánh vào bạn ngay lượt đầu.</p>
              </Tab>
              <Tab label="Tank dungeon (Hellhold)">
                <Build techniques={['Valor Surge', 'Desperate Protection', 'Lunarwater Threads', 'Heart of Challenge']} charms={['Block Mastery', 'Block Awareness', 'Stone Skin', 'Iron Fortress']} />
                <p>Bộ cộng đồng làm cho phần đầu Hellhold Nightmare. <Tip>Lunarwater Threads</Tip> gom quái triệu hồi và quái lao tới, <Tip>Desperate Protection</Tip> thay <Tip>Luminous Shield</Tip> vì quái trước boss có giải buff. <Tip>Stone Skin</Tip> giảm sát thương theo số lần bị đánh, hợp khi ăn nhiều đòn nhỏ.</p>
                <p>Vào boss: đổi <Tip>Desperate Protection</Tip> sang <Tip>Luminous Shield</Tip> và <Tip>Stone Skin</Tip> sang <Tip>Pure Protection</Tip>.</p>
              </Tab>
              <Tab label="Sát thương">
                <Build techniques={['Valor Surge', 'Leap Attack', 'Heavy Impact', 'Star Shattering Slash']} charms={['Strength Rules', 'Insightful Eye', 'Pursuit of Victory', "Warrior's Essence"]} />
                <p>Paladin thiên sát thương cho lúc đội đã có tank hoặc đi màn một mình. Bốn charm đều tăng sát thương, nên cần đồ đủ trâu.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Luminous Shield', 'Lion Combo', 'Heavy Impact', 'Star Shattering Slash']} charms={['Block Awareness', 'Rebound', 'Strength Rules', 'Insightful Eye']} />
                <p>Loadout Arena của cộng đồng: giữ Block để <Tip>Rebound</Tip> phản đòn, còn lại dồn sát thương. Nếu Block Rate đã gần 100%, đổi <Tip>Insightful Eye</Tip> sang <Tip>Block Mastery</Tip>. Đừng cố quay thêm skill tier 3, Guardian ở Season 2 có nhiều skill tốt hơn.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Guardian" icon="skills/classes/guardian.png">
            <p>Guardian (Season 2) là tier nhánh Knight có sát thương Nước và Ánh sáng. Ba skill định hình meta: <Tip>Swirling Blade</Tip> (đánh Nước và chuyển 20% sát thương thành khiên), <Tip>Light Sword Array</Tip> (4 kiếm phản đòn, thi triển trước trận) và <Tip>Hamper Strike</Tip> (Taunt vùng từ xa 4 ô). Charm mới đáng chú ý: <Tip>Holy Aegis</Tip> (tăng DEF và độ dày khiên), <Tip>Iron Will</Tip> (giảm sát thương từ địch đang bị Taunt), <Tip>Oath of Vigil</Tip> (gánh 50% sát thương cho đồng minh yếu nhất).</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Valor Surge', 'Swirling Blade', 'Light Sword Array', 'Star Shattering Slash']} charms={['Block Awareness', 'Holy Aegis', 'Rebound', 'Soul Protection']} />
                <p>Bộ phổ biến nhất của Guardian top Jade Tide; <Tip>Valor Surge</Tip> có ở 10/14 người. Khiên từ <Tip>Swirling Blade</Tip> và <Tip>Soul Protection</Tip> (50% HP thành khiên trước trận), phản đòn từ <Tip>Light Sword Array</Tip> và <Tip>Rebound</Tip>.</p>
                <p>Biến thể của người chơi hạng 13: thay <Tip>Holy Aegis</Tip> và <Tip>Rebound</Tip> bằng <Tip>Block Mastery</Tip> và <Tip>Reflective Armor</Tip> (phản sát thương khi có khiên). <strong>Pet: <Tip>Aegiswing</Tip></strong> (10/14 người dùng).</p>
              </Tab>
              <Tab label="Tank đội / PvP 4v4">
                <Build techniques={['Valor Surge', 'Heart of Challenge', 'Lunarwater Threads', 'Hamper Strike']} charms={['Iron Will', 'Oath of Vigil', 'Block Awareness', 'Soul Protection']} />
                <p>Bộ tank 4v4 chuẩn của cộng đồng, gần giống bộ của Guardian hạng 28 (người này dùng <Tip>Holy Aegis</Tip> thay <Tip>Block Awareness</Tip>). <Tip>Heart of Challenge</Tip> Taunt trước trận, <Tip>Hamper Strike</Tip> Taunt lại cả cụm từ xa, <Tip>Iron Will</Tip> giảm sát thương từ những kẻ đang bị Taunt, <Tip>Oath of Vigil</Tip> che cho DPS và healer.</p>
                <p>Nếu cần nhanh hơn tank đối thủ, thêm <Tip>Feline Dance</Tip>. Nếu đối thủ không có giải buff, <Tip>Luminous Shield</Tip> thay được <Tip>Valor Surge</Tip>.</p>
              </Tab>
              <Tab label="Nước diện rộng">
                <Build techniques={['Lunarwater Threads', 'Seismic Tide', 'Raging Maelstrom', 'Swirling Blade']} charms={['Frigid Glint', 'Frigid Aura', 'Pursuit of Victory', 'Defensive Assault']} />
                <p>Cho màn đông quái và Chaos Invasion. <Tip>Lunarwater Threads</Tip> kéo mọi địch trong 5 ô về, <Tip>Seismic Tide</Tip> và <Tip>Raging Maelstrom</Tip> đánh cả cụm. <Tip>Frigid Glint</Tip> gây Cold mỗi lần đánh Nước, nên <Tip>Pursuit of Victory</Tip> (tăng sát thương lên địch có debuff) luôn bật. <Tip>Defensive Assault</Tip> tăng ATK khi có khiên từ <Tip>Swirling Blade</Tip>.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Templar" icon="skills/classes/templar.png">
            <p>Templar (Season 3) thêm cách Taunt chủ động (<Tip>Last Stand</Tip> lao tới và Taunt), giảm sát thương cho cả đội (<Tip>Sanctified Soul</Tip>, không thể bị xoá) và đòn đánh Ánh sáng (<Tip>Dawnburst</Tip>, <Tip>First Light</Tip>). Templar top không chơi tank thuần mà vừa giữ đòn vừa gây sát thương.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Valor Surge', 'Iron Slashes', 'Last Stand', 'Light Sword Array']} charms={['Block Awareness', 'Iron Will', 'Rebound', 'Soul Protection']} />
                <p>Bộ của Templar hạng 2 Holy Radiance; <Tip>Valor Surge</Tip> có ở 7/9 Templar top. <Tip>Last Stand</Tip> lao tới và Taunt nên <Tip>Iron Will</Tip> luôn có tác dụng, <Tip>Iron Slashes</Tip> đánh 2 hit vật lý.</p>
                <p>Biến thể của người chơi hạng 10: <Tip>Iron Slashes</Tip>, <Tip>Lunarwater Threads</Tip>, <Tip>Star Shattering Slash</Tip>, <Tip>Valor Surge</Tip> cùng <Tip>Defensive Assault</Tip> và <Tip>Block Mastery</Tip>. <strong>Pet: <Tip>Pandarial</Tip></strong>.</p>
              </Tab>
              <Tab label="Tank đội (có healer)">
                <Build techniques={['Guardian Ring', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']} charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']} />
                <p><Tip>Healing Shift</Tip> chuyển mọi lượng hồi máu bạn nhận thành khiên trong 2 lượt, cực mạnh khi đội có healer. Đừng bỏ <Tip>Heart of Challenge</Tip>: <Tip>Iron Will</Tip> chỉ giảm sát thương từ địch đang bị Taunt.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Last Stand', 'Light Sword Array', 'Swirling Blade', 'Star Shattering Slash']} charms={['Iron Will', 'Sacred Rhythm', 'Rebound', 'Block Awareness']} />
                <p>Build Arena cho F2P của cộng đồng. <Tip>Sacred Rhythm</Tip> tăng sát thương từ lượt thứ 3, hợp với trận Arena kéo dài. Nếu cấp skill còn thấp, đổi <Tip>Sacred Rhythm</Tip> sang <Tip>Soul Protection</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4">
                <Build techniques={['Valor Surge', 'Sanctified Soul', 'Lunarwater Threads', 'Heart of Challenge']} charms={['Iron Will', 'Block Mastery', 'Block Awareness', 'Oath of Vigil']} />
                <p>Tank chính 4v4: Taunt trước trận, buff đội, rồi <Tip>Sanctified Soul</Tip> giảm sát thương cho bạn và mọi đồng minh trong 4 ô suốt 2 lượt.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Justicar" icon="skills/classes/justicar.png">
            <Alert type="gold" title="Xem trước (Season 4)">
              <p>Chưa có người chơi top ở tier này để đối chiếu, build xếp theo mô tả skill và loadout cộng đồng.</p>
            </Alert>
            <p>Justicar có <Tip>Aether Rush</Tip> (150% cơ hội Stun), <Tip>Phantom Current</Tip> (Nước vùng 4 ô, kéo và gây Cold) và <Tip>Ice Shackles</Tip> (cả đội nhận ít sát thương hơn từ địch đang bị Cold).</p>
            <Tabs>
              <Tab label="Tank đội">
                <Build techniques={['Twin Radiance Shield', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']} charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']} />
                <p>Hai skill khiên cho đồng minh yếu nhất, hai skill Taunt giữ địch.</p>
              </Tab>
              <Tab label="Băng">
                <Build techniques={['Phantom Current', 'Tidal Whirl', 'Swirling Blade', 'Guardian Ring']} charms={['Ice Shackles', 'Frigid Glint', 'Ripple Impact', 'Holy Aegis']} />
                <p>Rải Cold liên tục để <Tip>Ice Shackles</Tip> giảm sát thương cả đội nhận.</p>
              </Tab>
              <Tab label="PvP (cộng đồng)">
                <Build techniques={['Last Stand', 'Iron Slashes', 'Aether Rush', 'Phantom Assault']} charms={['Power of Retribution', 'Iron Will', 'Fortified Shell', 'Soul Protection']} />
                <p>Taunt, Stun rồi <Tip>Phantom Assault</Tip> đánh và lùi 3 ô. <Tip>Power of Retribution</Tip> gây Cripple theo mỗi đòn vật lý.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Vindicator" icon="skills/classes/compass/class-23.webp">
            <Alert type="gold" title="Xem trước (Season 5)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="DEF tấn công">
                <Build techniques={['Aether Rush', 'Warforged Edge', 'Flurry Strike', 'Frost Protection']} charms={['Soul Protection', 'Holy Aegis', 'Power of Retribution', 'Fortified Shell']} />
                <p><Tip>Warforged Edge</Tip> mạnh thêm 10% mỗi lần dùng (tối đa +100%), trận càng dài càng đau.</p>
              </Tab>
              <Tab label="Charge Ánh sáng">
                <Build techniques={['Charged Slash', 'Radiant Roar', 'Radiant Spiritblade', 'Prism Aegis']} charms={['Energy Flux', 'Skyglow', 'Sacred Blessing', 'Holy Aegis']} />
                <p><Tip>Energy Flux</Tip> cho 14 Charge đầu trận, <Tip>Radiant Roar</Tip> tiêu 10 Charge để đánh lại lần nữa.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Counter Stance', 'Aether Rush', 'Warforged Edge', 'Last Stand']} charms={['Bulwark Will', 'Fortified Shell', 'Power of Retribution', 'Iron Will']} />
                <p>Thắng bằng phản đòn và khống chế: <Tip>Counter Stance</Tip> phản đòn theo DEF (không thể bị xoá), <Tip>Bulwark Will</Tip> tăng DEF mỗi lần bị đánh.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Caelifer" icon="skills/classes/compass/class-27.webp">
            <Alert type="gold" title="Xem trước (Season 6)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Charge Ánh sáng">
                <Build techniques={['Lucent Edge', 'Charged Slash', 'Radiant Roar', 'Lumen Nova']} charms={['Skyglow', 'Fortified Shell', 'Energy Flux', 'Luminous Restoration']} />
                <p>Tích Charge bằng <Tip>Lucent Edge</Tip> và <Tip>Charged Slash</Tip>, xả hết bằng <Tip>Lumen Nova</Tip> (+7% sát thương mỗi Charge).</p>
              </Tab>
              <Tab label="Băng">
                <Build techniques={['Vapor Bloom', 'Frostcast', 'Phantom Current', 'Frost Protection']} charms={['Skyrider Rimefield', 'Frost Domain', 'Ice Shackles', 'Stoneward Prayer']} />
                <p><Tip>Stoneward Prayer</Tip> bọc khiên theo DEF cho mọi đồng minh trong 5 ô trước trận.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Starfall Sever', 'Aether Rush', 'Counter Stance', 'Fatal Verdict']} charms={['Adamant Reprisal', 'Last Bastion', "Skyknight's Might", 'Bulwark Will']} />
                <p><Tip>Fatal Verdict</Tip> thêm 50% sát thương khi đối thủ dưới 30% HP; <Tip>Adamant Reprisal</Tip> phản đòn mỗi lần bị technique đánh.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Tổng quan" desc="Điểm mạnh, điểm yếu, lộ trình class" icon="skills/classes/knight.png">
        <p>Trong đội 4 người, Knight là người quyết định đội có sống qua được đợt dồn đầu trận hay không. Khi chơi một mình, Knight vẫn tự đi màn được nhờ khiên và phản đòn, chỉ chậm hơn các nhánh DPS.</p>
        <ProsCons id="pros-cons" title="Điểm mạnh và điểm yếu">
          <Pro>Sống dai nhất game: Block, khiên theo DEF, giảm sát thương cho cả đội</Pro>
          <Pro>Taunt giữ kẻ địch đánh vào mình, đồng đội DPS và healer được an toàn</Pro>
          <Pro>Phản đòn (<Tip>Rebound</Tip>, <Tip>Light Sword Array</Tip>) gây sát thương theo DEF, càng trâu càng đau</Pro>
          <Con>Dọn quái và đánh boss chậm hơn các nhánh DPS</Con>
          <Con>Trong PvP khiên bị giảm hiệu quả, phải chuyển sang build có sát thương</Con>
          <Con>Accuracy của đối thủ trừ thẳng vào tỉ lệ chặn, gặp đối thủ nhiều Accuracy thì Block mất tác dụng</Con>
        </ProsCons>

        <h3 id="path">Lộ trình class theo mùa</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Mở khi</th><th>Block Rate sẵn có</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Warrior</td><td>Bắt đầu game</td><td>–</td></tr>
              <tr><td>II</td><td>Knight</td><td>Lv 44, Cinder Ridge</td><td>+10%</td></tr>
              <tr><td>III</td><td>Paladin</td><td>Lv 82, Aqualis (Season 1)</td><td>+15%</td></tr>
              <tr><td>IV</td><td>Guardian</td><td>Lv 106, Loong Haven (Season 2)</td><td>+20%</td></tr>
              <tr><td>V</td><td>Templar</td><td>Lv 136, Aethyris (Season 3)</td><td>+20%</td></tr>
              <tr><td>VI</td><td>Justicar</td><td>Lv 172, Harpadia (Season 4)</td><td>+20%</td></tr>
              <tr><td>VII</td><td>Vindicator</td><td>Lv 198, Ignis (Season 5)</td><td>+20%</td></tr>
              <tr><td>VIII</td><td>Caelifer</td><td>Season 6</td><td>+20%</td></tr>
            </tbody>
          </table>
        </div>
        <p>Lên tier mới vẫn giữ toàn bộ skill của các class trước trong nhánh, nên các skill lõi như <Tip>Valor Surge</Tip>, <Tip>Heart of Challenge</Tip>, <Tip>Rebound</Tip> theo bạn suốt game.</p>
      </Part>
      <Part id="stats" title="Chỉ số nên dồn" desc="Cơ chế và dòng phụ nên giữ" icon="tooltips/item_2206.png">
        <h3 id="block">Block hoạt động thế nào</h3>
        <ul>
          <li><strong>Tỉ lệ chặn</strong> = Block Rate của bạn trừ Accuracy của người đánh. Nhánh Knight được cộng sẵn 10–20% Block Rate theo tier.</li>
          <li>Đòn bị chặn chia sát thương cho <strong>max(1.5, 1 + Block Efficiency)</strong>: tối thiểu còn 2/3, Block Efficiency càng cao càng giảm sâu.</li>
          <li><strong>Đòn bị chặn không thể crit.</strong> Block càng cao thì càng ít bị crit, nên Block vừa giảm sát thương vừa thay một phần vai trò của Crit RES.</li>
          <li><Tip>Rebound</Tip> phản sát thương vật lý theo DEF mỗi khi bạn chặn được một technique. Sát thương phản đòn không crit và không bị chặn.</li>
        </ul>

        <h3 id="def">DEF, HP và khiên</h3>
        <ul>
          <li>Sát thương bạn nhận được nhân <strong>ATK địch / (ATK địch + DEF của bạn)</strong>. Mỗi điểm DEF thêm vào có giá trị giảm dần, nên đừng dồn DEF đến mức bỏ hết HP.</li>
          <li>Khiên của Knight (<Tip>Guardian Ring</Tip>, <Tip>Desperate Protection</Tip>, <Tip>Twin Radiance Shield</Tip>) và sát thương phản đòn đều tính theo <strong>DEF</strong>. Với Knight, DEF vừa là thủ vừa là công.</li>
          <li><strong>Crit RES</strong> bị trừ hai lần ở phía người đánh: vừa giảm tỉ lệ crit của họ, vừa giảm hệ số crit. Đây là chỉ số chống sát thương lớn rất hiệu quả.</li>
          <li><strong>DMG RES %</strong> chia thẳng vào sát thương nhận, luôn có giá trị.</li>
        </ul>
        <Alert type="gold" title="Dòng số cố định qua từng mùa">
          <p>Block Rate, Crit RES và Accuracy dạng số (không có %) được đổi ra % bằng cách chia cho một hệ số ẩn: <strong>% thật = số trên dòng ÷ hệ số</strong>. Hệ số tăng theo level, Season Level cũng tính là level, và mỗi bậc dùng một bảng riêng:</p>
          <SeasonStats />
          <ul>
            <li><strong>Trong một mùa</strong>, dòng số mạnh nhất lúc vừa lên bậc rồi yếu dần. Season Level đẩy hệ số lên rất nhanh: hết 70 Season Level của S1, hệ số gấp khoảng 20 lần ở Lv 100.</li>
            <li><strong>Lên bậc mùa mới</strong> thì hệ số về lại bảng thấp hơn (cuối S1 là 182,167, vừa lên Champion chỉ còn 44,737), nên đầu mùa là lúc dòng số đáng giá nhất.</li>
            <li>Số trên đồ mỗi mùa một khác, nên đừng nhìn số tuyệt đối: quy ra % theo level bạn đang ở rồi so với dòng %. Dòng % không bao giờ bị chia.</li>
          </ul>
        </Alert>

        <h3 id="lines">Dòng phụ trang bị nên giữ</h3>
        <ul>
          <li><strong>Tank thuần:</strong> DEF %, HP %, Block Rate %, Crit RES %, DMG RES %. Dòng <em>Gains X% of Effect RES as DEF</em> cũng đáng giữ.</li>
          <li><strong>Knight gây sát thương</strong> (Templar meta, PvP): thêm ATK %, DMG Boost %, dòng <em>Gains X% of DEF as ATK</em> để biến DEF thành sát thương.</li>
        </ul>
      </Part>
      <Part id="sets" title="Set đồ Season 2" desc="Set nào đáng săn, ở đâu" icon="tooltips/item_2216.png">
        <p>Đồ Season 1 mất Season Level khi server sang Season 2 và trở nên yếu hơn đồ thường của dungeon đầu Season 2, nên thay dần theo thứ tự dungeon mở:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (ngày mở)</th><th>Set</th><th>2 món</th><th>4 món</th></tr></thead>
            <tbody>
              <tr><td>Demonseal Gorge (ngày 1)</td><td>Jade</td><td colSpan={2}>Không có set, nhưng đồ lv 130 đã mạnh hơn đồ Season 1</td></tr>
              <tr><td>Warlord's Rest (ngày 14)</td><td>Assimilation</td><td>DMG RES +4%, DEF +20%</td><td>25% kích hoạt Auto Protection khi nhận sát thương technique</td></tr>
              <tr><td>Cloudcrest Temple (ngày 27)</td><td>Ephemeral</td><td>DEF +20%, HP +20%</td><td>12% dịch chuyển đi khi bị đánh</td></tr>
              <tr><td>Celestship (ngày 53)</td><td>Cold</td><td>Block Rate +8%, HP +20%</td><td>16% đóng băng người đánh mình</td></tr>
            </tbody>
          </table>
        </div>
        <p>Tank nên lấy <strong>Assimilation</strong> trước, rồi chuyển sang <strong>Cold</strong> (Block Rate + HP, đóng băng người đánh) khi Celestship mở. Ephemeral có chỉ số tốt nhưng hiệu ứng dịch chuyển làm tank rời vị trí, chỉ hợp khi chơi một mình. Knight thiên sát thương có thể dùng set Indomitable hoặc Cratering như Duelist.</p>
      </Part>
      <Part id="gems" title="Gem" desc="Gem nào gắn vào món nào" icon="tooltips/item_529.png">
        <p>Gem cộng % chỉ số gốc (level, bậc, class). Season 1 dùng 1 ô mỗi món, Season 2 dùng 2 ô.</p>
        <ul>
          <li><strong>Áo, vũ khí phụ:</strong> <Tip>T10 Moonstone</Tip> (DEF + DMG RES). DMG RES chia thẳng vào sát thương nhận nên rất đáng.</li>
          <li><strong>Mũ:</strong> <Tip>T10 Beryl</Tip> (HP) hoặc <Tip>T10 Sapphire</Tip> (DEF). Khiên và phản đòn tính theo DEF, còn HP giúp sống qua đòn crit.</li>
          <li><strong>Vũ khí chính</strong> chỉ nhận Ruby, Obsidian và Amethyst: Templar thiên sát thương dùng <Tip>T10 Obsidian</Tip>, tank thuần dùng <Tip>T10 Amethyst</Tip> để có thêm SPD (đi trước để Taunt và buff đội sớm).</li>
        </ul>
        <p>Chi tiết ghép gem xem bài <Link to="/guides/sword-x-staff-gems">Gem</Link>.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pet nên dùng" icon="pets/aegiswing.png">
        <ul>
          <li><strong><Tip>Aegiswing</Tip></strong>: pet tank số một ở Season 1–2 (10/14 Guardian top dùng). Đầu trận cho Guardian Angel 3 lượt, khi hết thì hồi 50% lượng máu đã mất và cho Power Unsealed cả trận.</li>
          <li><strong><Tip>Luminarch Steed</Tip></strong>: giảm sát thương nhận 3 lượt đầu và tăng Block Rate cả trận (không thể bị xoá). Rất hợp lối Block.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: từ ngày 46 Season 2. Templar top dùng nhiều vì giảm hồi chiêu đầu trận và cho DMG Boost.</li>
          <li><strong><Tip>Armopi</Tip></strong> và <strong><Tip>Boaro</Tip></strong>: pet khiên rẻ, dùng tạm khi chưa có Aegiswing.</li>
        </ul>
      </Part>
      <Part id="companions" title="Đồng hành" desc="Chỉ số đồng hành nên nhắm" icon="companions/npc_icon_8411.png">
        <p>Knight ưu tiên đồng hành cho <strong>DEF %, HP %, DMG RES, Block Rate và Crit RES</strong>. Phần lớn đồng hành nhánh Knight cho đúng các chỉ số này ở Lv 50 và Lv 100.</p>
        <p>Xem bảng và lọc theo chỉ số ở trang <Link to="/guides/sword-x-staff-companions">Đồng hành</Link>.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Nguồn số liệu: cơ chế Block, crit, sát thương, gem, set đồ và lịch mở class từ dữ liệu game trên Purrwikimania; build Meta từ bảng xếp hạng Holy Radiance và Jade Tide; loadout PvP từ cộng đồng Purrwikimania. Cập nhật 12/2026.</small></p>
    </>
  );
}
