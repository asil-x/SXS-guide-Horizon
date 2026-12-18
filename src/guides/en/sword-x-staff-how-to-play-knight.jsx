import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Knight is the <strong>tank</strong> branch of Warrior. It does more than soak hits: it pulls enemies onto itself (Taunt), blocks, shields the whole team, and turns its own DEF into damage through counters.</p>

      <Parts>
      <Part id="builds" title="Builds by tier" desc="Meta and PvP for every tier" icon="skills/classes/templar.png" main>
        <Alert type="blue" title="How to read the builds">
          <p><strong>Meta</strong> builds are what top players actually run (Holy Radiance and Jade Tide leaderboards, Purrwikimania data). <strong>PvP</strong> builds come from community loadouts or are put together by Horizon with one rule set: 1 opener, 2 damage skills, 1 control skill; for charms, 1 life-saver, 2 damage charms and 1 SPD or defensive charm.</p>
          <p>Put pre-battle skills (<Tip>Valor Surge</Tip>, <Tip>Heart of Challenge</Tip>, <Tip>Light Sword Array</Tip>) first.</p>
        </Alert>
        <Tabs big>
          <Tab label="Warrior" icon="skills/classes/warrior.png">
            <p>Warrior is shared by the Knight and Duelist branches. At tier 1 just play for damage to reach Lv 44 fast; the tank role really starts at Knight.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Whirlwind Slash', 'Quadrant Slash']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Block Awareness']} />
                <p>Leap into the pack with <Tip>Leap Attack</Tip> and clear around you with <Tip>Whirlwind Slash</Tip> and <Tip>Quadrant Slash</Tip>. <Tip>Block Awareness</Tip> gets you used to the tank role ahead.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Lion Combo', 'Heavy Impact']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Pure Protection']} />
                <p>Crit buff, leap in, 3 hits, knock airborne. <Tip>Pure Protection</Tip> grants a DEF-based shield each time you drop below 50% HP.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Knight" icon="skills/classes/knight.png">
            <p>Knight gets the first tank kit: <Tip>Valor Surge</Tip> (team damage buff and 1 debuff cleanse, cast before battle), <Tip>Guardian Ring</Tip> (DEF-based shield, zero initial cooldown), <Tip>Heart of Challenge</Tip> (Taunt within 3 grids) and <Tip>Rebound</Tip>.</p>
            <Tabs>
              <Tab label="Counter tank">
                <Build techniques={['Luminous Shield', 'Valor Surge', 'Leap Attack', 'Guardian Ring']} charms={['Block Awareness', 'Counter Blade', 'Rebound', 'Iron Fortress']} />
                <p><Tip>Luminous Shield</Tip> raises Block Rate and Block Efficiency for 3 turns from turn 1, and every block triggers <Tip>Rebound</Tip>. <Tip>Counter Blade</Tip> adds a 50% counter when hit within 2 grids. <Tip>Iron Fortress</Tip> gives the team DEF before battle based on yours.</p>
              </Tab>
              <Tab label="PvP (community)">
                <Build techniques={['Luminous Shield', 'Heavy Impact', 'Stunning Strike', 'Lion Combo']} charms={["Warrior's Essence", 'Strength Rules', 'Block Awareness', 'Rebound']} />
                <p>Shields are weaker in PvP, so this set leans on damage: <Tip>Stunning Strike</Tip> has a 40% Stun chance, <Tip>Heavy Impact</Tip> knocks airborne, and Block is still enough for <Tip>Rebound</Tip> to counter.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Paladin" icon="skills/classes/paladin.png">
            <p>Paladin is the Season 1 tier. It adds <Tip>Block Mastery</Tip> (Block Efficiency), <Tip>Desperate Protection</Tip> (shield on the weakest ally), <Tip>Lunarwater Threads</Tip> (pulls every enemy within 5 grids and inflicts Cold) and <Tip>Star Shattering Slash</Tip> (a strong single-target hit).</p>
            <Tabs>
              <Tab label="Counter tank">
                <Build techniques={['Luminous Shield', 'Valor Surge', 'Heart of Challenge', 'Guardian Ring']} charms={['Block Awareness', 'Block Mastery', 'Rebound', 'Iron Fortress']} />
                <p><strong>Checked:</strong> this is exactly the set (Techniques and Charms) of a tier 3 Paladin in the Jade Tide top 100, with <Tip>Aegiswing</Tip>.</p>
                <p>The two Block charms cover block chance and how much a block cuts, and <Tip>Rebound</Tip> turns every block into damage. <Tip>Heart of Challenge</Tip> taunts before battle, so enemies hit you from turn 1.</p>
              </Tab>
              <Tab label="Dungeon tank (Hellhold)">
                <Build techniques={['Valor Surge', 'Desperate Protection', 'Lunarwater Threads', 'Heart of Challenge']} charms={['Block Mastery', 'Block Awareness', 'Stone Skin', 'Iron Fortress']} />
                <p>The community set for the first part of Hellhold Nightmare. <Tip>Lunarwater Threads</Tip> groups up summoned and charging monsters, and <Tip>Desperate Protection</Tip> replaces <Tip>Luminous Shield</Tip> because the pre-boss monsters dispel. <Tip>Stone Skin</Tip> cuts damage per hit taken, great against many small hits.</p>
                <p>For the boss: swap <Tip>Desperate Protection</Tip> for <Tip>Luminous Shield</Tip> and <Tip>Stone Skin</Tip> for <Tip>Pure Protection</Tip>.</p>
              </Tab>
              <Tab label="Damage">
                <Build techniques={['Valor Surge', 'Leap Attack', 'Heavy Impact', 'Star Shattering Slash']} charms={['Strength Rules', 'Insightful Eye', 'Pursuit of Victory', "Warrior's Essence"]} />
                <p>A damage Paladin for when the team already has a tank, or for solo clearing. All four charms are damage, so you need gear that is tanky enough.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Luminous Shield', 'Lion Combo', 'Heavy Impact', 'Star Shattering Slash']} charms={['Block Awareness', 'Rebound', 'Strength Rules', 'Insightful Eye']} />
                <p>The community's Arena loadout: keep Block so <Tip>Rebound</Tip> counters, everything else on damage. If your Block Rate is near 100%, swap <Tip>Insightful Eye</Tip> for <Tip>Block Mastery</Tip>. Do not over-pull tier 3 skills; Guardian in Season 2 has much better ones.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Guardian" icon="skills/classes/guardian.png">
            <p>Guardian (Season 2) is the Knight tier with Water and Light damage. Three skills define the meta: <Tip>Swirling Blade</Tip> (Water hit that turns 20% of the damage into a shield), <Tip>Light Sword Array</Tip> (4 counter swords, cast before battle) and <Tip>Hamper Strike</Tip> (area Taunt from 4 grids away). New charms worth noting: <Tip>Holy Aegis</Tip> (more DEF and thicker shields), <Tip>Iron Will</Tip> (less damage from taunted enemies) and <Tip>Oath of Vigil</Tip> (takes 50% of the damage aimed at your weakest ally).</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Valor Surge', 'Swirling Blade', 'Light Sword Array', 'Star Shattering Slash']} charms={['Block Awareness', 'Holy Aegis', 'Rebound', 'Soul Protection']} />
                <p>The most common set among top Jade Tide Guardians; <Tip>Valor Surge</Tip> is in 10 of 14. Shields come from <Tip>Swirling Blade</Tip> and <Tip>Soul Protection</Tip> (50% HP into a shield before battle), counters from <Tip>Light Sword Array</Tip> and <Tip>Rebound</Tip>.</p>
                <p>The rank 13 player's variant swaps <Tip>Holy Aegis</Tip> and <Tip>Rebound</Tip> for <Tip>Block Mastery</Tip> and <Tip>Reflective Armor</Tip> (reflects damage while shielded). <strong>Pet: <Tip>Aegiswing</Tip></strong> (10 of 14 use it).</p>
              </Tab>
              <Tab label="Team tank / PvP 4v4">
                <Build techniques={['Valor Surge', 'Heart of Challenge', 'Lunarwater Threads', 'Hamper Strike']} charms={['Iron Will', 'Oath of Vigil', 'Block Awareness', 'Soul Protection']} />
                <p>The community's standard 4v4 tank set, close to the rank 28 Guardian's (who takes <Tip>Holy Aegis</Tip> instead of <Tip>Block Awareness</Tip>). <Tip>Heart of Challenge</Tip> taunts before battle, <Tip>Hamper Strike</Tip> re-taunts a group from range, <Tip>Iron Will</Tip> cuts damage from taunted enemies and <Tip>Oath of Vigil</Tip> covers your DPS and healer.</p>
                <p>If you need to outspeed the enemy tank, add <Tip>Feline Dance</Tip>. If the enemy has no dispel, <Tip>Luminous Shield</Tip> can replace <Tip>Valor Surge</Tip>.</p>
              </Tab>
              <Tab label="Water AoE">
                <Build techniques={['Lunarwater Threads', 'Seismic Tide', 'Raging Maelstrom', 'Swirling Blade']} charms={['Frigid Glint', 'Frigid Aura', 'Pursuit of Victory', 'Defensive Assault']} />
                <p>For crowded stages and Chaos Invasion. <Tip>Lunarwater Threads</Tip> pulls every enemy within 5 grids, then <Tip>Seismic Tide</Tip> and <Tip>Raging Maelstrom</Tip> hit the pack. <Tip>Frigid Glint</Tip> inflicts Cold on every Water hit, so <Tip>Pursuit of Victory</Tip> (more damage to debuffed enemies) is always on. <Tip>Defensive Assault</Tip> adds ATK while the <Tip>Swirling Blade</Tip> shield is up.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Templar" icon="skills/classes/templar.png">
            <p>Templar (Season 3) adds an active Taunt (<Tip>Last Stand</Tip> dashes in and taunts), team damage reduction (<Tip>Sanctified Soul</Tip>, cannot be dispelled) and Light attacks (<Tip>Dawnburst</Tip>, <Tip>First Light</Tip>). Top Templars do not play pure tank; they tank and deal damage.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Valor Surge', 'Iron Slashes', 'Last Stand', 'Light Sword Array']} charms={['Block Awareness', 'Iron Will', 'Rebound', 'Soul Protection']} />
                <p>The rank 2 Templar's set on Holy Radiance; <Tip>Valor Surge</Tip> is in 7 of 9 top Templars. <Tip>Last Stand</Tip> dashes in and taunts, so <Tip>Iron Will</Tip> always works, and <Tip>Iron Slashes</Tip> hits twice.</p>
                <p>The rank 10 player's variant: <Tip>Iron Slashes</Tip>, <Tip>Lunarwater Threads</Tip>, <Tip>Star Shattering Slash</Tip>, <Tip>Valor Surge</Tip> with <Tip>Defensive Assault</Tip> and <Tip>Block Mastery</Tip>. <strong>Pet: <Tip>Pandarial</Tip></strong>.</p>
              </Tab>
              <Tab label="Team tank (with healer)">
                <Build techniques={['Guardian Ring', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']} charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']} />
                <p><Tip>Healing Shift</Tip> turns every heal you receive into a shield for 2 turns, very strong with a healer. Keep <Tip>Heart of Challenge</Tip>: <Tip>Iron Will</Tip> only works against taunted enemies.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Last Stand', 'Light Sword Array', 'Swirling Blade', 'Star Shattering Slash']} charms={['Iron Will', 'Sacred Rhythm', 'Rebound', 'Block Awareness']} />
                <p>The community's F2P Arena build. <Tip>Sacred Rhythm</Tip> raises damage from turn 3, which suits long Arena fights. With low skill levels, swap <Tip>Sacred Rhythm</Tip> for <Tip>Soul Protection</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4">
                <Build techniques={['Valor Surge', 'Sanctified Soul', 'Lunarwater Threads', 'Heart of Challenge']} charms={['Iron Will', 'Block Mastery', 'Block Awareness', 'Oath of Vigil']} />
                <p>Main 4v4 tank: taunt before battle, buff the team, then <Tip>Sanctified Soul</Tip> cuts damage for you and every ally within 4 grids for 2 turns.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Justicar" icon="skills/classes/justicar.png">
            <Alert type="gold" title="Preview (Season 4)">
              <p>No top players at this tier yet; builds follow the skill descriptions and community loadouts.</p>
            </Alert>
            <p>Justicar has <Tip>Aether Rush</Tip> (150% Stun chance), <Tip>Phantom Current</Tip> (Water within 4 grids that pulls and inflicts Cold) and <Tip>Ice Shackles</Tip> (the team takes less damage from enemies with Cold).</p>
            <Tabs>
              <Tab label="Team tank">
                <Build techniques={['Twin Radiance Shield', 'Desperate Protection', 'Heart of Challenge', 'Last Stand']} charms={['Healing Shift', 'Soul Protection', 'Iron Will', 'Holy Aegis']} />
                <p>Two shields for the weakest ally, two Taunts to hold enemies.</p>
              </Tab>
              <Tab label="Ice">
                <Build techniques={['Phantom Current', 'Tidal Whirl', 'Swirling Blade', 'Guardian Ring']} charms={['Ice Shackles', 'Frigid Glint', 'Ripple Impact', 'Holy Aegis']} />
                <p>Keep Cold on everything so <Tip>Ice Shackles</Tip> cuts the damage your team takes.</p>
              </Tab>
              <Tab label="PvP (community)">
                <Build techniques={['Last Stand', 'Iron Slashes', 'Aether Rush', 'Phantom Assault']} charms={['Power of Retribution', 'Iron Will', 'Fortified Shell', 'Soul Protection']} />
                <p>Taunt, Stun, then <Tip>Phantom Assault</Tip> hits and steps back 3 grids. <Tip>Power of Retribution</Tip> inflicts Cripple on physical hits.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Vindicator" icon="skills/classes/compass/class-23.webp">
            <Alert type="gold" title="Preview (Season 5)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Offensive DEF">
                <Build techniques={['Aether Rush', 'Warforged Edge', 'Flurry Strike', 'Frost Protection']} charms={['Soul Protection', 'Holy Aegis', 'Power of Retribution', 'Fortified Shell']} />
                <p><Tip>Warforged Edge</Tip> gains 10% damage per cast (up to +100%), so it hurts more the longer the fight.</p>
              </Tab>
              <Tab label="Light Charge">
                <Build techniques={['Charged Slash', 'Radiant Roar', 'Radiant Spiritblade', 'Prism Aegis']} charms={['Energy Flux', 'Skyglow', 'Sacred Blessing', 'Holy Aegis']} />
                <p><Tip>Energy Flux</Tip> starts you with 14 Charge, and <Tip>Radiant Roar</Tip> spends 10 Charge to cast again.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Counter Stance', 'Aether Rush', 'Warforged Edge', 'Last Stand']} charms={['Bulwark Will', 'Fortified Shell', 'Power of Retribution', 'Iron Will']} />
                <p>Win through counters and control: <Tip>Counter Stance</Tip> counters based on DEF (cannot be dispelled) and <Tip>Bulwark Will</Tip> stacks DEF each time you are hit.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Caelifer" icon="skills/classes/compass/class-27.webp">
            <Alert type="gold" title="Preview (Season 6)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Light Charge">
                <Build techniques={['Lucent Edge', 'Charged Slash', 'Radiant Roar', 'Lumen Nova']} charms={['Skyglow', 'Fortified Shell', 'Energy Flux', 'Luminous Restoration']} />
                <p>Build Charge with <Tip>Lucent Edge</Tip> and <Tip>Charged Slash</Tip>, then dump it all into <Tip>Lumen Nova</Tip> (+7% damage per Charge).</p>
              </Tab>
              <Tab label="Ice">
                <Build techniques={['Vapor Bloom', 'Frostcast', 'Phantom Current', 'Frost Protection']} charms={['Skyrider Rimefield', 'Frost Domain', 'Ice Shackles', 'Stoneward Prayer']} />
                <p><Tip>Stoneward Prayer</Tip> shields every ally within 5 grids before battle, based on your DEF.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Starfall Sever', 'Aether Rush', 'Counter Stance', 'Fatal Verdict']} charms={['Adamant Reprisal', 'Last Bastion', "Skyknight's Might", 'Bulwark Will']} />
                <p><Tip>Fatal Verdict</Tip> deals 50% more below 30% HP; <Tip>Adamant Reprisal</Tip> counters every Technique hit.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Overview" desc="Strengths, weaknesses, class path" icon="skills/classes/knight.png">
        <p>In a party of four, the Knight decides whether the team survives the opening burst. Solo, a Knight still clears on its own thanks to shields and counters, just slower than the DPS branches.</p>
        <ProsCons id="pros-cons" title="Strengths and weaknesses">
          <Pro>The toughest branch in the game: Block, DEF-based shields, damage reduction for the team</Pro>
          <Pro>Taunt keeps enemies on you, so your DPS and healer stay safe</Pro>
          <Pro>Counters (<Tip>Rebound</Tip>, <Tip>Light Sword Array</Tip>) scale with DEF: the tankier you are, the harder they hit</Pro>
          <Con>Clears and kills bosses slower than the DPS branches</Con>
          <Con>Shields are weaker in PvP, so you need a build with real damage there</Con>
          <Con>The attacker's Accuracy comes straight off your block chance; against high Accuracy, Block stops working</Con>
        </ProsCons>

        <h3 id="path">Class path by season</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Opens</th><th>Built-in Block Rate</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Warrior</td><td>Game start</td><td>–</td></tr>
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
        <p>Promoting keeps every skill of the earlier classes in the branch, so core skills like <Tip>Valor Surge</Tip>, <Tip>Heart of Challenge</Tip> and <Tip>Rebound</Tip> stay with you all game.</p>
      </Part>
      <Part id="stats" title="Stats to stack" desc="Mechanics and gear lines to keep" icon="tooltips/item_2206.png">
        <h3 id="block">How Block works</h3>
        <ul>
          <li><strong>Block chance</strong> = your Block Rate minus the attacker's Accuracy. The Knight branch gets 10–20% Block Rate built in by tier.</li>
          <li>A blocked hit is divided by <strong>max(1.5, 1 + Block Efficiency)</strong>: at worst you take 2/3, and more Block Efficiency cuts deeper.</li>
          <li><strong>A blocked hit cannot crit.</strong> The more you block, the less you get crit, so Block both reduces damage and covers part of Crit RES's job.</li>
          <li><Tip>Rebound</Tip> deals physical damage based on DEF every time you block a Technique. Counter damage never crits and is never blocked.</li>
        </ul>

        <h3 id="def">DEF, HP and shields</h3>
        <ul>
          <li>Damage you take is multiplied by <strong>enemy ATK / (enemy ATK + your DEF)</strong>. Each extra point of DEF is worth a little less, so do not stack DEF to the point of giving up all your HP.</li>
          <li>Knight shields (<Tip>Guardian Ring</Tip>, <Tip>Desperate Protection</Tip>, <Tip>Twin Radiance Shield</Tip>) and counter damage both scale with <strong>DEF</strong>. For a Knight, DEF is both defence and offence.</li>
          <li><strong>Crit RES</strong> is subtracted twice on the attacker's side: it lowers their crit chance and their crit multiplier. A very efficient stat against burst.</li>
          <li><strong>DMG RES %</strong> divides damage taken directly and is always worth having.</li>
        </ul>
        <Alert type="gold" title="Flat lines, season by season">
          <p>Block Rate, Crit RES and Accuracy without % are turned into a percent by dividing by a hidden base: <strong>real % = number on the line ÷ base</strong>. The base grows with level, Season Levels count as levels, and every rank has its own table:</p>
          <SeasonStats />
          <ul>
            <li><strong>Within a season</strong>, a flat line is strongest right after you promote and weakens from there. Season Levels push the base up fast: after S1's 70 Season Levels it is about 20 times the Lv 100 value.</li>
            <li><strong>A new rank</strong> moves you to a lower table (182,167 at the end of S1, only 44,737 on reaching Champion), so the start of a season is when flat lines are worth most.</li>
            <li>Gear numbers differ from season to season, so do not judge by the raw number: convert it to % at your current level and compare with the % line. % lines are never divided.</li>
          </ul>
        </Alert>

        <h3 id="lines">Gear lines to keep</h3>
        <ul>
          <li><strong>Pure tank:</strong> DEF %, HP %, Block Rate %, Crit RES %, DMG RES %. The <em>Gains X% of Effect RES as DEF</em> line is also worth keeping.</li>
          <li><strong>Damage Knight</strong> (Templar meta, PvP): add ATK %, DMG Boost % and <em>Gains X% of DEF as ATK</em> to turn DEF into damage.</li>
        </ul>
      </Part>
      <Part id="sets" title="Season 2 gear sets" desc="Which sets to farm, and where" icon="tooltips/item_2216.png">
        <p>Season 1 gear loses its Season Level when the server moves to Season 2 and ends up weaker than the basic gear from the first Season 2 dungeon, so replace it as the dungeons open:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (opens)</th><th>Set</th><th>2 pieces</th><th>4 pieces</th></tr></thead>
            <tbody>
              <tr><td>Demonseal Gorge (day 1)</td><td>Jade</td><td colSpan={2}>No set bonus, but level-130 gear already beats Season 1 gear</td></tr>
              <tr><td>Warlord's Rest (day 14)</td><td>Assimilation</td><td>DMG RES +4%, DEF +20%</td><td>25% chance of Auto Protection when taking Technique damage</td></tr>
              <tr><td>Cloudcrest Temple (day 27)</td><td>Ephemeral</td><td>DEF +20%, HP +20%</td><td>12% chance to teleport when hit</td></tr>
              <tr><td>Celestship (day 53)</td><td>Cold</td><td>Block Rate +8%, HP +20%</td><td>16% chance to freeze the attacker</td></tr>
            </tbody>
          </table>
        </div>
        <p>Tanks should take <strong>Assimilation</strong> first, then move to <strong>Cold</strong> (Block Rate + HP, freezes attackers) once Celestship opens. Ephemeral has good stats but the teleport pulls a tank out of position, so it only suits solo play. A damage Knight can use Indomitable or Cratering like a Duelist.</p>
      </Part>
      <Part id="gems" title="Gems" desc="Which gem goes on which piece" icon="tooltips/item_529.png">
        <p>Gems add a percent of your base stat (level, rank, class). Season 1 allows 1 socket per piece, Season 2 allows 2.</p>
        <ul>
          <li><strong>Armor, off-hand:</strong> <Tip>T10 Moonstone</Tip> (DEF + DMG RES). DMG RES divides damage taken directly, so it is well worth it.</li>
          <li><strong>Helmet:</strong> <Tip>T10 Beryl</Tip> (HP) or <Tip>T10 Sapphire</Tip> (DEF). Shields and counters scale with DEF, while HP helps survive crits.</li>
          <li><strong>Main weapon</strong> only takes Ruby, Obsidian and Amethyst: a damage Templar uses <Tip>T10 Obsidian</Tip>, a pure tank uses <Tip>T10 Amethyst</Tip> for SPD (act early to taunt and buff the team).</li>
        </ul>
        <p>Combining details are in the <Link to="/guides/sword-x-staff-gems">Gems</Link> guide.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pets worth using" icon="pets/aegiswing.png">
        <ul>
          <li><strong><Tip>Aegiswing</Tip></strong>: the top tank pet in Seasons 1–2 (10 of 14 top Guardians). Guardian Angel for 3 turns at battle start, then it restores 50% of lost HP and grants Power Unsealed for the whole fight.</li>
          <li><strong><Tip>Luminarch Steed</Tip></strong>: less damage taken for the first 3 turns and more Block Rate for the whole fight (cannot be dispelled). A natural fit for Block builds.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: from day 46 of Season 2. Popular with top Templars for the opening cooldown cut and DMG Boost.</li>
          <li><strong><Tip>Armopi</Tip></strong> and <strong><Tip>Boaro</Tip></strong>: cheap shield pets to use until you have Aegiswing.</li>
        </ul>
      </Part>
      <Part id="companions" title="Companions" desc="Companion stats to aim for" icon="companions/npc_icon_8411.png">
        <p>Knight favours companions with <strong>DEF %, HP %, DMG RES, Block Rate and Crit RES</strong>. Most Knight-line companions give exactly these at Lv 50 and Lv 100.</p>
        <p>See the table and filter by stat on the <Link to="/guides/sword-x-staff-companions">Companions</Link> page.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Data: Block, crit, damage, gem, gear-set and class-tier figures from the game data on Purrwikimania; Meta builds from the Holy Radiance and Jade Tide leaderboards; PvP loadouts from the Purrwikimania community. Updated December 2026.</small></p>
    </>
  );
}
