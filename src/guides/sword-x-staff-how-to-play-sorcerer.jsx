import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn chơi Sorcerer',
  desc: 'Nhánh pháp sư sát thương: Affinity và Mastery, chọn hệ, lộ trình class, build từng tier, set đồ S2, gem, Fantomon.',
  order: 3,
  short: 'Sorcerer',
  category: 'class',
  cover: 'skills/classes/sorcerer.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Sorcerer là nhánh <strong>pháp sư sát thương</strong> của Mage: đứng xa, rải phép vùng lên cả đám quái và có vài phép dồn đơn mục tiêu rất mạnh. Nhánh này còn có một skill buff được cả server dùng: <Tip>Formation Breaker</Tip> tăng ATK cho đồng minh trong 3 ô và đẩy thanh hành động của họ lên.</p>

      <Parts>
      <Part id="builds" title="Build theo tier" desc="Meta và PvP cho từng tier" icon="skills/classes/magister.png" main>
        <Alert type="blue" title="Đọc build thế nào">
          <p>Build <strong>Meta</strong> là bộ người chơi top đang dùng thật (bảng xếp hạng Holy Radiance và Jade Tide, dữ liệu Purrwikimania). Build <strong>PvP</strong> lấy từ loadout cộng đồng hoặc do Horizon xếp theo một công thức chung: 1 skill mở đầu, 2 skill sát thương, 1 skill khống chế; charm gồm 1 cứu mạng, 2 sát thương, 1 tốc độ hoặc phòng thủ.</p>
          <p><Tip>Formation Breaker</Tip> không có hồi chiêu đầu trận, luôn đặt đầu.</p>
        </Alert>
        <Tabs big>
          <Tab label="Mage" icon="skills/classes/mage.png">
            <p>Mage chung cho nhánh Sorcerer và Sage. Ở tier 1, phép Nước và Gió đánh vùng rộng nhất, đủ để lên Lv 44 nhanh.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Water Assault', "Wind's Delight", 'Water Shot', 'Fireball']} charms={['Water to Ice', 'Mana Surge', 'Unstable Aura', 'Elemental Mystery']} />
                <p><Tip>Water Assault</Tip> đánh vùng 3×4 trước mặt, <Tip>Wind's Delight</Tip> thả 7 đợt lưỡi gió. <Tip>Water to Ice</Tip> có 50% thêm một đòn Nước và có thể đóng băng.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Tempest Sphere', 'Flame Jet', 'Ice Spike', 'Cyclone']} charms={['Mana Surge', 'Elemental Mystery', 'Unstable Aura', 'Gale Shield']} />
                <p><Tip>Tempest Sphere</Tip> đánh 5 hit Gió từ xa 3–5 ô, <Tip>Ice Spike</Tip> có 40% đóng băng, <Tip>Cyclone</Tip> hất tung. <Tip>Gale Shield</Tip> cho khiên trước trận.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Sorcerer" icon="skills/classes/sorcerer.png">
            <p>Sorcerer có đủ phép của cả 4 hệ, cộng <Tip>Elemental Harmony</Tip>, <Tip>Lightning Mystery</Tip> (30% thêm đòn Ánh sáng mỗi lần trúng) và <Tip>Void Bubble</Tip> (khiên + né khi lần đầu tụt dưới 50% HP). Ở tier này, chơi đủ 4 hệ với Harmony vẫn là lựa chọn tốt vì Season 1 chưa phạt Mastery nặng.</p>
            <Tabs>
              <Tab label="4 hệ (cộng đồng)">
                <Build techniques={['Fiery Star Trail', 'Water Assault', 'Lightning Chain', "Wind's Delight"]} charms={['Unstable Aura', 'Lightning Mystery', 'Water to Ice', 'Elemental Harmony']} />
                <p>Loadout Sorcerer được bình chọn nhiều nhất (15 phiếu). Đủ 4 hệ nên <Tip>Elemental Harmony</Tip> đạt 4 tầng, ba charm còn lại đều thêm đòn theo mỗi lần trúng nên càng đánh vùng càng lời.</p>
              </Tab>
              <Tab label="Đơn mục tiêu">
                <Build techniques={['Flame Jet', 'Water Assault', 'Light of Dawn', "Wind's Delight"]} charms={['Unstable Aura', 'Lightning Mystery', 'Water to Ice', 'Elemental Harmony']} />
                <p>Bản đánh boss: <Tip>Water Assault</Tip> trúng boss lớn nhiều lần, <Tip>Light of Dawn</Tip> đánh 2 hit sát thương Doom trên một hàng dài 8 ô.</p>
              </Tab>
              <Tab label="Đóng băng">
                <Build techniques={['Water Assault', 'Frosty Nova', 'Ice Spike', 'Water Shot']} charms={['Water to Ice', "Dew's Blessing", 'Mana Surge', 'Lightning Mystery']} />
                <p>Toàn phép Nước để đóng băng liên tục. Hợp màn nhiều quái nhỏ, kém hơn khi đánh boss miễn khống chế.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Energy Burst', 'Tempest Sphere', 'Light of Dawn', 'Ice Spike']} charms={['Void Bubble', 'Lightning Mystery', 'Mana Surge', 'Unstable Aura']} />
                <p><Tip>Energy Burst</Tip> làm phép kế tiếp mạnh thêm 50% và trúng chắc hơn, rồi dồn bằng <Tip>Tempest Sphere</Tip> hoặc <Tip>Light of Dawn</Tip>.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Archmage" icon="skills/classes/archmage.png">
            <p>Archmage là tier của Season 1. Thêm <Tip>Divine Wrath</Tip> (16 hit Ánh sáng ngẫu nhiên quanh mục tiêu), <Tip>Meteoric Flames</Tip> (Lửa vùng, gây Burn), <Tip>Fire Blast</Tip> (đòn đơn không thời gian niệm) và hai charm cốt lõi của cả nhánh về sau: <Tip>Rapid Cast</Tip> và <Tip>Radiant Sear</Tip> (50% thêm đòn Ánh sáng mỗi lần trúng, có thể gây Blind).</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Divine Wrath', 'Meteoric Flames', "Wind's Delight", 'Aqua Vortex']} charms={['Rapid Cast', 'Radiant Sear', 'Elemental Harmony', 'Mana Surge']} />
                <p>Bộ của cả 2 Archmage tier 3 trong top 100 Jade Tide, cũng là "Purr's Recommendation" của cộng đồng. 4 hệ khác nhau nên Harmony đạt đủ 4 tầng, hợp với Season 1. <strong>Pet: <Tip>Nyxarchon</Tip></strong>.</p>
              </Tab>
              <Tab label="Sát thương tối đa">
                <Build techniques={['Fire Blast', 'Meteoric Flames', "Wind's Delight", 'Divine Wrath']} charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Mana Surge']} />
                <p>Loadout được bình chọn nhiều nhất Purrwikimania (64 phiếu), cho Crucible và Guild Conquest. <Tip>Wind's Delight</Tip> và <Tip>Divine Wrath</Tip> đánh rất nhiều hit nên kích hoạt <Tip>Radiant Sear</Tip> và <Tip>Lightning Mystery</Tip> liên tục. Solo Guild Conquest thì đổi <Tip>Mana Surge</Tip> sang <Tip>Void Bubble</Tip>.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Fire Blast', 'Divine Wrath', 'Meteoric Flames', 'Howling Hurricane']} charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Void Bubble']} />
                <p>Bản PvP của bộ 64 phiếu: <Tip>Howling Hurricane</Tip> hất tung để giữ khoảng cách, <Tip>Void Bubble</Tip> thay <Tip>Mana Surge</Tip> để sống qua đợt dồn đầu.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Destroyer" icon="skills/classes/destroyer.png">
            <p>Destroyer (Season 2) có <Tip>Formation Breaker</Tip>, <Tip>Thunder of Judgment</Tip> (3 hit Ánh sáng đơn mục tiêu, mạnh nhất tier) và <Tip>Wind Blade Spiral</Tip> (Gió vùng, gây Laceration). Đây là tier mà meta chuyển từ 4 hệ sang <strong>Ánh sáng làm chủ lực</strong>, đúng với cơ chế Affinity ở trên.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Formation Breaker', 'Divine Wrath', 'Thunder of Judgment', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Mana Surge', 'Incarnation of Light']} />
                <p>Bộ phổ biến nhất của Destroyer top Jade Tide: <Tip>Formation Breaker</Tip> có ở 19/27 người, <Tip>Rapid Cast</Tip> ở 25/27. Hai phép Ánh sáng là nguồn sát thương chính, <Tip>Incarnation of Light</Tip> tăng sát thương Ánh sáng thay cho <Tip>Elemental Harmony</Tip>.</p>
                <p>Biến thể: <Tip>Lightning Mystery</Tip> thay <Tip>Mana Surge</Tip>, hoặc <Tip>Starlight Burst</Tip> thay <Tip>Wind's Delight</Tip> để dồn hẳn vào Ánh sáng. <strong>Pet: <Tip>Nyxarchon</Tip></strong> (22/27 người dùng).</p>
              </Tab>
              <Tab label="Gió (đi màn)">
                <Build techniques={['Tempest Sphere', 'Wind Blade Spiral', "Wind's Delight", 'Howling Hurricane']} charms={['Cyclone Lament', 'Repelling Wind', "Wind's Shadow", 'Unstable Aura']} />
                <p>Lối Gió xoay quanh Laceration: kẻ địch bị Laceration ăn sát thương mỗi khi di chuyển hoặc bị đẩy. <Tip>Cyclone Lament</Tip> tăng sát thương Gió và rải Laceration, <Tip>Unstable Aura</Tip> và <Tip>Howling Hurricane</Tip> đẩy và hất tung để kích hoạt nó. Bỏ <Tip>Repelling Wind</Tip> nếu boss miễn đẩy.</p>
              </Tab>
              <Tab label="Lửa đốt">
                <Build techniques={['Fireball', 'Fiery Star Trail', 'Meteoric Flames', 'Blazing Fire Ring']} charms={['Explosive Spirit', 'Fiery Burst', 'Raging Wildfire', 'Fiery Rejuvenation']} />
                <p>Toàn phép Lửa cho trận dài và màn đông quái. <Tip>Explosive Spirit</Tip> tăng Crit Rate theo mỗi phép Lửa, <Tip>Fiery Burst</Tip> nổ thêm Lửa vùng mỗi lần crit. Cần Crit Rate cao.</p>
              </Tab>
              <Tab label="PvP Arena (Gió)">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Overload Protection']} />
                <p>Loadout PvP được bình chọn cao nhất trong mọi class (11 phiếu). Ba phép Gió nhiều hit rải Laceration liên tục, <Tip>Overload Protection</Tip> cho khiên mỗi khi mất hơn 15% HP trong một lượt.</p>
              </Tab>
              <Tab label="PvP 4v4">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]} charms={['Rapid Cast', 'Cyclone Lament', "Wind's Shadow", 'Unstable Aura']} />
                <p>Gần giống bộ của Destroyer hạng 3 Jade Tide. Mỗi lần kẻ địch bị đẩy là một lần ăn Laceration, <Tip>Wind's Shadow</Tip> còn có thể làm chậm lượt của chúng.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Magister" icon="skills/classes/magister.png">
            <p>Magister (Season 3) thêm <Tip>Storm Rhapsody</Tip> (Gió vùng 3 ô), <Tip>Light Burst</Tip> và bộ charm Electro. Tuy vậy Magister top vẫn chơi lõi của Destroyer.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Formation Breaker', 'Divine Wrath', 'Meteoric Flames', 'Thunder of Judgment']} charms={['Rapid Cast', 'Radiant Sear', 'Fiery Burst', 'Lightning Mystery']} />
                <p>Bộ của Magister hạng 4 Holy Radiance; <Tip>Formation Breaker</Tip> có ở 11/12 Magister top. Hai hệ chính là Ánh sáng và Lửa. <strong>Pet: <Tip>Pandarial</Tip></strong> (10/12 người dùng).</p>
              </Tab>
              <Tab label="Meta Gió">
                <Build techniques={['Formation Breaker', 'Storm Rhapsody', 'Wind Blade Spiral', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Unstable Aura']} />
                <p>Lối Gió Laceration của người chơi top. Người chơi hạng 7 dùng <Tip>Howling Hurricane</Tip> thay <Tip>Wind's Delight</Tip> và <Tip>Lightning Mystery</Tip> thay <Tip>Unstable Aura</Tip>.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Storm Rhapsody', 'Thunder of Judgment']} charms={['Radiant Warp', 'Vital Rhythm', 'Overload Protection', 'Rapid Cast']} />
                <p>Loadout PvP được bình chọn cao nhất cho Magister. <Tip>Radiant Warp</Tip> có 50% dịch chuyển đi khi bị đánh, <Tip>Overload Protection</Tip> giữ HP trên 30% để <Tip>Vital Rhythm</Tip> cộng đủ 5 tầng.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Arcanarch" icon="skills/classes/arcanarch.png">
            <Alert type="gold" title="Xem trước (Season 4)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Nước Tideform">
                <Build techniques={['Tideburst', 'Frost Thorn', 'Frigid Spike', 'Judgment Thunder']} charms={['Radiant Warp', 'Overload Protection', 'Surging Tide', 'Riptide']} />
                <p><Tip>Riptide</Tip> vào Tideform (tăng sát thương) sau 5 phép Nước.</p>
              </Tab>
              <Tab label="Lửa Burn">
                <Build techniques={['Blackflame Scorch', 'Flare Eruption', 'Crimson Whirl', 'Blast Spirit']} charms={['Pyre of Souls', 'Ember Flare', 'Omnirune Sigil', 'Rapid Cast']} />
                <p><Tip>Flare Eruption</Tip> hút mọi ô Burn quanh mục tiêu, mỗi ô thêm 10% sát thương.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Formation Breaker', 'Riftwind Wheel', 'Wind Blade Spiral', 'Storm Rhapsody']} charms={['Rupture Storm', 'Cyclone Lament', 'Radiant Warp', 'Overload Protection']} />
                <p>Nối tiếp lối Gió PvP: <Tip>Rupture Storm</Tip> kích hoạt Laceration mỗi khi đối thủ bị hất tung.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Thaumaturge" icon="skills/classes/compass/class-25.webp">
            <Alert type="gold" title="Xem trước (Season 5)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Ánh sáng">
                <Build techniques={['Formation Breaker', 'Judgment Thunder', 'Void Lightwave', 'Lightning Grid']} charms={['Radiant Sear', 'Thunderbolt Mark', 'Glare Fusion', 'Gale Scar']} />
                <p><Tip>Lightning Grid</Tip> thả 8 cầu sét vùng 3×5, mỗi cầu nảy sang mục tiêu khác.</p>
              </Tab>
              <Tab label="Lửa Burn">
                <Build techniques={['Ravaging Flame', 'Blackflame Scorch', 'Flare Eruption', 'Blast Spirit']} charms={['Scorching Resonance', 'Phoenix Rise', 'Ember Flare', 'Pyre of Souls']} />
                <p><Tip>Scorching Resonance</Tip> tăng Fire Affinity theo số ô Burn quanh bạn, đúng thứ cơ chế nguyên tố thưởng nhiều nhất.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Formation Breaker', 'Backdraft Strike', 'Gale Plume', 'Riftwind Wheel']} charms={['Phoenix Rise', 'Gale Scar', 'Void Gale', 'Cyclone Lament']} />
                <p><Tip>Backdraft Strike</Tip> đánh rồi tự lùi khi đối thủ áp sát, <Tip>Phoenix Rise</Tip> là mạng thứ hai.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Entropist" icon="skills/classes/compass/class-29.webp">
            <Alert type="gold" title="Xem trước (Season 6)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Nước Rimebound">
                <Build techniques={['Tideburst', 'Frostfall Assault', 'Rime Shackle', 'Frost Shatter']} charms={['Riptide', 'Frost Undertow', 'Fluidshift', 'Frostflow Pact']} />
                <p><Tip>Frostflow Pact</Tip> tăng Water Affinity và đóng băng mục tiêu sau 4 lần trúng.</p>
              </Tab>
              <Tab label="Lửa Burn">
                <Build techniques={['Emberfall Inferno', 'Ashfall Inferno', 'Blackflame Scorch', 'Flare Eruption']} charms={['Cinder Dominion', 'Flameward', 'Scorching Resonance', 'Phoenix Rise']} />
                <p><Tip>Flameward</Tip> giảm sát thương nhận theo số ô Burn quanh bạn, vừa công vừa thủ.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Formation Breaker', 'Wayward Gale', 'Backdraft Strike', 'Gale Plume']} charms={['Phoenix Rise', 'Banishing Wind', 'Eclipse Pursuit', 'Gale Scar']} />
                <p>Lối thả diều: <Tip>Banishing Wind</Tip> đẩy lùi kẻ áp sát mỗi khi bạn mất hơn 10% HP, <Tip>Eclipse Pursuit</Tip> đánh Ánh sáng mỗi khi đối thủ di chuyển.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Tổng quan" desc="Điểm mạnh, điểm yếu, lộ trình class" icon="skills/classes/sorcerer.png">
        <p>Muốn chơi Sorcerer giỏi phải hiểu <strong>hệ nguyên tố</strong>: mỗi phép thuộc một hệ, và phần lớn sát thương nằm ở lớp nhân nguyên tố. Chọn đúng hệ và đúng nguồn chỉ số quan trọng hơn chọn đúng skill.</p>
        <ProsCons id="pros-cons" title="Điểm mạnh và điểm yếu">
          <Pro>Dọn quái diện rộng nhanh nhất game, đánh từ xa 4–6 ô</Pro>
          <Pro><Tip>Formation Breaker</Tip> là buff được mọi đội muốn có</Pro>
          <Pro>Accuracy sẵn có của class trừ thẳng vào tỉ lệ chặn của tank</Pro>
          <Con>Máu giấy: bị áp sát là chết nếu không mang charm sống sót</Con>
          <Con>Sát thương phụ thuộc Affinity của hệ, mà Affinity không có trên trang bị</Con>
          <Con>Nhiều lối chơi theo hệ, dễ chọn sai và phải làm lại cổ vật</Con>
        </ProsCons>

        <h3 id="path">Lộ trình class theo mùa</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Mở khi</th><th>Accuracy sẵn có</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Mage</td><td>Bắt đầu game</td><td>–</td></tr>
              <tr><td>II</td><td>Sorcerer</td><td>Lv 44, Cinder Ridge</td><td>+10%</td></tr>
              <tr><td>III</td><td>Archmage</td><td>Lv 82, Aqualis (Season 1)</td><td>+15%</td></tr>
              <tr><td>IV</td><td>Destroyer</td><td>Lv 106, Loong Haven (Season 2)</td><td>+20%</td></tr>
              <tr><td>V</td><td>Magister</td><td>Lv 136, Aethyris (Season 3)</td><td>+20%</td></tr>
              <tr><td>VI</td><td>Arcanarch</td><td>Lv 172, Harpadia (Season 4)</td><td>+20%</td></tr>
              <tr><td>VII</td><td>Thaumaturge</td><td>Lv 198, Ignis (Season 5)</td><td>+20%</td></tr>
              <tr><td>VIII</td><td>Entropist</td><td>Season 6</td><td>+20%</td></tr>
            </tbody>
          </table>
        </div>
        <p>Lên tier mới vẫn giữ mọi skill của các class trước, nên <Tip>Wind's Delight</Tip> của Mage hay <Tip>Divine Wrath</Tip> của Archmage vẫn nằm trong build tới tận Magister.</p>
      </Part>
      <Part id="stats" title="Chỉ số nên dồn" desc="Cơ chế và dòng phụ nên giữ" icon="tooltips/item_2206.png">
        <h3 id="element">Affinity quan trọng hơn Mastery</h3>
        <p>Sát thương nguyên tố được nhân với một tỉ lệ công trên thủ:</p>
        <p><strong>(1 + Affinity của hệ / hệ số ẩn + Elemental Mastery / hệ số ẩn) chia (1 + Aegis của địch + Elemental RES của địch)</strong></p>
        <ul>
          <li>Hai hệ số ẩn chênh nhau rất xa. Ở Champion (Season 2), <strong>1,000 Affinity của đúng hệ cho +14.9%</strong>, còn <strong>1,000 Elemental Mastery chỉ +1.2%</strong>.</li>
          <li>Mỗi đòn chỉ đọc Affinity của <strong>hệ của chính đòn đó</strong>: một đòn Gió dùng Wind Affinity và bỏ qua 4 hệ còn lại.</li>
          <li><strong>Affinity không bao giờ có trên trang bị.</strong> Nó đến từ cổ vật, Fantomon và skill (<Tip>Cyclone Lament</Tip> cho Gió, <Tip>Incarnation of Light</Tip> cho Ánh sáng…).</li>
        </ul>
        <Alert type="gold" title="Affinity và Mastery qua từng mùa">
          <p>Giá trị của 1,000 điểm khi đánh mục tiêu cùng bậc, từ lúc vừa lên bậc đến hết bậc III:</p>
          <SeasonStats kind="element" />
          <ul>
            <li><strong>S1:</strong> Mastery còn bằng 55–95% Affinity, nên chơi đủ 4 hệ với <Tip>Elemental Harmony</Tip> (cộng Elemental Mastery theo số hệ bạn mang) vẫn ổn.</li>
            <li><strong>Từ S2:</strong> Mastery chỉ còn khoảng 1/10 Affinity và càng về sau càng tụt. Destroyer top gần như bỏ Elemental Harmony: chỉ 6/27 người còn dùng, trong khi 21/27 dùng <Tip>Radiant Sear</Tip>. Hãy chọn 1–2 hệ chính, gom cổ vật và charm cho Affinity của hệ đó.</li>
          </ul>
        </Alert>

        <h3 id="crit">Crit, Accuracy và SPD</h3>
        <ul>
          <li><strong>Crit:</strong> 5% crit ẩn + Crit Rate % − Crit RES của địch. Mua Crit Rate trước chừng nào Crit DMG % còn lớn hơn (5% + Crit Rate %). <Tip>Mana Surge</Tip> và gem <Tip>T10 Amethyst</Tip> là nguồn Crit Rate % chính.</li>
          <li><strong>Accuracy</strong> trừ vào tỉ lệ chặn của địch, và đòn bị chặn thì không crit được. Đánh tank nhánh Knight thì Accuracy sẵn có của class rất đáng giá.</li>
          <li><strong>Dòng số cố định</strong> (Crit Rate, Accuracy không có %) bị chia cho một hệ số ẩn tăng theo level và Season Level, nên mạnh nhất lúc vừa lên bậc rồi yếu dần. Quy ra % trước khi so với dòng %.</li>
          <li><strong>SPD:</strong> số lượt tăng theo căn bậc hai của SPD, gấp đôi SPD chỉ được khoảng 1.4 lần số lượt. Với pháp sư, <Tip>Rapid Cast</Tip> (giảm 1 lượt hồi chiêu trước trận) thường đáng hơn cố đẩy SPD.</li>
        </ul>

        <h3 id="lines">Dòng phụ trang bị nên giữ</h3>
        <ul>
          <li><strong>ATK %</strong>, <strong>DMG Boost %</strong>, <strong>Crit Rate %</strong>, <strong>Crit DMG %</strong>.</li>
          <li><strong>Elemental Mastery</strong> ngang Affinity ở S1; từ S2 trở đi xếp sau các dòng trên (xem bảng Affinity và Mastery).</li>
          <li>Một dòng thủ (HP % hoặc DMG RES %) cho trang bị nào chưa có dòng tốt, vì Sorcerer rất mỏng.</li>
        </ul>
      </Part>
      <Part id="sets" title="Set đồ Season 2" desc="Set nào đáng săn, ở đâu" icon="tooltips/item_2216.png">
        <p>Đồ Season 1 mất Season Level khi server sang Season 2, yếu hơn cả đồ thường của Demonseal Gorge. Các set Season 2 đáng săn:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (ngày mở)</th><th>Set</th><th>2 món</th><th>4 món</th></tr></thead>
            <tbody>
              <tr><td>Warlord's Rest (ngày 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>Khiên cứu mạng lần đầu nhận đòn chí tử</td></tr>
              <tr><td>Bladeshire (ngày 40)</td><td>Masterful</td><td>Crit Rate +8%, SPD +20%</td><td>23% làm mới hồi chiêu và dùng lại phép vừa dùng</td></tr>
              <tr><td>Bladeshire (ngày 40)</td><td>Pursuit</td><td>Accuracy +8%, SPD +20%</td><td>22.5% gây Chi Explosion khi technique gây sát thương</td></tr>
              <tr><td>Celestship (ngày 53)</td><td>Chanting Prelude</td><td>Crit Rate +8%, Crit DMG +12%</td><td>Giảm 1 lượt hồi chiêu của phép hồi lâu nhất</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Indomitable</strong> là set đầu tiên vừa có sát thương vừa có mạng thứ hai, rất hợp Sorcerer mỏng máu. Về sau <strong>Masterful</strong> mạnh nhất cho pháp sư: <Tip>Divine Wrath</Tip> hay <Tip>Wind's Delight</Tip> được dùng lại ngay là thêm một lượt sát thương lớn.</p>
      </Part>
      <Part id="gems" title="Gem" desc="Gem nào gắn vào món nào" icon="tooltips/item_529.png">
        <p>Gem cộng % chỉ số gốc (level, bậc, class). Season 1 dùng 1 ô mỗi món, Season 2 dùng 2 ô.</p>
        <ul>
          <li><strong>Vũ khí chính:</strong> <Tip>T10 Obsidian</Tip> (ATK + DMG Boost).</li>
          <li><strong>Giày:</strong> <Tip>T10 Amethyst</Tip> (SPD + 2% Crit Rate ở T10, không bị giảm theo bậc).</li>
          <li><strong>Áo:</strong> <Tip>T10 Moonstone</Tip> (DEF + DMG RES) để bớt mỏng. Sorcerer chết là mất toàn bộ sát thương, một chút DMG RES rất đáng.</li>
        </ul>
        <p>Chi tiết ghép gem xem bài <Link to="/guides/sword-x-staff-gems">Gem</Link>.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pet nên dùng" icon="pets/nyxarchon.png">
        <ul>
          <li><strong><Tip>Nyxarchon</Tip></strong>: pet tốt nhất cho Sorcerer ở Season 1–2 (22/27 Destroyer top dùng). Phép vùng của bạn kích hoạt nó liên tục, mỗi lần giảm thêm 10% DEF của địch.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: từ ngày 46 Season 2, giảm 1 lượt hồi chiêu đầu trận và cho DMG Boost cả trận. Magister top gần như ai cũng dùng.</li>
          <li><strong><Tip>Zeioletus</Tip></strong>: thêm đòn Ánh sáng vùng và hất tung, hợp lối Ánh sáng nếu chưa có Nyxarchon.</li>
          <li><strong><Tip>Kels</Tip></strong>: xoá buff khi đánh, đáng dùng trong PvP.</li>
        </ul>
      </Part>
      <Part id="companions" title="Đồng hành" desc="Chỉ số đồng hành nên nhắm" icon="companions/npc_icon_8402.png">
        <p>Sorcerer ưu tiên đồng hành cho <strong>DMG Boost, ATK %, Crit Rate và Accuracy</strong>, thêm một hai đồng hành DMG RES cho đỡ mỏng.</p>
        <p>Xem bảng và lọc theo chỉ số ở trang <Link to="/guides/sword-x-staff-companions">Đồng hành</Link>.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Nguồn số liệu: cơ chế Affinity, Mastery, crit, SPD, gem, set đồ và lịch mở class từ dữ liệu game trên Purrwikimania; build Meta từ bảng xếp hạng Holy Radiance và Jade Tide; loadout PvP từ cộng đồng Purrwikimania. Cập nhật 12/2026.</small></p>
    </>
  );
}
