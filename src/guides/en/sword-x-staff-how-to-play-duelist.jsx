import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Duelist is the <strong>melee damage</strong> branch of Warrior: dive in, burst the target down and finish it. The price is thin HP and defences, so Duelist is played on speed: act first and end the fight before the enemy can answer.</p>

      <Parts>
      <Part id="builds" title="Builds by tier" desc="Meta and PvP for every tier" icon="skills/classes/ravager.png" main>
        <Alert type="blue" title="How to read the builds">
          <p><strong>Meta</strong> builds are what top players actually run (Holy Radiance and Jade Tide leaderboards, Purrwikimania data). <strong>PvP</strong> builds come from community loadouts or are put together by Horizon with one rule set: 1 opener, 2 single-target damage skills, 1 control or dispel skill; for charms, 1 life-saver, 2 damage charms and 1 SPD or defensive charm.</p>
          <p>Technique order is the order the game prefers to cast. Put zero-initial-CD skills and pre-battle buffs first.</p>
        </Alert>
        <Tabs big>
          <Tab label="Warrior" icon="skills/classes/warrior.png">
            <p>At tier 1 you only have a few skills, so you need one clearing set and one PvP set. The goal is to reach Lv 44 quickly and promote to Duelist.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Whirlwind Slash', 'Quadrant Slash']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Block Awareness']} />
                <p><Tip>Boiling Bloodlust</Tip> has zero initial cooldown and raises Crit Rate and Crit DMG for 4 turns. <Tip>Leap Attack</Tip> drops you into the pack, then <Tip>Whirlwind Slash</Tip> (4 hits) and <Tip>Quadrant Slash</Tip> clear around you.</p>
                <p><Tip>Blade of Lament</Tip> heals on every hit, enough to clear stage after stage without healing.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Leap Attack', 'Lion Combo', 'Heavy Impact']} charms={['Insightful Eye', "Warrior's Essence", 'Blade of Lament', 'Pure Protection']} />
                <p>Open with the crit buff, leap in, <Tip>Lion Combo</Tip> for 3 hits and <Tip>Heavy Impact</Tip> to knock airborne. <Tip>Pure Protection</Tip> shields you each time you drop below 50% HP.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Duelist" icon="skills/classes/duelist.png">
            <p>Duelist adds <Tip>Sunset Sword</Tip> (5 hits in a 3×2 area in front), <Tip>Darkness Descends</Tip> (leap in and dispel 1 buff) and two charms the whole branch relies on: <Tip>Crit Mastery</Tip> and <Tip>Indomitable Will</Tip>.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Boiling Bloodlust', 'Gravity Pull', 'Whirlwind Slash', 'Sunset Sword']} charms={['Insightful Eye', 'Crit Mastery', 'Blade Tempest', 'Blade of Lament']} />
                <p><Tip>Gravity Pull</Tip> drags the whole pack together (7-grid range), then <Tip>Whirlwind Slash</Tip> and <Tip>Sunset Sword</Tip> hit all of it. <Tip>Blade Tempest</Tip> has a 40% chance of an extra Wind hit per hit, so the more hits the better.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Boiling Bloodlust', 'Darkness Descends', 'Lion Combo', 'Sunset Sword']} charms={['Insightful Eye', 'Crit Mastery', 'Indomitable Will', 'Blade of Lament']} />
                <p>A single-target set. <Tip>Darkness Descends</Tip> lands on the boss and strips 1 buff (often a shield), then <Tip>Lion Combo</Tip> and <Tip>Sunset Sword</Tip> pour in 8 hits. <Tip>Indomitable Will</Tip> lets you survive the first lethal hit.</p>
              </Tab>
              <Tab label="PvP">
                <Build techniques={['Boiling Bloodlust', 'Darkness Descends', 'Lion Combo', 'Sunset Sword']} charms={['Indomitable Will', 'Insightful Eye', 'Crit Mastery', 'Blade of Lament']} />
                <p>Same frame as the boss set with <Tip>Indomitable Will</Tip> first. Opponents often open with a shield or a buff, and <Tip>Darkness Descends</Tip> strips one right away.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Berserker" icon="skills/classes/berserker.png">
            <p>Berserker is the Season 1 tier. The whole style revolves around <Tip>Blade of Judgment</Tip>: every hit adds 1 Mark, and at 10 Marks a bonus physical hit goes off. So every Berserker build favours multi-hit skills: <Tip>Eclipse Slash</Tip> (6 hits), <Tip>Sunset Sword</Tip> (5), <Tip>Whirlwind Slash</Tip> (4).</p>
            <p>Stats: Physical Mastery, Crit Rate, Crit DMG, ATK. The class gives 15% Crit Rate plus the hidden 5%, so you want roughly 50–60% more Crit Rate from gear and gems to crit consistently.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Lion Combo', 'Sunset Sword', 'Whirlwind Slash', 'Eclipse Slash']} charms={['Blade of Judgment', 'Crit Mastery', 'Insightful Eye', 'Blazing Clash']} />
                <p>The set of the highest tier 3 Berserker in the Jade Tide top 100, matching the community loadouts. Three multi-hit skills push Marks to 10 in one turn, and <Tip>Lion Combo</Tip> fills the gaps between cooldowns. <Tip>Blazing Clash</Tip> adds damage every 4 Techniques, stacking 3 times.</p>
                <p><strong>Pet: <Tip>Nyxarchon</Tip></strong>.</p>
              </Tab>
              <Tab label="Dungeon">
                <Build techniques={['Flame Aura', 'Doom Blade', 'Eclipse Slash', 'Sunset Sword']} charms={['Blade of Judgment', 'Indomitable Will', 'Insightful Eye', 'Blade of Lament']} />
                <p>For hard dungeons where dying costs the run. <Tip>Flame Aura</Tip> buffs you and 3 allies, <Tip>Doom Blade</Tip> leaps in, knocks airborne and has a 50% Armor Break chance. Two survival charms (<Tip>Indomitable Will</Tip>, <Tip>Blade of Lament</Tip>) keep you standing to the end of the room.</p>
              </Tab>
              <Tab label="Fast clearing">
                <Build techniques={["Hunter's Judgment", 'Sunset Sword', 'Fire Slash', 'Whirlwind Slash']} charms={['Insightful Eye', 'Blade of Judgment', 'Indomitable Will', 'Blade Siphon']} />
                <p><Tip>Hunter's Judgment</Tip> pulls a whole pack within 4 grids to the front of you, and the other three skills are all AoE. <Tip>Blade Siphon</Tip> heals on every crit, good once your Crit Rate is high.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Doom Blade', 'Lion Combo', 'Sunset Sword', 'Eclipse Slash']} charms={['Blade of Judgment', 'Insightful Eye', 'Crit Mastery', 'Indomitable Will']} />
                <p>The community's highest-voted Berserker PvP loadout. <Tip>Doom Blade</Tip> leaps in from 5 grids and can break armor, then 14 hits land over two turns. The key requirement: <strong>your SPD must beat the opponent's</strong> so you strike first.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Conqueror" icon="skills/classes/conqueror.png">
            <p>Conqueror (Season 2) is the branch's turning point: the core skills become Fire, Wind and Dark, so you must <strong>move from Physical Mastery to Elemental Mastery</strong>. Two new charms become the core of every build from here: <Tip>Piercing Assault</Tip> (ignores part of DEF, more for each buff you have) and <Tip>Tactical Adaptation</Tip> (more damage with 3 or fewer enemies around you, less damage taken when surrounded).</p>
            <p><Tip>Blade of Judgment</Tip> still works but is no longer the best damage charm.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Flickering Blade', 'Blade Storm', 'Flash Fire', 'Darkness Descends']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Insightful Eye']} />
                <p>4 players in the Jade Tide top 100 run exactly this, and almost every top Conqueror has <Tip>Flickering Blade</Tip>, <Tip>Blade Storm</Tip>, <Tip>Piercing Assault</Tip>, <Tip>Tactical Adaptation</Tip> and <Tip>Indomitable Will</Tip>.</p>
                <p><Tip>Flickering Blade</Tip> has a 60% chance to recast (up to 2 more times a turn) if the target survives. <Tip>Flash Fire</Tip> has zero initial cooldown and leaps onto a target 2 grids away. Once your Crit Rate is high enough, swap <Tip>Insightful Eye</Tip> for <Tip>Crit Mastery</Tip>.</p>
                <p><strong>Pet: <Tip>Nyxarchon</Tip></strong> (19 of 21 top Conquerors use it).</p>
              </Tab>
              <Tab label="Dark">
                <Build techniques={['Flash Fire', 'Doom Blade', 'Soul Piercer', 'Flickering Blade']} charms={['Piercing Assault', 'Tactical Adaptation', 'Crit Mastery', 'Soul Splash']} />
                <p>A variant with <Tip>Doom Blade</Tip> (armor break) and <Tip>Soul Piercer</Tip> (10% Lifesteal). Top players on this set take <Tip>Crit Mastery</Tip> and <Tip>Soul Splash</Tip> instead of a life-saver: more damage, no second life. If you die a lot, put <Tip>Indomitable Will</Tip> back in place of <Tip>Soul Splash</Tip>.</p>
              </Tab>
              <Tab label="Physical (Blade of Judgment)">
                <Build techniques={['Blade Storm', 'Flickering Blade', 'Eclipse Slash', 'Sunset Sword']} charms={['Blade of Judgment', 'Piercing Assault', 'Blade Siphon', 'Indomitable Will']} />
                <p>For players who want to keep the multi-hit Berserker style. Top players on it have swapped <Tip>Whirlwind Slash</Tip> for <Tip>Flickering Blade</Tip>.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Flame Aura', 'Doom Blade', 'Flickering Blade', 'Darkness Descends']} charms={['Crit Mastery', 'Blazing Clash', 'Tactical Adaptation', 'Piercing Assault']} />
                <p>Against a lone boss <Tip>Tactical Adaptation</Tip> is almost always on. <Tip>Flame Aura</Tip> gives you one more buff, which means <Tip>Piercing Assault</Tip> ignores another 10% DEF.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Gale Dance', 'Flash Fire', 'Flickering Blade', 'Blade Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Crit Mastery', 'Indomitable Will']} />
                <p>The set of the rank 15 Conqueror on Jade Tide. <Tip>Gale Dance</Tip> is cast before battle and raises SPD and Movement so you act first. If your SPD already beats the opponent, swap it for <Tip>Darkness Descends</Tip> to strip a buff.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Ravager" icon="skills/classes/ravager.png">
            <p>Ravager (Season 3) adds <Tip>Solaris Storm</Tip> (Fire around you, zero initial cooldown), <Tip>Air Break</Tip> (80% armor break) and <Tip>Shadow End</Tip> (chain executes on crowded stages). Even so, <strong>top Ravagers do not play the multi-hit crit style</strong>; they keep the Conqueror core.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Blade Storm', 'Doom Blade', 'Dreadful Shadow', 'Soul Piercer']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Soul Breaker']} />
                <p>All 8 top Ravagers on Holy Radiance run <Tip>Blade Storm</Tip>. The other three are AoE Dark skills, and <Tip>Dreadful Shadow</Tip> can also inflict Fear. <Tip>Soul Breaker</Tip> grows as the target loses HP.</p>
                <p><strong>Pet: <Tip>Pandarial</Tip></strong> (5 of 8 use it; released on day 46 of Season 2).</p>
              </Tab>
              <Tab label="Fire">
                <Build techniques={['Blade Storm', 'Flash Fire', 'Flickering Blade', 'Solaris Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Indomitable Will', 'Soul Breaker']} />
                <p>A Fire variant from top players, best with plenty of Fire Affinity. <Tip>Solaris Storm</Tip> clears around you on turn 1.</p>
              </Tab>
              <Tab label="PvP Arena">
                <Build techniques={['Darkness Descends', 'Flash Fire', 'Flickering Blade', 'Blade Storm']} charms={['Piercing Assault', 'Tactical Adaptation', 'Dominant Gaze', 'Indomitable Will']} />
                <p><Tip>Dominant Gaze</Tip> adds damage against targets above 70% HP, which is huge at the start of a PvP fight. Needs <Tip>Pandarial</Tip> and more SPD than the opponent; if you are slower, swap <Tip>Darkness Descends</Tip> for <Tip>Gale Dance</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4 support">
                <Build techniques={['Gale Dance', 'Darkness Descends', 'Shattering Dance', 'Air Break']} charms={['Indomitable Will', 'Shadowstep', 'Frame of Battles', 'Iron Fortress']} />
                <p>When the team already has a main DPS: <Tip>Gale Dance</Tip> raises SPD for allies within 3 grids, <Tip>Air Break</Tip> breaks armor and <Tip>Darkness Descends</Tip> strips the enemy tank's shield. The charms are all about lasting longer.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Marauder" icon="skills/classes/marauder.png">
            <Alert type="gold" title="Preview (Season 4)">
              <p>No top players at this tier yet; these builds follow the skill descriptions.</p>
            </Alert>
            <p>Marauder rewards <strong>SPD</strong>: <Tip>Raining Blades</Tip> deals 5% more for every 5% SPD you have over the target, and <Tip>Razor Momentum</Tip> stacks Razor on every physical hit. The branch goes back to multi-hit physical damage.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Raining Blades', 'Shattering Dance', 'Eclipse Slash', 'Shadowflash Dance']} charms={['Indomitable Will', 'Blade of Judgment', 'Grim Pursuit', 'Razor Momentum']} />
                <p>Every Technique is multi-hit physical; each hit can proc <Tip>Grim Pursuit</Tip> and adds Razor.</p>
              </Tab>
              <Tab label="Boss">
                <Build techniques={['Sinseal', 'Eclipse Slash', 'Shattering Dance', 'Air Break']} charms={['Razor Momentum', 'Grim Pursuit', 'Blade of Judgment', 'Ruinblight']} />
                <p><Tip>Sinseal</Tip> marks the boss to take more damage and <Tip>Air Break</Tip> breaks its armor. <Tip>Ruinblight</Tip> grows with the number of debuffs on the target.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Sinseal', 'Raining Blades', 'Shadowflash Dance', 'Air Break']} charms={['Hellblood Frenzy', 'Razor Momentum', 'Grim Pursuit', 'Indomitable Will']} />
                <p><Tip>Hellblood Frenzy</Tip> enters Overdrive for 3 turns before battle, exactly when burst matters. Needs high SPD for <Tip>Raining Blades</Tip> to shine.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Doomreaver" icon="skills/classes/compass/class-24.webp">
            <Alert type="gold" title="Preview (Season 5)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Fire execute">
                <Build techniques={['Sinseal', 'Hellfire Fist', 'Ignition Strike', 'Starfire Annihilation']} charms={['Indomitable Will', 'Piercing Assault', 'Starfire Edge', 'Ironclad']} />
                <p><Tip>Ignition Strike</Tip> teleports to the lowest-HP% target, and <Tip>Starfire Annihilation</Tip> gains up to 200% more damage as the target loses HP.</p>
              </Tab>
              <Tab label="Physical AoE">
                <Build techniques={['Void Slash', 'Whirling Blades', 'Raining Blades', 'Shadowflash Dance']} charms={['Razor Momentum', 'Grim Pursuit', 'Blade of Judgment', 'Ironclad']} />
                <p><Tip>Void Slash</Tip> hits every enemy within 2 grids 6 times, the strongest physical AoE in the branch.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Ignition Strike', 'Sinseal', 'Starfire Annihilation', 'Darkness Descends']} charms={['Ironclad', 'Temporal Swiftness', 'Piercing Assault', 'Indomitable Will']} />
                <p><Tip>Ironclad</Tip> heavily cuts damage taken until the end of your 2nd turn, so you survive the opening burst. <Tip>Temporal Swiftness</Tip> adds SPD and cuts cooldowns.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Infernifer" icon="skills/classes/compass/class-28.webp">
            <Alert type="gold" title="Preview (Season 6)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Wind Orb">
                <Build techniques={['Sinseal', 'Tempest Call', 'Skyfall Gale', 'Phantom Blitz']} charms={['Indomitable Will', 'Windless Lord', 'Bladegale Conflux', 'Zephyr Cascade']} />
                <p>The Wind Orb style: <Tip>Tempest Call</Tip> summons 4 orbs, <Tip>Windless Lord</Tip> multiplies orbs and their damage, <Tip>Zephyr Cascade</Tip> makes orbs bounce to more targets.</p>
              </Tab>
              <Tab label="Reaper">
                <Build techniques={['Crimson Harvest', 'Wraith Strike', 'Shadow Devour', 'Sinseal']} charms={['Nethercrown', 'Abyssal Shadowmark', 'Shadow Stealth', 'Shadowward']} />
                <p><Tip>Nethercrown</Tip> enters Reaper on a cycle, boosting Dark damage; <Tip>Crimson Harvest</Tip> gains 50% Lifesteal in Reaper.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Wraith Strike', 'Cinder Rend', 'Crimson Harvest', 'Sinseal']} charms={['Nethercrown', 'Shadow Stealth', 'Shadowward', 'Indomitable Will']} />
                <p>In Stealth from <Tip>Shadow Stealth</Tip>, <Tip>Cinder Rend</Tip> teleports to the lowest-DEF opponent.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Overview" desc="Strengths, weaknesses, class path" icon="skills/classes/duelist.png">
        <p>The hard part of Duelist is not the rotation but the <strong>stats</strong>. The branch lives on crit and speed, and from tier 4 on it switches to elemental damage. Stack the wrong stats and your damage falls off fast when a new season starts.</p>
        <ProsCons id="pros-cons" title="Strengths and weaknesses">
          <Pro>The highest single-target damage in the game; bosses and players melt</Pro>
          <Pro>Plenty of leaps and dashes, so it gets kited less than you would think</Pro>
          <Pro>A built-in life-saver charm (<Tip>Indomitable Will</Tip>) for pushing hard content</Pro>
          <Con>Thin HP and defences; bad positioning in a dungeon means death</Con>
          <Con>Very crit-dependent: without Crit Rate the damage swings wildly</Con>
          <Con>You must change stats when moving from physical (tiers 1–3) to elemental (tier 4 on)</Con>
        </ProsCons>

        <h3 id="path">Class path by season</h3>
        <p>Each season opens one more class tier. You promote at an NPC in the new kingdom and need the character level, the level of your current class and a total of all class levels.</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Opens</th><th>Built-in Crit Rate</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Warrior</td><td>Game start</td><td>–</td></tr>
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
        <p>Promoting <strong>does not take your old skills away</strong>: you keep every Technique and Charm of the earlier classes in the branch, which is why later builds still carry a few earlier skills.</p>
      </Part>
      <Part id="stats" title="Stats to stack" desc="Mechanics and gear lines to keep" icon="tooltips/item_2206.png">
        <p>To know which stat is worth it, you need to know how the game computes a hit. Damage is a chain of multipliers:</p>
        <ol>
          <li><strong>ATK × skill coefficient</strong>, then × <strong>ATK / (ATK + enemy DEF)</strong>. ATK appears twice, so the more DEF the target has, the more each point of ATK is worth.</li>
          <li><strong>The elemental layer</strong> (Elemental Mastery + Affinity of the element you hit with). It is the biggest single step and can nearly triple a hit on a monster with no resistance.</li>
          <li><strong>DMG Boost</strong> divided by the enemy's DMG RES.</li>
          <li><strong>Crit</strong> or <strong>Block</strong>: a blocked hit can never crit.</li>
        </ol>

        <h3 id="crit">Crit Rate and Crit DMG</h3>
        <ul>
          <li>Everyone has a hidden <strong>5% base crit</strong>, plus your Crit Rate %, minus the enemy's Crit RES. The Duelist branch also gets the 10–20% from the table above.</li>
          <li>A crit multiplies the hit by <strong>max(1.3, 1 + Crit DMG − enemy Crit RES)</strong>, so at least ×1.3.</li>
          <li><strong>What to buy first:</strong> while Crit DMG % is above (5% + Crit Rate %), Crit Rate pays more; when they are about equal they are balanced; past that, buy Crit DMG. Once crit chance hits 100%, more Crit Rate is wasted.</li>
        </ul>
        <Alert type="gold" title="Flat lines, season by season">
          <p>Crit Rate, Crit RES, Accuracy and Block without % are turned into a percent by dividing by a hidden base: <strong>real % = number on the line ÷ base</strong>. The base grows with level, Season Levels count as levels, and every rank has its own table:</p>
          <SeasonStats />
          <ul>
            <li><strong>Within a season</strong>, a flat line is strongest right after you promote and weakens from there. Season Levels push the base up fast: after S1's 70 Season Levels it is about 20 times the Lv 100 value.</li>
            <li><strong>A new rank</strong> moves you to a lower table (182,167 at the end of S1, only 44,737 on reaching Champion), so the start of a season is when flat lines are worth most.</li>
            <li>Gear numbers differ from season to season, so do not judge by the raw number: convert it to % at your current level and compare with the % line. % lines are never divided.</li>
          </ul>
        </Alert>

        <h3 id="speed">SPD</h3>
        <ul>
          <li>A battle is a timeline; each unit acts every <strong>100000 / √SPD</strong>. Your turns per enemy turn are <strong>√(your SPD / their SPD)</strong>: double the SPD only buys about 1.4× the turns.</li>
          <li>In a 10-round PvP fight you need <strong>21% more SPD</strong> than the opponent for one extra turn and 78% for two. For a Duelist, one turn ahead often decides the fight.</li>
          <li>Cooldowns count your own turns, so more SPD also means more casts.</li>
        </ul>

        <h3 id="mastery">Physical or elemental</h3>
        <ul>
          <li><strong>Tiers 1–3 (Warrior, Duelist, Berserker):</strong> most hits are physical, so stack <strong>Physical Mastery</strong>.</li>
          <li><strong>From Conqueror:</strong> the core skills are Fire (<Tip>Flickering Blade</Tip>, <Tip>Flash Fire</Tip>), Wind (<Tip>Blade Storm</Tip>) and Dark (<Tip>Doom Blade</Tip>, <Tip>Soul Piercer</Tip>), so switch to <strong>Elemental Mastery</strong> and the Affinity of the element you use most.</li>
          <li><strong>Affinity is worth far more than Mastery.</strong> At Champion, 1,000 Affinity of the right element adds +14.9% damage, while 1,000 Elemental Mastery adds only +1.2%. Affinity never rolls on gear; it comes from relics, Fantomon and skills, so collect relics for the Affinity of the element you hit with most. Physical hits use the average of all five Affinities.</li>
          <li>Mastery is divided by a hidden enemy value, so it falls off as you stack it. Past a point ATK is worth more. Purrwikimania's <a href="https://www.purrwikimania.com/combat/next-point" target="_blank" rel="noreferrer">Where your next point goes</a> finds the exact crossover for your sheet.</li>
        </ul>

        <h3 id="lines">Gear lines to keep</h3>
        <ul>
          <li><strong>ATK %</strong> (up to +40%), <strong>Crit Rate %</strong> (up to +16%), <strong>Crit DMG %</strong>, <strong>DMG Boost %</strong>.</li>
          <li><em>Gains X% of SPD as ATK</em>: Duelist has high base SPD, so this line turns into a lot of ATK.</li>
          <li>The right Mastery (Physical for tiers 1–3, Elemental from tier 4).</li>
        </ul>
      </Part>
      <Part id="sets" title="Season 2 gear sets" desc="Which sets to farm, and where" icon="tooltips/item_2216.png">
        <p>Season 1 gear loses its <strong>Season Level</strong> (the biggest multiplier on a piece) once the server moves to Season 2, so Hellhold gear ends up weaker than even the basic gear from the first Season 2 dungeon. Replace it as the dungeons open:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (opens)</th><th>Set</th><th>2 pieces</th><th>4 pieces</th></tr></thead>
            <tbody>
              <tr><td>Demonseal Gorge (day 1)</td><td>Jade</td><td colSpan={2}>No set bonus, but level-130 gear already beats Season 1 gear</td></tr>
              <tr><td>Warlord's Rest (day 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>A life-saving shield the first time you take lethal damage</td></tr>
              <tr><td>Cloudcrest Temple (day 27)</td><td>Cratering</td><td>ATK +20%, SPD +20%</td><td>45% chance of an extra Assault on landing (great with leaps)</td></tr>
              <tr><td>Bladeshire (day 40)</td><td>Masterful</td><td>Crit Rate +8%, SPD +20%</td><td>23% chance to reset the cooldown and cast again</td></tr>
              <tr><td>Celestship (day 53)</td><td>Chanting Prelude</td><td>Crit Rate +8%, Crit DMG +12%</td><td>−1 turn on the longest cooldown in your loadout</td></tr>
            </tbody>
          </table>
        </div>
        <p>For Duelist, <strong>Indomitable</strong> is the first set worth farming. Later, <strong>Masterful</strong> and <strong>Cratering</strong> are the strongest: <Tip>Doom Blade</Tip>, <Tip>Flash Fire</Tip> and <Tip>Darkness Descends</Tip> are all leaps, so Cratering procs constantly.</p>
      </Part>
      <Part id="gems" title="Gems" desc="Which gem goes on which piece" icon="tooltips/item_529.png">
        <p>Gems add a <strong>percent of your base stat</strong> (level, rank and class, before gear). Gems open at Lv 100; Season 1 allows 1 socket per piece, <strong>Season 2 allows 2</strong>. Combining T1 → T5 is free and never fails; from T6 you combine at the Gem-Smith and can fail.</p>
        <ul>
          <li><strong>Main weapon:</strong> <Tip>T10 Obsidian</Tip> (ATK + DMG Boost). DMG Boost multiplies all of your damage, which is worth more than the ATK you give up compared with Ruby.</li>
          <li><strong>Boots:</strong> <Tip>T10 Amethyst</Tip> (SPD + Crit Rate). At T10 it gives 2% Crit Rate that never decays with rank, exactly what Duelist needs.</li>
          <li><strong>Off-hand:</strong> takes any gem; use Obsidian or Amethyst depending on whether you lack damage or crit.</li>
          <li><Tip>T10 Ruby</Tip> gives the most base ATK (5% of base ATK more than Obsidian at the same tier); use it once your DMG Boost is covered.</li>
        </ul>
        <p>Recipes and odds are in the <Link to="/guides/sword-x-staff-gems">Gems</Link> guide.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pets worth using" icon="pets/nyxarchon.png">
        <ul>
          <li><strong><Tip>Nyxarchon</Tip></strong>: the best DPS Fantomon for Duelist in Seasons 1–2. Each damaging Technique triggers a Dark hit in a 2-grid area and 10% DEF reduction (stacks 3 times), which helps the whole team. 19 of 21 top Conquerors use it.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: released on day 46 of Season 2. At battle start it cuts every Technique's cooldown by 1 turn and grants DMG Boost for the whole fight. The top pet for PvP and for Ravager in Season 3.</li>
          <li><strong><Tip>Chomusuke</Tip></strong>: only 30 shards, adds an extra physical AoE hit that can lower DEF. A good stopgap before Nyxarchon.</li>
          <li><strong><Tip>Kels</Tip></strong>: dispels 1 buff a turn when you hit; worth a look for PvP until you have Pandarial.</li>
        </ul>
        <p>Fantomon evolution opens at Lv 108 (after the Loong Haven VI story). Take one pet to Mythic and adulthood before raising a second.</p>
      </Part>
      <Part id="companions" title="Companions" desc="Companion stats to aim for" icon="companions/npc_icon_8401.png">
        <p>Companions give passive stats as their Affinity grows; most percent stats open at Lv 50 and grow toward Lv 100. For Duelist, favour companions with <strong>DMG Boost, Crit Rate, ATK % and SPD %</strong>; DMG RES is the backup to be less fragile.</p>
        <p>See the full table, filterable by stat, on the <Link to="/guides/sword-x-staff-companions">Companions</Link> page.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Data: damage, crit, SPD, gem, gear-set and class-tier figures from the game data on Purrwikimania; Meta builds from the Holy Radiance and Jade Tide leaderboards; PvP loadouts from the Purrwikimania community. Updated December 2026.</small></p>
    </>
  );
}
