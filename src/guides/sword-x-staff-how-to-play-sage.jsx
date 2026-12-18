import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn chơi Sage',
  desc: 'Nhánh hồi máu và Erosion: cách tính lượng hồi, DoT, triệu hồi, lộ trình class, build từng tier, set đồ S2, gem, Fantomon.',
  order: 4,
  short: 'Sage',
  category: 'class',
  cover: 'skills/classes/sage.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Sage là nhánh <strong>hỗ trợ</strong> của Mage, nhưng không chỉ để hồi máu. Nhánh này có ba lối chơi rõ ràng: <strong>healer</strong> giữ cả đội sống, <strong>Erosion</strong> rải sát thương theo thời gian bằng hệ Bóng tối, và <strong>triệu hồi</strong> gọi vật triệu hồi đánh thay.</p>

      <Parts>
      <Part id="builds" title="Build theo tier" desc="Meta và PvP cho từng tier" icon="skills/classes/prophet.png" main>
        <Alert type="blue" title="Đọc build thế nào">
          <p>Build <strong>Meta</strong> là bộ người chơi top đang dùng thật (bảng xếp hạng Holy Radiance và Jade Tide, dữ liệu Purrwikimania). Build <strong>PvP</strong> lấy từ loadout cộng đồng hoặc do Horizon xếp theo một công thức chung.</p>
          <p>Skill triệu hồi không có hồi chiêu đầu trận (<Tip>Frenzy Totem</Tip>, <Tip>Waterling Summon</Tip>) đặt đầu; <Tip>Shadow of Termination</Tip> đặt cuối.</p>
        </Alert>
        <Tabs big>
          <Tab label="Mage" icon="skills/classes/mage.png">
            <p>Mage chung cho nhánh Sage và Sorcerer. Ở tier 1 cứ chơi sát thương vùng để lên Lv 44, vai trò hỗ trợ bắt đầu từ Sage.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Water Assault', "Wind's Delight", 'Water Shot', 'Fireball']} charms={['Water to Ice', 'Mana Surge', 'Unstable Aura', 'Elemental Mystery']} />
                <p><Tip>Water Assault</Tip> đánh vùng 3×4, <Tip>Wind's Delight</Tip> thả 7 đợt lưỡi gió. Đủ để dọn màn tới khi thăng tier.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Tempest Sphere', 'Flame Jet', 'Ice Spike', 'Cyclone']} charms={['Mana Surge', 'Elemental Mystery', 'Unstable Aura', 'Gale Shield']} />
                <p>Đánh từ xa bằng <Tip>Tempest Sphere</Tip>, đóng băng bằng <Tip>Ice Spike</Tip>, hất tung bằng <Tip>Cyclone</Tip>.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Sage" icon="skills/classes/sage.png">
            <p>Sage mở hai lối chơi của cả nhánh: <Tip>Dark Bullet</Tip>, <Tip>Shadow Impact</Tip>, <Tip>Shadow Erosion</Tip> cho Erosion, và <Tip>Radiant Restoration</Tip>, <Tip>Resurrection</Tip> cho healer.</p>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Dark Bullet', 'Shadow Impact', 'Weakening Hex', 'Flame Wolf Summon']} charms={['Shadow Erosion', 'Soul Impact', 'Insight', 'Elemental Mystery']} />
                <p><Tip>Shadow Erosion</Tip> có 40% gây Erosion mỗi lần đánh Bóng tối, <Tip>Insight</Tip> tăng Effect Hit Rate để Erosion trúng đều. <Tip>Flame Wolf Summon</Tip> gọi 2 sói tàng hình chia đòn, khi sói biến mất <Tip>Soul Impact</Tip> nổ thêm Bóng tối.</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Healing Touch', 'Void Blessing', 'Radiant Restoration', 'Iron Thorn']} charms={['Healing Mastery', 'Resurrection', 'Tough Soul', 'Gale Shield']} />
                <p><Tip>Radiant Restoration</Tip> hồi cả đội trong 4 ô, <Tip>Healing Touch</Tip> hồi và giải 1 debuff, <Tip>Void Blessing</Tip> tăng Max HP đồng minh. <Tip>Tough Soul</Tip> tăng HP, cũng là tăng lượng hồi.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Weakening Hex', 'Dark Bullet', 'Shadow Impact', 'Flame Wolf Summon']} charms={['Shadow Erosion', 'Curse Resonance', 'Insight', 'Gale Shield']} />
                <p><Tip>Curse Resonance</Tip> tăng sát thương theo số debuff trên đối thủ, <Tip>Gale Shield</Tip> cho khiên trước trận.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Arcanist" icon="skills/classes/arcanist.png">
            <p>Arcanist là tier của Season 1, có đủ lõi Erosion dùng tới cuối game: <Tip>Mana Blast</Tip>, <Tip>Abyssal Hand</Tip>, <Tip>Shadow of Termination</Tip>, <Tip>Linked Misfortune</Tip> (60% gây Erosion thêm một lần) và <Tip>Shadow Vengeance</Tip>.</p>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Mana Blast', 'Abyssal Hand', 'Dark Bullet', 'Shadow of Termination']} charms={['Shadow Erosion', 'Linked Misfortune', 'Shadow Vengeance', "Night's Blessing"]} />
                <p><strong>Đã đối chiếu:</strong> đúng là bộ PvP 4v4 "Poring" của cộng đồng, dùng tốt cả PvE lẫn PvP. Ba phép rải Erosion vùng, <Tip>Shadow of Termination</Tip> kích nổ ở cuối, <Tip>Night's Blessing</Tip> tăng sát thương Bóng tối.</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Healing Touch', 'Void Blessing', 'Radiant Restoration', 'Waterling Summon']} charms={['Healing Mastery', 'Resurrection', 'Shadow Vengeance', 'Overhealing']} />
                <p><Tip>Overhealing</Tip> có 30% hồi thêm cho mọi đồng minh trong 1 ô quanh mục tiêu, hợp khi đội đứng gần. <Tip>Waterling Summon</Tip> hành động ngay khi được gọi và hồi máu thêm.</p>
              </Tab>
              <Tab label="Booster">
                <Build techniques={['Healing Touch', 'Frenzy Totem', 'Weakening Hex', 'Dark Bullet']} charms={['Healing Mastery', 'Shadow Erosion', 'Insight', 'Overhealing']} />
                <p>Vừa hồi vừa buff: <Tip>Frenzy Totem</Tip> hỗ trợ đội từ lượt đầu, <Tip>Weakening Hex</Tip> làm yếu kẻ địch.</p>
              </Tab>
              <Tab label="PvP 4v4 hỗ trợ">
                <Build techniques={['Frenzy Totem', 'Waterling Summon', 'Healing Touch', 'Void Blessing']} charms={['Shadow Vengeance', 'Overhealing', 'Resurrection', 'Healing Mastery']} />
                <p>Bộ hỗ trợ 4v4 của cộng đồng: hai vật triệu hồi hành động ngay, <Tip>Resurrection</Tip> hồi sinh đồng đội một lần.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Dominator" icon="skills/classes/dominator.png">
            <p>Dominator (Season 2) có <Tip>Dark Starburst</Tip> (3 hit Bóng tối đơn mục tiêu), <Tip>Decoy Clone</Tip> (phân thân nối với một kẻ địch, phân thân mất bao nhiêu HP thì kẻ địch mất bấy nhiêu dưới dạng True DMG), <Tip>Rejuvenating Rain</Tip> và <Tip>Mantra of Blessings</Tip> (buff sát thương cho đồng minh có ATK cao nhất).</p>
            <Tabs>
              <Tab label="Meta Erosion (top server)">
                <Build techniques={['Mana Blast', 'Dark Starburst', 'Dark Bullet', 'Shadow of Termination']} charms={['Linked Misfortune', 'Shadow Erosion', "Night's Blessing", 'Shadow Vengeance']} />
                <p>4/16 Dominator top Jade Tide dùng y hệt bộ technique này; <Tip>Linked Misfortune</Tip> có ở 12/16 người. Biến thể: <Tip>Abyssal Hand</Tip> (gây Slow) thay <Tip>Dark Bullet</Tip>. <strong>Pet: <Tip>Nyxarchon</Tip></strong> (9/16 người dùng).</p>
              </Tab>
              <Tab label="Healer (top server)">
                <Build techniques={['Frenzy Totem', 'Radiant Restoration', 'Void Blessing', 'Waterling Summon']} charms={['Healing Mastery', 'Mantra of Blessings', 'Overhealing', 'Resurrection']} />
                <p>Bộ của Dominator hạng 2 Jade Tide, một healer hỗ trợ. Hai vật triệu hồi hành động ngay lượt đầu, <Tip>Mantra of Blessings</Tip> buff DPS chính của đội, <Tip>Resurrection</Tip> cứu một người chết.</p>
                <p>Nếu bạn là người có ATK cao nhất đội, hoặc đã có Sage khác mang Mantra, đổi nó sang <Tip>Shadow Vengeance</Tip>: Mantra chỉ áp lên người ATK cao nhất và chỉ bản cao nhất có hiệu lực.</p>
              </Tab>
              <Tab label="Erosion vùng">
                <Build techniques={['Mana Blast', 'Dark Starburst', 'Dark Bullet', 'Shadow Impact']} charms={['Linked Misfortune', 'Shadow Erosion', 'Mantra of Blessings', 'Aberrancy']} />
                <p>Cho màn đông quái. <Tip>Aberrancy</Tip> giảm sát thương nhận từ kẻ địch đang dính debuff, mà Erosion vùng gần như rải debuff lên tất cả.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Abyssal Hand', 'Dark Starburst', 'Dark Bullet', 'Shadow of Termination']} charms={['Linked Misfortune', 'Shadow Erosion', 'Mantra of Blessings', 'Shadow Vengeance']} />
                <p>Bộ burst đơn giản: rải Erosion, làm chậm bằng <Tip>Abyssal Hand</Tip>, kích nổ bằng <Tip>Shadow of Termination</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4 hỗ trợ">
                <Build techniques={['Void Blessing', 'Decoy Clone', 'Waterling Summon', 'Rejuvenating Rain']} charms={['Aberrancy', 'Shadow Vengeance', 'Mantra of Blessings', 'Resurrection']} />
                <p>Loadout hỗ trợ 4v4 được bình chọn cao nhất cho Dominator, gần giống bộ của Dominator hạng 19 Jade Tide. <Tip>Decoy Clone</Tip> gây True DMG xuyên khiên và phản đòn.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Prophet" icon="skills/classes/prophet.png">
            <p>Prophet (Season 3) là tier healer thật sự, với <Tip>Radiant Rhythm</Tip> (hồi lan tối đa 5 lần) và <Tip>Rejuvenating Elixir</Tip> (bình thuốc tự dùng khi đồng minh dưới 50% HP). Lối Bóng tối có <Tip>Desperate Shadow</Tip> (gây debuff ngẫu nhiên) và <Tip>Hexed Blast</Tip> (thêm hit theo số loại debuff trên mục tiêu).</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Desperate Shadow', 'Hexed Blast', 'Soul Reap', 'Frenzy Totem']} charms={['Ring of Omen', 'Shadowy Current', 'Soul Pact Resonance', 'Mantra of Blessings']} />
                <p>Cả 9 Prophet top Holy Radiance dùng <Tip>Desperate Shadow</Tip>, 8/9 dùng <Tip>Hexed Blast</Tip>. <Tip>Frenzy Totem</Tip> là vật triệu hồi, giữ <Tip>Soul Pact Resonance</Tip> (tăng ATK khi có triệu hồi) luôn bật. <strong>Pet: <Tip>Pandarial</Tip></strong> (7/9 người dùng).</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Rejuvenating Rain', 'Healing Touch', 'Radiant Rhythm', 'Radiant Restoration']} charms={['Phantom Light', 'Overhealing', 'Rejuvenating Elixir', 'Resurrection']} />
                <p><Tip>Phantom Light</Tip> chuyển 100% lượng hồi dư thành khiên, nên không phí lượng hồi nào. Từ Season 3 phép hồi Class II yếu đi, nên dần thay <Tip>Radiant Restoration</Tip> bằng phép hồi của Prophet khi có.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Decoy Clone', 'Desperate Shadow', 'Hexed Blast', 'Soul Reap']} charms={['Shadowy Current', 'Mantra of Blessings', 'Shadow Vengeance', 'Ring of Omen']} />
                <p>Mạnh nhất khi gặp tank: <Tip>Decoy Clone</Tip> bỏ qua khiên và phản đòn, <Tip>Soul Reap</Tip> kết liễu khi đối thủ còn ít máu. Khó đánh Berserker có mạng thứ hai.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Hierarch" icon="skills/classes/hierarch.png">
            <Alert type="gold" title="Xem trước (Season 4)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Darkveil Formation', 'Void Assault', 'Judgment Word', 'Shadow of Termination']} charms={['Hex Edict', 'Nightshade Soulplate', 'Veritas Pact', 'Linked Misfortune']} />
                <p><Tip>Nightshade Soulplate</Tip> kích hoạt 1 Erosion mỗi cuối lượt và giảm sát thương nhận, <Tip>Hex Edict</Tip> gây thêm Erosion mỗi khi debuff trúng.</p>
              </Tab>
              <Tab label="Triệu hồi">
                <Build techniques={['Rock Rex Summon', 'Thalasson Summon', 'Phantom Summon', 'Flamewyrm Summon']} charms={["Summoner's Frenzy", 'Summoning Pact', 'Soulweave', 'Eidolon Whisper']} />
                <p>Bốn vật triệu hồi, <Tip>Eidolon Whisper</Tip> tăng ATK và đẩy lượt cho chúng.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Darkveil Formation', 'Void Assault', 'Decoy Clone', 'Shadow of Termination']} charms={['Hex Edict', 'Nightshade Soulplate', 'Shadow Vengeance', 'Linked Misfortune']} />
                <p><Tip>Darkveil Formation</Tip> không hồi chiêu đầu trận, rải Erosion ngay lượt đầu.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Demiurge" icon="skills/classes/compass/class-26.webp">
            <Alert type="gold" title="Xem trước (Season 5)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Darkveil Formation', 'Ravenous Curse', 'Shadow Wraith', 'Eclipse Burst']} charms={['Soul Corrosion', 'Shadow Erosion', 'Linked Misfortune', 'Cursed Link']} />
                <p><Tip>Soul Corrosion</Tip> kích hoạt Erosion mỗi khi sát thương Bóng tối trúng mục tiêu đang dính Erosion.</p>
              </Tab>
              <Tab label="Triệu hồi">
                <Build techniques={['Thalasson Summon', 'Flamewyrm Summon', 'Flora Summon', 'Wraithguard Summon']} charms={['Soulweave', 'Eidolon Whisper', 'Deathrattle', 'Soulbinder']} />
                <p><Tip>Soulbinder</Tip> làm vật triệu hồi vĩnh viễn đầu tiên trâu hơn và mạnh hơn.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Darkveil Formation', 'Eclipse Burst', 'Void Assault', 'Decoy Clone']} charms={['Soul Corrosion', 'Cursed Link', 'Nightshade Soulplate', 'Shadow Vengeance']} />
                <p><Tip>Eclipse Burst</Tip> làm chậm và kích nổ ngay Erosion trên mục tiêu.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Omnifex" icon="skills/classes/compass/class-30.webp">
            <Alert type="gold" title="Xem trước (Season 6)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Debuff">
                <Build techniques={['Decoy Clone', 'Ravenous Curse', 'Darkveil Formation', 'Triune Salvo']} charms={['Shadow Vengeance', 'Mantra of Blessings', 'Cursed Link', 'Hexecho']} />
                <p><Tip>Hexecho</Tip> tăng Effect Hit Rate và tăng ATK mỗi khi debuff trúng.</p>
              </Tab>
              <Tab label="Triệu hồi">
                <Build techniques={['Tideguard Summon', 'Thalasson Summon', 'Flora Summon', 'Flamewyrm Summon']} charms={['Phantomcraft', 'Spiritune', 'Soulbinder', 'Eidolon Whisper']} />
                <p><Tip>Phantomcraft</Tip> gọi thêm Shadeborn mỗi khi vật triệu hồi hạ được kẻ địch.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Darkveil Formation', 'Doom Spiral', 'Eclipse Burst', 'Decoy Clone']} charms={['Hexecho', 'Cursed Link', 'Nightshade Soulplate', 'Shadow Vengeance']} />
                <p><Tip>Doom Spiral</Tip> cộng Etch không thể bị xoá lên một mục tiêu.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Tổng quan" desc="Điểm mạnh, điểm yếu, lộ trình class" icon="skills/classes/sage.png">
        <p>Trong đội 4 người, một Sage healer biết chơi quyết định đội có qua được dungeon khó hay không. Khi chơi một mình hoặc đánh boss, lối Erosion của Dominator và Prophet gây sát thương ngang các nhánh DPS.</p>
        <ProsCons id="pros-cons" title="Điểm mạnh và điểm yếu">
          <Pro>Class hồi máu duy nhất, đội nào cũng cần</Pro>
          <Pro>Erosion và <Tip>Decoy Clone</Tip> gây sát thương bỏ qua khiên và phản đòn</Pro>
          <Pro>Có charm cứu mạng riêng (<Tip>Shadow Vengeance</Tip>) và hồi sinh đồng đội (<Tip>Resurrection</Tip>)</Pro>
          <Con>Sát thương Erosion không crit, nên không ăn theo Crit Rate hay Crit DMG</Con>
          <Con>Phép hồi của class cũ yếu dần từ Season 3, phải thay phép theo tier</Con>
          <Con>Lối triệu hồi phụ thuộc vật triệu hồi sống được hết thời gian, khó ở nội dung khó</Con>
        </ProsCons>

        <h3 id="path">Lộ trình class theo mùa</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Mở khi</th><th>Bonus sẵn có</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Mage</td><td>Bắt đầu game</td><td>–</td></tr>
              <tr><td>II</td><td>Sage</td><td>Lv 44, Cinder Ridge</td><td>Healing Boost +10%, Crit RES +5%</td></tr>
              <tr><td>III</td><td>Arcanist</td><td>Lv 82, Aqualis (Season 1)</td><td>Healing Boost +15%, Crit RES +7.5%</td></tr>
              <tr><td>IV</td><td>Dominator</td><td>Lv 106, Loong Haven (Season 2)</td><td>Healing Boost +20%, Crit RES +10%</td></tr>
              <tr><td>V</td><td>Prophet</td><td>Lv 136, Aethyris (Season 3)</td><td>Healing Boost +20%, Crit RES +10%</td></tr>
              <tr><td>VI</td><td>Hierarch</td><td>Lv 172, Harpadia (Season 4)</td><td>Healing Boost +20%, Crit RES +10%</td></tr>
              <tr><td>VII</td><td>Demiurge</td><td>Lv 198, Ignis (Season 5)</td><td>Healing Boost +20%, Crit RES +10%</td></tr>
              <tr><td>VIII</td><td>Omnifex</td><td>Season 6</td><td>Healing Boost +20%, Crit RES +10%</td></tr>
            </tbody>
          </table>
        </div>
      </Part>
      <Part id="stats" title="Chỉ số nên dồn" desc="Cơ chế và dòng phụ nên giữ" icon="tooltips/item_2206.png">
        <h3 id="healing">Lượng hồi máu tính thế nào</h3>
        <p><strong>Lượng hồi = (Max HP của người hồi × Healing Power + phần cố định) × (1 + Healing Boost)</strong></p>
        <ul>
          <li><strong>Healing Power</strong> là % ghi trên skill, chỉ phụ thuộc chất lượng skill. Phần cố định tăng theo level skill.</li>
          <li>Vì lượng hồi tính theo <strong>Max HP của chính bạn</strong>, healer cần HP: mỗi % HP thêm vào là thêm lượng hồi.</li>
          <li><strong>Healing Boost</strong> cộng thẳng (class đã cho sẵn 10–20%). Từ +500% trở lên mới bị giảm hiệu quả, nên thực tế không lo chạm trần.</li>
          <li>Dòng <strong>Bonus Healing</strong> số cố định bị chia cho cùng hệ số ẩn với Crit Rate số cố định, xem bảng theo mùa bên dưới.</li>
        </ul>
        <Alert type="red" title="Season 3: phép hồi của class cũ yếu đi">
          <p>Phần cố định của phép hồi tăng theo một đường cong game chọn theo class của skill. Từ bậc Master (Season 3), skill của Class I và II dùng chung một đường cong thấp: ở skill level 200, <Tip>Radiant Restoration</Tip> (Class II) chỉ còn khoảng 20% phần cố định so với Season 2. Khi lên Season 3, hãy ưu tiên phép hồi của Dominator và Prophet (<Tip>Rejuvenating Rain</Tip>, <Tip>Radiant Rhythm</Tip>).</p>
          <p>Dungeon từ bậc Paragon (Season 4) còn giảm lượng hồi: 20% ở Nightmare, 55% ở Purgatory và Abyss.</p>
        </Alert>
        <Alert type="gold" title="Dòng số cố định qua từng mùa">
          <p>Bonus Healing, Crit Rate và Crit RES dạng số (không có %) được đổi ra % bằng cách chia cho một hệ số ẩn: <strong>% thật = số trên dòng ÷ hệ số</strong>. Hệ số tăng theo level, Season Level cũng tính là level, và mỗi bậc dùng một bảng riêng:</p>
          <SeasonStats />
          <ul>
            <li><strong>Trong một mùa</strong>, dòng số mạnh nhất lúc vừa lên bậc rồi yếu dần. Season Level đẩy hệ số lên rất nhanh: hết 70 Season Level của S1, hệ số gấp khoảng 20 lần ở Lv 100.</li>
            <li><strong>Lên bậc mùa mới</strong> thì hệ số về lại bảng thấp hơn (cuối S1 là 182,167, vừa lên Champion chỉ còn 44,737), nên đầu mùa là lúc dòng số đáng giá nhất.</li>
            <li>Số trên đồ mỗi mùa một khác, nên đừng nhìn số tuyệt đối: quy ra % theo level bạn đang ở rồi so với dòng %. Dòng % không bao giờ bị chia.</li>
          </ul>
        </Alert>

        <h3 id="erosion">Erosion và sát thương Bóng tối</h3>
        <ul>
          <li><strong>Erosion là debuff</strong>: tỉ lệ gây được = tỉ lệ gốc của skill × (1 + Effect Hit Rate của bạn) / (1 + Effect RES của địch). Lối Erosion cần <strong>Effect Hit Rate</strong> (charm <Tip>Insight</Tip>, dòng trên đồ) và hưởng lợi lớn từ <Tip>Ring of Omen</Tip> (giảm Effect RES của địch).</li>
          <li><strong>Sát thương Erosion không crit.</strong> Crit chỉ tăng phần sát thương trực tiếp của phép, nên build Erosion đặt Crit sau Dark Affinity, ATK và Effect Hit Rate.</li>
          <li>Mọi phép Erosion đều là hệ <strong>Bóng tối</strong>, nên gom cổ vật cho <strong>Dark Affinity</strong>. Ở Champion, 1,000 Affinity đúng hệ cho +14.9% sát thương, còn 1,000 Elemental Mastery chỉ +1.2%.</li>
          <li><Tip>Shadow of Termination</Tip> kích nổ toàn bộ Erosion trên mục tiêu, luôn đặt ở ô cuối để nó dùng sau khi đã rải đủ Erosion.</li>
        </ul>

        <h3 id="lines">Dòng phụ trang bị nên giữ</h3>
        <ul>
          <li><strong>Healer:</strong> HP %, Healing Boost %, DEF %, DMG RES %, Crit RES %.</li>
          <li><strong>Erosion:</strong> ATK %, DMG Boost %, Effect Hit Rate, dòng <em>Gains X% of Effect Hit as ATK</em> (vừa trúng debuff vừa ra ATK).</li>
          <li>Dòng số cố định (Crit Rate, Crit RES, Bonus Healing không có %): quy ra % bằng bảng ở trên, chỉ giữ khi vẫn cao hơn dòng % cùng ô.</li>
        </ul>
      </Part>
      <Part id="sets" title="Set đồ Season 2" desc="Set nào đáng săn, ở đâu" icon="tooltips/item_2216.png">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (ngày mở)</th><th>Set</th><th>2 món</th><th>4 món</th><th>Hợp với</th></tr></thead>
            <tbody>
              <tr><td>Warlord's Rest (ngày 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>Khiên cứu mạng lần đầu nhận đòn chí tử</td><td>Erosion</td></tr>
              <tr><td>Cloudcrest Temple (ngày 27)</td><td>Ephemeral</td><td>DEF +20%, HP +20%</td><td>12% dịch chuyển đi khi bị đánh</td><td>Healer</td></tr>
              <tr><td>Celestship (ngày 53)</td><td>Cold</td><td>Block Rate +8%, HP +20%</td><td>16% đóng băng người đánh mình</td><td>Healer</td></tr>
            </tbody>
          </table>
        </div>
        <p>Healer nên chọn set có <strong>HP +20%</strong>: vừa trâu hơn vừa hồi nhiều hơn, vì lượng hồi tính theo Max HP. Ephemeral còn giúp healer đứng sau thoát khỏi kẻ áp sát. Đồ Season 1 mất Season Level khi sang Season 2, nên thay ngay từ đồ Jade của Demonseal Gorge.</p>
      </Part>
      <Part id="gems" title="Gem" desc="Gem nào gắn vào món nào" icon="tooltips/item_529.png">
        <ul>
          <li><strong>Healer:</strong> <Tip>T10 Amber</Tip> (HP + Healing Boost) ở mũ, giày; <Tip>T10 Beryl</Tip> (HP) ở áo nếu chưa cần thủ. Cả hai đều tăng lượng hồi.</li>
          <li><strong>Erosion:</strong> <Tip>T10 Obsidian</Tip> ở vũ khí chính, <Tip>T10 Moonstone</Tip> ở áo cho đỡ mỏng.</li>
          <li>Season 1 dùng 1 ô mỗi món, Season 2 dùng 2 ô. Chi tiết ghép gem xem bài <Link to="/guides/sword-x-staff-gems">Gem</Link>.</li>
        </ul>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pet nên dùng" icon="pets/pandarial.png">
        <ul>
          <li><strong>Erosion:</strong> <Tip>Nyxarchon</Tip> (9/16 Dominator top dùng), phép vùng của bạn kích hoạt nó liên tục và giảm DEF địch cho cả đội. <Tip>Pandarial</Tip> từ ngày 46 Season 2, 7/9 Prophet top dùng.</li>
          <li><strong>Healer:</strong> <Tip>Mandragora</Tip> hồi thêm mỗi khi bạn dùng phép lên đồng minh; <Tip>Aegiswing</Tip> nếu bản thân hay chết (5/16 Dominator top dùng).</li>
          <li><strong><Tip>Herbote</Tip></strong>: tự hồi đầu lượt khi dưới 80% HP và có thể giải debuff, hợp healer chơi một mình.</li>
        </ul>
      </Part>
      <Part id="companions" title="Đồng hành" desc="Chỉ số đồng hành nên nhắm" icon="companions/npc_icon_8439.png">
        <p>Healer ưu tiên đồng hành cho <strong>Healing Boost, HP % và DMG RES</strong>; một số đồng hành nhánh Sage (Suzu, Suimo, Lillie…) cho Healing Boost ở Lv 100. Lối Erosion ưu tiên <strong>DMG Boost và ATK %</strong>.</p>
        <p>Xem bảng và lọc theo chỉ số ở trang <Link to="/guides/sword-x-staff-companions">Đồng hành</Link>.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Nguồn số liệu: cách tính lượng hồi, đường cong phép hồi theo mùa, debuff, Affinity, gem, set đồ và lịch mở class từ dữ liệu game trên Purrwikimania; build Meta từ bảng xếp hạng Holy Radiance và Jade Tide; loadout PvP từ cộng đồng Purrwikimania. Cập nhật 12/2026.</small></p>
    </>
  );
}
