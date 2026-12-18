import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../components/guide';

export const meta = {
  title: 'Hướng dẫn chơi Duelist',
  desc: 'Nhánh DPS cận chiến: lộ trình class theo mùa, chỉ số nên dồn, build từng tier, set đồ S2, gem, Fantomon.',
  order: 1,
  short: 'Duelist',
  category: 'class',
  cover: 'skills/classes/duelist.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Duelist là nhánh <strong>sát thương cận chiến</strong> của Warrior: lao vào, dồn sát thương thật nhanh rồi kết liễu. Đổi lại máu và thủ mỏng, nên chơi Duelist là chơi với tốc độ: ra đòn trước, kết thúc trận trước khi bị đánh trả.</p>

      <Parts>
      <Part id="builds" title="Build theo tier" desc="Meta và PvP cho từng tier" icon="skills/classes/ravager.png" main>
        <Alert type="blue" title="Đọc build thế nào">
          <p>Build <strong>Meta</strong> là bộ mà người chơi top đang dùng thật (bảng xếp hạng server Holy Radiance và Jade Tide, dữ liệu Purrwikimania). Build <strong>PvP</strong> lấy từ loadout cộng đồng hoặc do Horizon xếp theo một công thức chung: 1 skill mở đầu, 2 skill sát thương đơn mục tiêu, 1 skill khống chế hoặc giải buff; charm gồm 1 charm cứu mạng, 2 charm sát thương, 1 charm tốc độ hoặc phòng thủ.</p>
          <p>Thứ tự technique là thứ tự game ưu tiên dùng. Skill có Zero Initial CD hoặc buff trước trận nên đặt đầu.</p>
        </Alert>
        <Tabs big>
          <Tab label="Warrior" icon="skills/classes/warrior.png">
            <p>Ở tier 1 bạn mới có vài skill, nên chỉ cần một bộ đi màn và một bộ đánh người. Mục tiêu là lên Lv 44 nhanh để thăng Duelist.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Whirlwind Slash', 'Quadrant Slash']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Block Awareness']} />
                <p><Tip>Boiling Bloodlust</Tip> không có hồi chiêu đầu trận, tăng Crit Rate và Crit DMG suốt 4 lượt. <Tip>Leap Attack</Tip> nhảy vào giữa đám quái, sau đó <Tip>Whirlwind Slash</Tip> (4 hit) và <Tip>Quadrant Slash</Tip> dọn quanh người.</p>
                <p><Tip>Blade of Lament</Tip> hút máu theo từng đòn, đủ để đi màn liên tục mà không cần hồi máu.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Lion Combo', 'Heavy Impact']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Pure Protection']} />
                <p>Mở đầu bằng buff crit, nhảy tới đối thủ, <Tip>Lion Combo</Tip> đánh 3 hit và <Tip>Heavy Impact</Tip> hất tung. <Tip>Pure Protection</Tip> tạo khiên mỗi khi tụt dưới 50% HP.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Duelist" icon="skills/classes/duelist.png">
            <p>Duelist có thêm <Tip>Sunset Sword</Tip> (5 hit vùng 3×2 trước mặt), <Tip>Darkness Descends</Tip> (nhảy tới và xoá 1 buff) và hai charm quan trọng cho cả nhánh: <Tip>Crit Mastery</Tip>, <Tip>Indomitable Will</Tip>.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Boiling Bloodlust', 'Gravity Pull', 'Whirlwind Slash', 'Sunset Sword']} charms={['Insightful Eye', 'Crit Mastery', 'Blade Tempest', 'Blade of Lament']} />
                <p><Tip>Gravity Pull</Tip> kéo cả cụm quái lại một chỗ (tầm 7 ô), rồi <Tip>Whirlwind Slash</Tip> và <Tip>Sunset Sword</Tip> đánh trúng hết. <Tip>Blade Tempest</Tip> có 40% thêm một đòn Gió mỗi lần trúng, nên càng nhiều hit càng lời.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Boiling Bloodlust', 'Darkness Descends', 'Lion Combo', 'Sunset Sword']} charms={['Insightful Eye', 'Crit Mastery', 'Indomitable Will', 'Blade of Lament']} />
                <p>Bộ dồn một mục tiêu. <Tip>Darkness Descends</Tip> nhảy thẳng vào boss và xoá 1 buff (thường là khiên), sau đó <Tip>Lion Combo</Tip> và <Tip>Sunset Sword</Tip> dồn 8 hit. <Tip>Indomitable Will</Tip> cho bạn sống sót qua đòn chí tử đầu tiên.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Darkness Descends', 'Lion Combo', 'Sunset Sword']} charms={['Indomitable Will', 'Insightful Eye', 'Crit Mastery', 'Blade of Lament']} />
                <p>Cùng khung với bộ Boss, ưu tiên <Tip>Indomitable Will</Tip> lên đầu. Đối thủ thường mở trận bằng khiên hoặc buff, <Tip>Darkness Descends</Tip> xoá ngay một cái.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Berserker" icon="skills/classes/berserker.png">
            <p>Berserker là tier của Season 1. Cả lối chơi xoay quanh <Tip>Blade of Judgment</Tip>: mỗi lần trúng gắn 1 Mark, đủ 10 Mark thì nổ thêm một đòn vật lý. Vì vậy build Berserker nào cũng ưu tiên skill nhiều hit: <Tip>Eclipse Slash</Tip> (6 hit), <Tip>Sunset Sword</Tip> (5 hit), <Tip>Whirlwind Slash</Tip> (4 hit).</p>
            <p>Chỉ số: Physical Mastery, Crit Rate, Crit DMG, ATK. Crit Rate sẵn có của class là 15%, cộng thêm 5% ẩn, nên bạn cần khoảng 50–60% Crit Rate từ đồ và gem để crit đều.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Lion Combo', 'Sunset Sword', 'Whirlwind Slash', 'Eclipse Slash']} charms={['Blade of Judgment', 'Crit Mastery', 'Insightful Eye', 'Blazing Clash']} />
                <p>Bộ của Berserker tier 3 cao nhất trong top 100 Jade Tide, khớp với các loadout cộng đồng. Ba skill nhiều hit đẩy Mark lên 10 trong một lượt, <Tip>Lion Combo</Tip> lấp khoảng trống giữa các lần hồi chiêu. <Tip>Blazing Clash</Tip> tăng sát thương sau mỗi 4 technique, cộng dồn tới 3 lần.</p>
                <p><strong>Pet: <Tip>Nyxarchon</Tip></strong>.</p>
              </Tab>
              <Tab label="Dungeon">
                <Build techniques={['Flame Aura', 'Doom Blade', 'Eclipse Slash', 'Sunset Sword']} charms={['Blade of Judgment', 'Indomitable Will', 'Insightful Eye', 'Blade of Lament']} />
                <p>Cho dungeon khó, nơi chết là mất lượt. <Tip>Flame Aura</Tip> buff bản thân và 3 đồng minh, <Tip>Doom Blade</Tip> nhảy vào, hất tung và có 50% gây Armor Break. Hai charm sống sót (<Tip>Indomitable Will</Tip>, <Tip>Blade of Lament</Tip>) giúp bạn đứng tới cuối phòng.</p>
              </Tab>
              <Tab label="Đi màn nhanh">
                <Build techniques={["Hunter's Judgment", 'Sunset Sword', 'Fire Slash', 'Whirlwind Slash']} charms={['Insightful Eye', 'Blade of Judgment', 'Indomitable Will', 'Blade Siphon']} />
                <p><Tip>Hunter's Judgment</Tip> kéo cả cụm quái trong 4 ô về trước mặt, ba skill còn lại đều đánh vùng. <Tip>Blade Siphon</Tip> hồi máu mỗi lần crit, hợp khi bạn đã có Crit Rate cao.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Doom Blade', 'Lion Combo', 'Sunset Sword', 'Eclipse Slash']} charms={['Blade of Judgment', 'Insightful Eye', 'Crit Mastery', 'Indomitable Will']} />
                <p>Loadout PvP được cộng đồng bình chọn cao nhất cho Berserker. <Tip>Doom Blade</Tip> nhảy tới từ 5 ô và có thể phá giáp, sau đó dồn 14 hit trong hai lượt. Điều kiện quan trọng nhất: <strong>SPD phải cao hơn đối thủ</strong> để ra đòn trước.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Conqueror" icon="skills/classes/conqueror.png">
            <p>Conqueror (Season 2) là bước ngoặt của nhánh: skill chủ lực chuyển sang Lửa, Gió, Bóng tối, nên bạn phải <strong>chuyển Physical Mastery sang Elemental Mastery</strong>. Hai charm mới thành lõi cho mọi build từ đây: <Tip>Piercing Assault</Tip> (bỏ qua một phần DEF, mạnh thêm theo số buff bạn có) và <Tip>Tactical Adaptation</Tip> (tăng sát thương khi quanh bạn có từ 3 địch trở xuống, giảm sát thương nhận khi bị vây).</p>
            <p><Tip>Blade of Judgment</Tip> vẫn chơi được nhưng không còn là charm sát thương tốt nhất.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Flickering Blade', 'Blade Storm', 'Flash Fire', 'Darkness Descends']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Insightful Eye']} />
                <p>4 người trong top 100 Jade Tide dùng y hệt bộ này, và gần như mọi Conqueror top đều có <Tip>Flickering Blade</Tip>, <Tip>Blade Storm</Tip>, <Tip>Piercing Assault</Tip>, <Tip>Tactical Adaptation</Tip>, <Tip>Indomitable Will</Tip>.</p>
                <p><Tip>Flickering Blade</Tip> có 60% tự dùng lại (tối đa 2 lần mỗi lượt) nếu mục tiêu chưa chết. <Tip>Flash Fire</Tip> không có hồi chiêu đầu trận, nhảy vào mục tiêu cách 2 ô. Khi Crit Rate đã đủ, đổi <Tip>Insightful Eye</Tip> sang <Tip>Crit Mastery</Tip>.</p>
                <p><strong>Pet: <Tip>Nyxarchon</Tip></strong> (19/21 Conqueror top dùng).</p>
              </Tab>
              <Tab label="Bóng tối">
                <Build techniques={['Flash Fire', 'Doom Blade', 'Soul Piercer', 'Flickering Blade']} charms={['Piercing Assault', 'Tactical Adaptation', 'Crit Mastery', 'Soul Splash']} />
                <p>Biến thể có <Tip>Doom Blade</Tip> (phá giáp) và <Tip>Soul Piercer</Tip> (hút máu 10%). Người chơi top dùng bộ này lấy <Tip>Crit Mastery</Tip> và <Tip>Soul Splash</Tip> thay cho charm cứu mạng: sát thương cao hơn nhưng không có mạng thứ hai. Nếu hay chết, đổi <Tip>Soul Splash</Tip> lại thành <Tip>Indomitable Will</Tip>.</p>
              </Tab>
              <Tab label="Vật lý (Blade of Judgment)">
                <Build techniques={['Blade Storm', 'Flickering Blade', 'Eclipse Slash', 'Sunset Sword']} charms={['Blade of Judgment', 'Piercing Assault', 'Blade Siphon', 'Indomitable Will']} />
                <p>Cho ai vẫn muốn giữ lối nhiều hit của Berserker. Người chơi top dùng lối này đã thay <Tip>Whirlwind Slash</Tip> bằng <Tip>Flickering Blade</Tip>.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Flame Aura', 'Doom Blade', 'Flickering Blade', 'Darkness Descends']} charms={['Crit Mastery', 'Blazing Clash', 'Tactical Adaptation', 'Piercing Assault']} />
                <p>Đánh boss đơn lẻ, <Tip>Tactical Adaptation</Tip> gần như luôn bật. <Tip>Flame Aura</Tip> cho bạn thêm một buff, nghĩa là <Tip>Piercing Assault</Tip> bỏ qua thêm 10% DEF.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Gale Dance', 'Flash Fire', 'Flickering Blade', 'Blade Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Crit Mastery', 'Indomitable Will']} />
                <p>Bộ của Conqueror hạng 15 Jade Tide. <Tip>Gale Dance</Tip> thi triển trước trận, tăng SPD và tầm di chuyển để bạn ra đòn trước. Nếu SPD đã hơn đối thủ, đổi nó sang <Tip>Darkness Descends</Tip> để xoá buff.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Ravager" icon="skills/classes/ravager.png">
            <p>Ravager (Season 3) có thêm <Tip>Solaris Storm</Tip> (Lửa vùng quanh người, không hồi chiêu đầu trận), <Tip>Air Break</Tip> (phá giáp 80%) và <Tip>Shadow End</Tip> (kết liễu liên hoàn ở màn đông quái). Tuy vậy <strong>Ravager top không chơi lối crit nhiều hit</strong> mà giữ lõi của Conqueror.</p>
            <Tabs>
              <Tab label="Meta (top server)">
                <Build techniques={['Blade Storm', 'Doom Blade', 'Dreadful Shadow', 'Soul Piercer']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Soul Breaker']} />
                <p>Cả 8 Ravager top Holy Radiance đều có <Tip>Blade Storm</Tip>. Ba skill còn lại đều đánh vùng bằng Bóng tối, <Tip>Dreadful Shadow</Tip> còn có thể gây Fear. <Tip>Soul Breaker</Tip> mạnh dần khi mục tiêu mất máu.</p>
                <p><strong>Pet: <Tip>Pandarial</Tip></strong> (5/8 người dùng; ra mắt ngày 46 của Season 2).</p>
              </Tab>
              <Tab label="Lửa">
                <Build techniques={['Blade Storm', 'Flash Fire', 'Flickering Blade', 'Solaris Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Soul Breaker']} />
                <p>Biến thể Lửa của người chơi top, hợp đồ nhiều Fire Affinity. <Tip>Solaris Storm</Tip> dọn quái quanh người ngay lượt đầu.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Darkness Descends', 'Flash Fire', 'Flickering Blade', 'Blade Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Dominant Gaze', 'Indomitable Will']} />
                <p><Tip>Dominant Gaze</Tip> tăng sát thương lên mục tiêu còn trên 70% HP, rất mạnh ở đầu trận PvP. Cần <Tip>Pandarial</Tip> và SPD hơn đối thủ; nếu chậm hơn, đổi <Tip>Darkness Descends</Tip> sang <Tip>Gale Dance</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4 hỗ trợ">
                <Build techniques={['Gale Dance', 'Darkness Descends', 'Shattering Dance', 'Air Break']} charms={['Indomitable Will', 'Shadowstep', 'Frame of Battles', 'Iron Fortress']} />
                <p>Khi đội đã có DPS chính: <Tip>Gale Dance</Tip> tăng SPD cả đội trong 3 ô, <Tip>Air Break</Tip> phá giáp và <Tip>Darkness Descends</Tip> xoá khiên của tank đối thủ. Charm thiên về sống lâu.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Marauder" icon="skills/classes/marauder.png">
            <Alert type="gold" title="Xem trước (Season 4)">
              <p>Chưa có người chơi top ở tier này để đối chiếu, build dưới đây xếp theo mô tả skill.</p>
            </Alert>
            <p>Marauder thưởng cho <strong>SPD</strong>: <Tip>Raining Blades</Tip> mạnh thêm 5% cho mỗi 5% SPD bạn hơn mục tiêu, <Tip>Razor Momentum</Tip> cộng dồn Razor theo từng đòn vật lý. Nhánh quay lại sát thương vật lý nhiều hit.</p>
            <Tabs>
              <Tab label="Đi màn">
                <Build techniques={['Raining Blades', 'Shattering Dance', 'Eclipse Slash', 'Shadowflash Dance']} charms={['Indomitable Will', 'Blade of Judgment', 'Grim Pursuit', 'Razor Momentum']} />
                <p>Mọi technique đều đánh vật lý nhiều hit, mỗi hit vừa có cơ hội kích hoạt <Tip>Grim Pursuit</Tip> vừa cộng Razor.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Sinseal', 'Eclipse Slash', 'Shattering Dance', 'Air Break']} charms={['Razor Momentum', 'Grim Pursuit', 'Blade of Judgment', 'Ruinblight']} />
                <p><Tip>Sinseal</Tip> đánh dấu boss để nhận thêm sát thương, <Tip>Air Break</Tip> phá giáp. <Tip>Ruinblight</Tip> mạnh thêm theo số debuff trên mục tiêu.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Sinseal', 'Raining Blades', 'Shadowflash Dance', 'Air Break']} charms={['Hellblood Frenzy', 'Razor Momentum', 'Grim Pursuit', 'Indomitable Will']} />
                <p><Tip>Hellblood Frenzy</Tip> vào Overdrive 3 lượt ngay trước trận, đúng lúc cần dồn sát thương. Cần SPD cao để <Tip>Raining Blades</Tip> phát huy.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Doomreaver" icon="skills/classes/compass/class-24.webp">
            <Alert type="gold" title="Xem trước (Season 5)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Lửa kết liễu">
                <Build techniques={['Sinseal', 'Hellfire Fist', 'Ignition Strike', 'Starfire Annihilation']} charms={['Indomitable Will', 'Piercing Assault', 'Starfire Edge', 'Ironclad']} />
                <p><Tip>Ignition Strike</Tip> dịch chuyển tới mục tiêu có % HP thấp nhất, <Tip>Starfire Annihilation</Tip> mạnh thêm tới 200% theo lượng máu mục tiêu đã mất.</p>
              </Tab>
              <Tab label="Vật lý vùng">
                <Build techniques={['Void Slash', 'Whirling Blades', 'Raining Blades', 'Shadowflash Dance']} charms={['Razor Momentum', 'Grim Pursuit', 'Blade of Judgment', 'Ironclad']} />
                <p><Tip>Void Slash</Tip> đánh 6 lần mọi địch trong 2 ô, skill vật lý vùng mạnh nhất nhánh.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Ignition Strike', 'Sinseal', 'Starfire Annihilation', 'Darkness Descends']} charms={['Ironclad', 'Temporal Swiftness', 'Piercing Assault', 'Indomitable Will']} />
                <p><Tip>Ironclad</Tip> giảm mạnh sát thương nhận vào tới hết lượt thứ 2, giúp sống qua đợt dồn đầu trận. <Tip>Temporal Swiftness</Tip> tăng SPD và giảm hồi chiêu.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Infernifer" icon="skills/classes/compass/class-28.webp">
            <Alert type="gold" title="Xem trước (Season 6)">
              <p>Build xếp theo mô tả skill, chưa có dữ liệu người chơi top.</p>
            </Alert>
            <Tabs>
              <Tab label="Wind Orb">
                <Build techniques={['Sinseal', 'Tempest Call', 'Skyfall Gale', 'Phantom Blitz']} charms={['Indomitable Will', 'Windless Lord', 'Bladegale Conflux', 'Zephyr Cascade']} />
                <p>Lối triệu hồi Wind Orb: <Tip>Tempest Call</Tip> gọi 4 orb, <Tip>Windless Lord</Tip> nhân thêm orb và tăng sát thương orb, <Tip>Zephyr Cascade</Tip> cho orb nảy thêm mục tiêu.</p>
              </Tab>
              <Tab label="Reaper">
                <Build techniques={['Crimson Harvest', 'Wraith Strike', 'Shadow Devour', 'Sinseal']} charms={['Nethercrown', 'Abyssal Shadowmark', 'Shadow Stealth', 'Shadowward']} />
                <p><Tip>Nethercrown</Tip> vào trạng thái Reaper theo chu kỳ, tăng sát thương Bóng tối; <Tip>Crimson Harvest</Tip> hút 50% máu khi đang Reaper.</p>
              </Tab>
              <Tab label="PvP (Horizon xếp)">
                <Build techniques={['Wraith Strike', 'Cinder Rend', 'Crimson Harvest', 'Sinseal']} charms={['Nethercrown', 'Shadow Stealth', 'Shadowward', 'Indomitable Will']} />
                <p>Khi tàng hình nhờ <Tip>Shadow Stealth</Tip>, <Tip>Cinder Rend</Tip> dịch chuyển tới đối thủ có DEF thấp nhất.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Tổng quan" desc="Điểm mạnh, điểm yếu, lộ trình class" icon="skills/classes/duelist.png">
        <p>Cái khó của Duelist không nằm ở cách chơi mà ở <strong>chỉ số</strong>. Nhánh này ăn crit, ăn tốc độ, và từ tier 4 trở đi chuyển hẳn sang sát thương nguyên tố. Dồn sai chỉ số thì sát thương tụt rất nhanh khi sang mùa mới.</p>
        <ProsCons id="pros-cons" title="Điểm mạnh và điểm yếu">
          <Pro>Sát thương đơn mục tiêu cao nhất game, kết liễu boss và người chơi rất nhanh</Pro>
          <Pro>Nhiều skill nhảy, lướt tới mục tiêu nên ít bị thả diều hơn bạn nghĩ</Pro>
          <Pro>Có sẵn charm cứu mạng (<Tip>Indomitable Will</Tip>) nên đẩy màn khó vẫn trụ được</Pro>
          <Con>Máu và thủ mỏng, đứng sai chỗ trong dungeon là chết</Con>
          <Con>Rất phụ thuộc crit: thiếu Crit Rate thì sát thương dao động mạnh</Con>
          <Con>Phải đổi bộ chỉ số khi chuyển từ vật lý (tier 1–3) sang nguyên tố (tier 4 trở đi)</Con>
        </ProsCons>

        <h3 id="path">Lộ trình class theo mùa</h3>
        <p>Mỗi mùa mở thêm một tier class. Bạn thăng tier ở NPC trong kingdom mới, cần đủ level nhân vật, level của class hiện tại và tổng level mọi class.</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Mở khi</th><th>Crit Rate sẵn có</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Warrior</td><td>Bắt đầu game</td><td>–</td></tr>
              <tr><td>II</td><td>Duelist</td><td>Lv 44, Cinder Ridge</td><td>+10%</td></tr>
              <tr><td>III</td><td>Berserker</td><td>Lv 82, Aqualis (Season 1)</td><td>+15%</td></tr>
              <tr><td>IV</td><td>Conqueror</td><td>Lv 106, Loong Haven (Season 2)</td><td>+20%</td></tr>
              <tr><td>V</td><td>Ravager</td><td>Lv 136, Aethyris (Season 3)</td><td>+20%</td></tr>
              <tr><td>VI</td><td>Marauder</td><td>Lv 172, Harpadia (Season 4)</td><td>+20%</td></tr>
              <tr><td>VII</td><td>Doomreaver</td><td>Lv 198, Ignis (Season 5)</td><td>+20%</td></tr>
              <tr><td>VIII</td><td>Infernifer</td><td>Season 6</td><td>+20%</td></tr>
            </tbody>
          </table>
        </div>
        <p>Lên tier mới <strong>không làm mất skill cũ</strong>: bạn vẫn dùng được technique và charm của mọi class trước trong nhánh. Vì vậy build của tier sau thường vẫn giữ vài skill của tier trước.</p>
      </Part>
      <Part id="stats" title="Chỉ số nên dồn" desc="Cơ chế và dòng phụ nên giữ" icon="tooltips/item_2206.png">
        <p>Muốn biết chỉ số nào đáng tiền, phải hiểu game tính một đòn đánh thế nào. Sát thương là một chuỗi phép nhân:</p>
        <ol>
          <li><strong>ATK × hệ số skill</strong>, rồi nhân tiếp <strong>ATK / (ATK + DEF địch)</strong>. ATK xuất hiện hai lần, nên đánh mục tiêu càng nhiều DEF thì ATK càng đáng giá.</li>
          <li><strong>Lớp nguyên tố</strong> (Elemental Mastery + Affinity của hệ đang đánh). Đây là bước nhân lớn nhất, có thể gần gấp 3 sát thương với quái không kháng.</li>
          <li><strong>DMG Boost</strong> chia cho DMG RES của địch.</li>
          <li><strong>Crit</strong> hoặc <strong>Block</strong>: một đòn bị chặn thì không thể crit.</li>
        </ol>

        <h3 id="crit">Crit Rate và Crit DMG</h3>
        <ul>
          <li>Ai cũng có sẵn <strong>5% crit ẩn</strong>, cộng với Crit Rate % của bạn, trừ đi Crit RES của địch. Nhánh Duelist còn được cộng sẵn 10–20% như bảng trên.</li>
          <li>Một đòn crit nhân sát thương với <strong>max(1.3, 1 + Crit DMG − Crit RES của địch)</strong>, tức tối thiểu ×1.3.</li>
          <li><strong>Mua gì trước:</strong> chừng nào Crit DMG % còn lớn hơn (5% + Crit Rate %) thì Crit Rate lời hơn; khi hai số ngang nhau thì cân bằng, vượt qua thì chuyển sang Crit DMG. Tỉ lệ crit chạm 100% thì Crit Rate không còn giá trị.</li>
        </ul>
        <Alert type="gold" title="Dòng số cố định qua từng mùa">
          <p>Crit Rate, Crit RES, Accuracy và Block dạng số (không có %) được đổi ra % bằng cách chia cho một hệ số ẩn: <strong>% thật = số trên dòng ÷ hệ số</strong>. Hệ số tăng theo level, Season Level cũng tính là level, và mỗi bậc dùng một bảng riêng:</p>
          <SeasonStats />
          <ul>
            <li><strong>Trong một mùa</strong>, dòng số mạnh nhất lúc vừa lên bậc rồi yếu dần. Season Level đẩy hệ số lên rất nhanh: hết 70 Season Level của S1, hệ số gấp khoảng 20 lần ở Lv 100.</li>
            <li><strong>Lên bậc mùa mới</strong> thì hệ số về lại bảng thấp hơn (cuối S1 là 182,167, vừa lên Champion chỉ còn 44,737), nên đầu mùa là lúc dòng số đáng giá nhất.</li>
            <li>Số trên đồ mỗi mùa một khác, nên đừng nhìn số tuyệt đối: quy ra % theo level bạn đang ở rồi so với dòng %. Dòng % không bao giờ bị chia.</li>
          </ul>
        </Alert>

        <h3 id="speed">SPD</h3>
        <ul>
          <li>Trận đấu là một dòng thời gian, mỗi nhân vật hành động theo khoảng cách <strong>100000 / √SPD</strong>. Số lượt bạn có so với đối thủ bằng <strong>√(SPD của bạn / SPD của họ)</strong>: gấp đôi SPD chỉ được khoảng 1.4 lần số lượt.</li>
          <li>Trong trận PvP 10 hiệp, cần hơn đối thủ <strong>21% SPD</strong> để có thêm 1 lượt và 78% để có thêm 2 lượt. Với Duelist, đi trước một lượt thường quyết định thắng thua.</li>
          <li>Hồi chiêu tính theo lượt của chính bạn, nên SPD cao cũng là được dùng skill nhiều lần hơn.</li>
        </ul>

        <h3 id="mastery">Vật lý hay nguyên tố</h3>
        <ul>
          <li><strong>Tier 1–3 (Warrior, Duelist, Berserker):</strong> đa số đòn là vật lý, dồn <strong>Physical Mastery</strong>.</li>
          <li><strong>Từ Conqueror:</strong> skill chủ lực là Lửa (<Tip>Flickering Blade</Tip>, <Tip>Flash Fire</Tip>), Gió (<Tip>Blade Storm</Tip>) và Bóng tối (<Tip>Doom Blade</Tip>, <Tip>Soul Piercer</Tip>), nên chuyển sang <strong>Elemental Mastery</strong> và Affinity của hệ bạn đánh nhiều nhất.</li>
          <li><strong>Affinity mạnh hơn Mastery rất nhiều.</strong> Ở Champion, 1,000 Affinity của đúng hệ cho +14.9% sát thương, còn 1,000 Elemental Mastery chỉ +1.2%. Affinity không có trên trang bị mà đến từ cổ vật, Fantomon và skill, nên hãy gom cổ vật cho Affinity của hệ bạn đánh nhiều nhất. Đòn vật lý dùng trung bình Affinity của cả 5 hệ.</li>
          <li>Mastery bị chia cho một hệ số ẩn của địch nên càng cao càng giảm hiệu quả. Khi Mastery đã nhiều, ATK lại lời hơn. Trang <a href="https://www.purrwikimania.com/combat/next-point" target="_blank" rel="noreferrer">Where your next point goes</a> của Purrwikimania tính đúng điểm giao nhau theo chỉ số của bạn.</li>
        </ul>

        <h3 id="lines">Dòng phụ trang bị nên giữ</h3>
        <ul>
          <li><strong>ATK %</strong> (tối đa +40%), <strong>Crit Rate %</strong> (tối đa +16%), <strong>Crit DMG %</strong>, <strong>DMG Boost %</strong>.</li>
          <li>Dòng <em>Gains X% of SPD as ATK</em>: Duelist có SPD gốc cao nên dòng này đổi ra rất nhiều ATK.</li>
          <li>Mastery đúng loại (Physical ở tier 1–3, Elemental từ tier 4).</li>
        </ul>
      </Part>
      <Part id="sets" title="Set đồ Season 2" desc="Set nào đáng săn, ở đâu" icon="tooltips/item_2216.png">
        <p>Đồ Season 1 mất <strong>Season Level</strong> (hệ số nhân lớn nhất trên món đồ) khi server sang Season 2, nên đồ Hellhold sẽ yếu hơn cả đồ thường của dungeon đầu Season 2. Thay dần theo thứ tự dungeon mở:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (ngày mở)</th><th>Set</th><th>2 món</th><th>4 món</th></tr></thead>
            <tbody>
              <tr><td>Demonseal Gorge (ngày 1)</td><td>Jade</td><td colSpan={2}>Không có set, nhưng đồ lv 130 đã mạnh hơn đồ Season 1</td></tr>
              <tr><td>Warlord's Rest (ngày 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>Kích hoạt khiên cứu mạng lần đầu nhận đòn chí tử</td></tr>
              <tr><td>Cloudcrest Temple (ngày 27)</td><td>Cratering</td><td>ATK +20%, SPD +20%</td><td>45% gây thêm đòn Assault mỗi khi tiếp đất (hợp skill nhảy)</td></tr>
              <tr><td>Bladeshire (ngày 40)</td><td>Masterful</td><td>Crit Rate +8%, SPD +20%</td><td>23% làm mới hồi chiêu và dùng lại skill vừa dùng</td></tr>
              <tr><td>Celestship (ngày 53)</td><td>Chanting Prelude</td><td>Crit Rate +8%, Crit DMG +12%</td><td>Giảm 1 lượt hồi chiêu của skill hồi lâu nhất</td></tr>
            </tbody>
          </table>
        </div>
        <p>Với Duelist, <strong>Indomitable</strong> là set đầu tiên đáng săn. Về sau <strong>Masterful</strong> và <strong>Cratering</strong> mạnh nhất: <Tip>Doom Blade</Tip>, <Tip>Flash Fire</Tip>, <Tip>Darkness Descends</Tip> đều là skill nhảy, kích hoạt Cratering rất đều.</p>
      </Part>
      <Part id="gems" title="Gem" desc="Gem nào gắn vào món nào" icon="tooltips/item_529.png">
        <p>Gem cộng <strong>% của chỉ số gốc</strong> (từ level, bậc và class, chưa tính đồ). Gem mở từ Lv 100; Season 1 dùng được 1 ô mỗi món, <strong>Season 2 được 2 ô</strong>. Ghép T1 → T5 miễn phí và không bao giờ trượt, từ T6 phải ghép ở Gem-Smith và có thể trượt.</p>
        <ul>
          <li><strong>Vũ khí chính:</strong> <Tip>T10 Obsidian</Tip> (ATK + DMG Boost). DMG Boost nhân lên toàn bộ sát thương nên đáng hơn phần ATK hụt so với Ruby.</li>
          <li><strong>Giày:</strong> <Tip>T10 Amethyst</Tip> (SPD + Crit Rate). Ở T10 nó cho 2% Crit Rate không bị giảm theo bậc, đúng thứ Duelist cần.</li>
          <li><strong>Vũ khí phụ:</strong> nhận mọi loại gem, dùng Obsidian hoặc Amethyst tuỳ bạn thiếu sát thương hay crit.</li>
          <li><Tip>T10 Ruby</Tip> cho nhiều ATK gốc nhất (cao hơn Obsidian 5% ATK gốc ở cùng bậc), dùng khi đã đủ DMG Boost.</li>
        </ul>
        <p>Chi tiết bảng ghép và tỉ lệ xem bài <Link to="/guides/sword-x-staff-gems">Gem</Link>.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pet nên dùng" icon="pets/nyxarchon.png">
        <ul>
          <li><strong><Tip>Nyxarchon</Tip></strong>: Fantomon DPS tốt nhất cho Duelist ở Season 1–2. Mỗi lần dùng skill sát thương, nó đánh thêm Bóng tối vùng 2 ô và giảm 10% DEF (cộng dồn 3 lần). Giảm DEF có lợi cho cả đội. 19/21 Conqueror top dùng nó.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: ra mắt ngày 46 Season 2. Đầu trận giảm 1 lượt hồi chiêu mọi technique và cho DMG Boost cả trận. Là pet số một cho PvP và cho Ravager ở Season 3.</li>
          <li><strong><Tip>Chomusuke</Tip></strong>: chỉ cần 30 mảnh, cho thêm một đòn vật lý vùng và có thể giảm DEF. Lựa chọn tạm tốt trước khi có Nyxarchon.</li>
          <li><strong><Tip>Kels</Tip></strong>: xoá 1 buff mỗi lượt khi đánh, đáng cân nhắc cho PvP nếu chưa có Pandarial.</li>
        </ul>
        <p>Fantomon mở tiến hoá ở Lv 108 (sau cốt truyện Loong Haven VI). Đưa một con lên Mythic và trưởng thành trước rồi mới nuôi con thứ hai.</p>
      </Part>
      <Part id="companions" title="Đồng hành" desc="Chỉ số đồng hành nên nhắm" icon="companions/npc_icon_8401.png">
        <p>Đồng hành cho chỉ số bị động khi tăng độ thân thiết, phần lớn chỉ số % mở ở Lv 50 và tăng thêm tới Lv 100. Với Duelist, ưu tiên đồng hành cho <strong>DMG Boost, Crit Rate, ATK % và SPD %</strong>; DMG RES là lựa chọn phụ để bớt mỏng.</p>
        <p>Xem bảng đầy đủ, lọc theo chỉ số ở trang <Link to="/guides/sword-x-staff-companions">Đồng hành</Link>.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Nguồn số liệu: công thức sát thương, crit, SPD, gem, set đồ và lịch mở class từ dữ liệu game trên Purrwikimania; build Meta từ bảng xếp hạng Holy Radiance và Jade Tide; loadout PvP từ cộng đồng Purrwikimania. Cập nhật 12/2026.</small></p>
    </>
  );
}
