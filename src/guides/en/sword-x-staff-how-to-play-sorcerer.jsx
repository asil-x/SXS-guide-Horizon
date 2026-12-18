import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Sorcerer is the <strong>damage caster</strong> branch of Mage: stand back, rain AoE spells on whole packs, and land a few very strong single-target nukes. It also owns a buff the whole server wants: <Tip>Formation Breaker</Tip> raises ATK for allies within 3 grids and advances their action bar.</p>

      <Parts>
      <Part id="builds" title="Builds by tier" desc="Meta and PvP for every tier" icon="skills/classes/magister.png" main>
        <Alert type="blue" title="How to read the builds">
          <p><strong>Meta</strong> builds are what top players actually run (Holy Radiance and Jade Tide leaderboards, Purrwikimania data). <strong>PvP</strong> builds come from community loadouts or are put together by Horizon with one rule set: 1 opener, 2 damage skills, 1 control skill; for charms, 1 life-saver, 2 damage charms and 1 SPD or defensive charm.</p>
          <p><Tip>Formation Breaker</Tip> has zero initial cooldown; always put it first.</p>
        </Alert>
        <Tabs big>
          <Tab label="Mage" icon="skills/classes/mage.png">
            <p>Mage is shared by the Sorcerer and Sage branches. At tier 1, Water and Wind spells cover the widest areas, enough to reach Lv 44 quickly.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Water Assault', "Wind's Delight", 'Water Shot', 'Fireball']} charms={['Water to Ice', 'Mana Surge', 'Unstable Aura', 'Elemental Mystery']} />
                <p><Tip>Water Assault</Tip> hits a 3×4 area in front, <Tip>Wind's Delight</Tip> sends 7 waves of wind blades. <Tip>Water to Ice</Tip> has a 50% chance of an extra Water hit that can freeze.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Tempest Sphere', 'Flame Jet', 'Ice Spike', 'Cyclone']} charms={['Mana Surge', 'Elemental Mystery', 'Unstable Aura', 'Gale Shield']} />
                <p><Tip>Tempest Sphere</Tip> hits 5 times with Wind from 3–5 grids, <Tip>Ice Spike</Tip> has a 40% freeze chance, <Tip>Cyclone</Tip> knocks airborne. <Tip>Gale Shield</Tip> gives a pre-battle shield.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Sorcerer" icon="skills/classes/sorcerer.png">
            <p>Sorcerer has spells of all four elements, plus <Tip>Elemental Harmony</Tip>, <Tip>Lightning Mystery</Tip> (30% chance of an extra Light hit on every hit) and <Tip>Void Bubble</Tip> (shield + dodge the first time you drop below 50% HP). At this tier, running all four elements with Harmony is still good, because Season 1 does not punish Mastery yet.</p>
            <Tabs>
              <Tab label="Four elements (community)">
                <Build techniques={['Fiery Star Trail', 'Water Assault', 'Lightning Chain', "Wind's Delight"]} charms={['Unstable Aura', 'Lightning Mystery', 'Water to Ice', 'Elemental Harmony']} />
                <p>The most-voted Sorcerer loadout (15 votes). Four elements give <Tip>Elemental Harmony</Tip> its full 4 stacks, and the other three charms add hits on every hit, so the more AoE the better.</p>
              </Tab>
              <Tab label="Single target">
                <Build techniques={['Flame Jet', 'Water Assault', 'Light of Dawn', "Wind's Delight"]} charms={['Unstable Aura', 'Lightning Mystery', 'Water to Ice', 'Elemental Harmony']} />
                <p>The boss version: <Tip>Water Assault</Tip> hits large bosses several times, and <Tip>Light of Dawn</Tip> deals 2 Doom hits along an 8-grid line.</p>
              </Tab>
              <Tab label="Freeze">
                <Build techniques={['Water Assault', 'Frosty Nova', 'Ice Spike', 'Water Shot']} charms={['Water to Ice', "Dew's Blessing", 'Mana Surge', 'Lightning Mystery']} />
                <p>All Water for constant freezes. Great on stages full of small monsters, weaker against control-immune bosses.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Energy Burst', 'Tempest Sphere', 'Light of Dawn', 'Ice Spike']} charms={['Void Bubble', 'Lightning Mystery', 'Mana Surge', 'Unstable Aura']} />
                <p><Tip>Energy Burst</Tip> makes the next spell 50% stronger and more accurate, then burst with <Tip>Tempest Sphere</Tip> or <Tip>Light of Dawn</Tip>.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Archmage" icon="skills/classes/archmage.png">
            <p>Archmage is the Season 1 tier. It adds <Tip>Divine Wrath</Tip> (16 random Light hits around the target), <Tip>Meteoric Flames</Tip> (Fire AoE with Burn), <Tip>Fire Blast</Tip> (an instant single-target hit) and the two charms the branch keeps for good: <Tip>Rapid Cast</Tip> and <Tip>Radiant Sear</Tip> (50% chance of an extra Light hit on every hit, can Blind).</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Divine Wrath', 'Meteoric Flames', "Wind's Delight", 'Aqua Vortex']} charms={['Rapid Cast', 'Radiant Sear', 'Elemental Harmony', 'Mana Surge']} />
                <p>The set of both tier 3 Archmages in the Jade Tide top 100, and also the community's "Purr's Recommendation". Four elements give Harmony its full stacks, which suits Season 1. <strong>Pet: <Tip>Nyxarchon</Tip></strong>.</p>
              </Tab>
              <Tab label="Maximum damage">
                <Build techniques={['Fire Blast', 'Meteoric Flames', "Wind's Delight", 'Divine Wrath']} charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Mana Surge']} />
                <p>The most-voted loadout on Purrwikimania (64 votes), for Crucible and Guild Conquest. <Tip>Wind's Delight</Tip> and <Tip>Divine Wrath</Tip> land so many hits that <Tip>Radiant Sear</Tip> and <Tip>Lightning Mystery</Tip> proc constantly. Solo Guild Conquest: swap <Tip>Mana Surge</Tip> for <Tip>Void Bubble</Tip>.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Fire Blast', 'Divine Wrath', 'Meteoric Flames', 'Howling Hurricane']} charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Void Bubble']} />
                <p>The PvP version of the 64-vote set: <Tip>Howling Hurricane</Tip> knocks airborne to keep your distance, and <Tip>Void Bubble</Tip> replaces <Tip>Mana Surge</Tip> to survive the opening burst.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Destroyer" icon="skills/classes/destroyer.png">
            <p>Destroyer (Season 2) has <Tip>Formation Breaker</Tip>, <Tip>Thunder of Judgment</Tip> (3 Light hits on one target, the strongest at this tier) and <Tip>Wind Blade Spiral</Tip> (Wind AoE with Laceration). This is the tier where the meta moves from four elements to <strong>Light as the main element</strong>, exactly as the Affinity rules above predict.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Formation Breaker', 'Divine Wrath', 'Thunder of Judgment', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Mana Surge', 'Incarnation of Light']} />
                <p>The most common set among top Jade Tide Destroyers: <Tip>Formation Breaker</Tip> in 19 of 27, <Tip>Rapid Cast</Tip> in 25 of 27. The two Light spells carry the damage, and <Tip>Incarnation of Light</Tip> boosts Light damage in place of <Tip>Elemental Harmony</Tip>.</p>
                <p>Variants: <Tip>Lightning Mystery</Tip> instead of <Tip>Mana Surge</Tip>, or <Tip>Starlight Burst</Tip> instead of <Tip>Wind's Delight</Tip> to go all-in on Light. <strong>Pet: <Tip>Nyxarchon</Tip></strong> (22 of 27 use it).</p>
              </Tab>
              <Tab label="Wind (clearing)">
                <Build techniques={['Tempest Sphere', 'Wind Blade Spiral', "Wind's Delight", 'Howling Hurricane']} charms={['Cyclone Lament', 'Repelling Wind', "Wind's Shadow", 'Unstable Aura']} />
                <p>The Wind style revolves around Laceration: a lacerated enemy takes damage whenever it moves or is pushed. <Tip>Cyclone Lament</Tip> boosts Wind and spreads Laceration, while <Tip>Unstable Aura</Tip> and <Tip>Howling Hurricane</Tip> push and knock airborne to trigger it. Drop <Tip>Repelling Wind</Tip> if the boss is immune to knockback.</p>
              </Tab>
              <Tab label="Fire burn">
                <Build techniques={['Fireball', 'Fiery Star Trail', 'Meteoric Flames', 'Blazing Fire Ring']} charms={['Explosive Spirit', 'Fiery Burst', 'Raging Wildfire', 'Fiery Rejuvenation']} />
                <p>All Fire, for long fights and crowded stages. <Tip>Explosive Spirit</Tip> stacks Crit Rate with every Fire spell, and <Tip>Fiery Burst</Tip> adds Fire AoE on every crit. Needs high Crit Rate.</p>
              </Tab>
              <Tab label="PvP Arena (Wind)">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Overload Protection']} />
                <p>The highest-voted PvP loadout of any class (11 votes). Three multi-hit Wind spells keep Laceration up, and <Tip>Overload Protection</Tip> shields you whenever you lose more than 15% HP in one turn.</p>
              </Tab>
              <Tab label="PvP 4v4">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]} charms={['Rapid Cast', 'Cyclone Lament', "Wind's Shadow", 'Unstable Aura']} />
                <p>Close to the rank 3 Destroyer's set on Jade Tide. Every knockback triggers Laceration, and <Tip>Wind's Shadow</Tip> can delay the enemy's turn.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Magister" icon="skills/classes/magister.png">
            <p>Magister (Season 3) adds <Tip>Storm Rhapsody</Tip> (Wind AoE within 3 grids), <Tip>Light Burst</Tip> and the Electro charms. Even so, top Magisters still play the Destroyer core.</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Formation Breaker', 'Divine Wrath', 'Meteoric Flames', 'Thunder of Judgment']} charms={['Rapid Cast', 'Radiant Sear', 'Fiery Burst', 'Lightning Mystery']} />
                <p>The rank 4 Magister's set on Holy Radiance; <Tip>Formation Breaker</Tip> is in 11 of 12 top Magisters. The two main elements are Light and Fire. <strong>Pet: <Tip>Pandarial</Tip></strong> (10 of 12 use it).</p>
              </Tab>
              <Tab label="Wind meta">
                <Build techniques={['Formation Breaker', 'Storm Rhapsody', 'Wind Blade Spiral', "Wind's Delight"]} charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Unstable Aura']} />
                <p>The Wind Laceration style from top players. The rank 7 player runs <Tip>Howling Hurricane</Tip> instead of <Tip>Wind's Delight</Tip> and <Tip>Lightning Mystery</Tip> instead of <Tip>Unstable Aura</Tip>.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Formation Breaker', 'Wind Blade Spiral', 'Storm Rhapsody', 'Thunder of Judgment']} charms={['Radiant Warp', 'Vital Rhythm', 'Overload Protection', 'Rapid Cast']} />
                <p>Magister's highest-voted PvP loadout. <Tip>Radiant Warp</Tip> has a 50% chance to teleport away when hit, and <Tip>Overload Protection</Tip> keeps HP above 30% so <Tip>Vital Rhythm</Tip> reaches 5 stacks.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Arcanarch" icon="skills/classes/arcanarch.png">
            <Alert type="gold" title="Preview (Season 4)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Water Tideform">
                <Build techniques={['Tideburst', 'Frost Thorn', 'Frigid Spike', 'Judgment Thunder']} charms={['Radiant Warp', 'Overload Protection', 'Surging Tide', 'Riptide']} />
                <p><Tip>Riptide</Tip> enters Tideform (more damage) after 5 Water spells.</p>
              </Tab>
              <Tab label="Fire Burn">
                <Build techniques={['Blackflame Scorch', 'Flare Eruption', 'Crimson Whirl', 'Blast Spirit']} charms={['Pyre of Souls', 'Ember Flare', 'Omnirune Sigil', 'Rapid Cast']} />
                <p><Tip>Flare Eruption</Tip> absorbs every Burn grid around the target, +10% damage per grid.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Formation Breaker', 'Riftwind Wheel', 'Wind Blade Spiral', 'Storm Rhapsody']} charms={['Rupture Storm', 'Cyclone Lament', 'Radiant Warp', 'Overload Protection']} />
                <p>The Wind PvP line continues: <Tip>Rupture Storm</Tip> triggers Laceration whenever the opponent goes airborne.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Thaumaturge" icon="skills/classes/compass/class-25.webp">
            <Alert type="gold" title="Preview (Season 5)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Light">
                <Build techniques={['Formation Breaker', 'Judgment Thunder', 'Void Lightwave', 'Lightning Grid']} charms={['Radiant Sear', 'Thunderbolt Mark', 'Glare Fusion', 'Gale Scar']} />
                <p><Tip>Lightning Grid</Tip> drops 8 ball lightnings in a 3×5 area, each chaining to another target.</p>
              </Tab>
              <Tab label="Fire Burn">
                <Build techniques={['Ravaging Flame', 'Blackflame Scorch', 'Flare Eruption', 'Blast Spirit']} charms={['Scorching Resonance', 'Phoenix Rise', 'Ember Flare', 'Pyre of Souls']} />
                <p><Tip>Scorching Resonance</Tip> raises Fire Affinity per Burn grid around you, exactly what the elemental rules reward most.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Formation Breaker', 'Backdraft Strike', 'Gale Plume', 'Riftwind Wheel']} charms={['Phoenix Rise', 'Gale Scar', 'Void Gale', 'Cyclone Lament']} />
                <p><Tip>Backdraft Strike</Tip> hits then steps back when the opponent is close; <Tip>Phoenix Rise</Tip> is your second life.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Entropist" icon="skills/classes/compass/class-29.webp">
            <Alert type="gold" title="Preview (Season 6)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Water Rimebound">
                <Build techniques={['Tideburst', 'Frostfall Assault', 'Rime Shackle', 'Frost Shatter']} charms={['Riptide', 'Frost Undertow', 'Fluidshift', 'Frostflow Pact']} />
                <p><Tip>Frostflow Pact</Tip> raises Water Affinity and freezes the target after 4 hits.</p>
              </Tab>
              <Tab label="Fire Burn">
                <Build techniques={['Emberfall Inferno', 'Ashfall Inferno', 'Blackflame Scorch', 'Flare Eruption']} charms={['Cinder Dominion', 'Flameward', 'Scorching Resonance', 'Phoenix Rise']} />
                <p><Tip>Flameward</Tip> cuts damage taken per Burn grid around you, offence and defence at once.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Formation Breaker', 'Wayward Gale', 'Backdraft Strike', 'Gale Plume']} charms={['Phoenix Rise', 'Banishing Wind', 'Eclipse Pursuit', 'Gale Scar']} />
                <p>A kiting style: <Tip>Banishing Wind</Tip> knocks back anyone close whenever you lose more than 10% HP, and <Tip>Eclipse Pursuit</Tip> hits with Light whenever the opponent moves.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Overview" desc="Strengths, weaknesses, class path" icon="skills/classes/sorcerer.png">
        <p>To play Sorcerer well you need to understand <strong>elements</strong>: every spell has one, and most of the damage sits in the elemental multiplier. Picking the right element and the right stat sources matters more than picking the right skills.</p>
        <ProsCons id="pros-cons" title="Strengths and weaknesses">
          <Pro>The fastest AoE clearing in the game, from 4–6 grids away</Pro>
          <Pro><Tip>Formation Breaker</Tip> is a buff every team wants</Pro>
          <Pro>The class's built-in Accuracy comes straight off a tank's block chance</Pro>
          <Con>Paper HP: dies when reached unless it carries a survival charm</Con>
          <Con>Damage depends on elemental Affinity, which never rolls on gear</Con>
          <Con>Many element styles, easy to pick the wrong one and have to redo relics</Con>
        </ProsCons>

        <h3 id="path">Class path by season</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Opens</th><th>Built-in Accuracy</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Mage</td><td>Game start</td><td>–</td></tr>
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
        <p>Promoting keeps every skill of the earlier classes, so Mage's <Tip>Wind's Delight</Tip> and Archmage's <Tip>Divine Wrath</Tip> still sit in builds all the way to Magister.</p>
      </Part>
      <Part id="stats" title="Stats to stack" desc="Mechanics and gear lines to keep" icon="tooltips/item_2206.png">
        <h3 id="element">Affinity matters more than Mastery</h3>
        <p>Elemental damage is multiplied by an offence-over-defence ratio:</p>
        <p><strong>(1 + Affinity of the element / hidden value + Elemental Mastery / hidden value) divided by (1 + enemy Aegis + enemy Elemental RES)</strong></p>
        <ul>
          <li>The two hidden values are far apart. At Champion (Season 2), <strong>1,000 Affinity of the right element adds +14.9%</strong>, while <strong>1,000 Elemental Mastery adds only +1.2%</strong>.</li>
          <li>Each hit reads only the Affinity of <strong>its own element</strong>: a Wind hit uses Wind Affinity and ignores the other four.</li>
          <li><strong>Affinity never rolls on gear.</strong> It comes from relics, Fantomon and skills (<Tip>Cyclone Lament</Tip> for Wind, <Tip>Incarnation of Light</Tip> for Light, and so on).</li>
        </ul>
        <Alert type="gold" title="Affinity and Mastery, season by season">
          <p>What 1,000 points give against a target of the same rank, from promotion to the end of rank III:</p>
          <SeasonStats kind="element" />
          <ul>
            <li><strong>S1:</strong> Mastery is still 55–95% of Affinity, so running all four elements with <Tip>Elemental Harmony</Tip> (Elemental Mastery for each element you carry) is fine.</li>
            <li><strong>From S2:</strong> Mastery is only about 1/10 of Affinity and keeps falling. Top Destroyers have mostly dropped Elemental Harmony: only 6 of 27 still run it, while 21 of 27 run <Tip>Radiant Sear</Tip>. Pick 1–2 main elements and stack relics and charms for their Affinity.</li>
          </ul>
        </Alert>

        <h3 id="crit">Crit, Accuracy and SPD</h3>
        <ul>
          <li><strong>Crit:</strong> hidden 5% + Crit Rate % − enemy Crit RES. Buy Crit Rate first while Crit DMG % is above (5% + Crit Rate %). <Tip>Mana Surge</Tip> and <Tip>T10 Amethyst</Tip> gems are the main sources of Crit Rate %.</li>
          <li><strong>Accuracy</strong> comes off the enemy's block chance, and a blocked hit cannot crit. Against Knight-line tanks the class's built-in Accuracy is worth a lot.</li>
          <li><strong>Flat lines</strong> (Crit Rate, Accuracy without %) are divided by a hidden base that grows with level and Season Level, so they are strongest right after you promote. Convert them to % before comparing with % lines.</li>
          <li><strong>SPD:</strong> turns grow with the square root of SPD, so double SPD is only about 1.4× the turns. For a caster, <Tip>Rapid Cast</Tip> (−1 turn on every cooldown before battle) is often worth more than chasing SPD.</li>
        </ul>

        <h3 id="lines">Gear lines to keep</h3>
        <ul>
          <li><strong>ATK %</strong>, <strong>DMG Boost %</strong>, <strong>Crit Rate %</strong>, <strong>Crit DMG %</strong>.</li>
          <li><strong>Elemental Mastery</strong> is on par with Affinity in S1; from S2 on it ranks below the lines above (see the Affinity and Mastery table).</li>
          <li>One defensive line (HP % or DMG RES %) on any piece without a good line, because Sorcerer is very fragile.</li>
        </ul>
      </Part>
      <Part id="sets" title="Season 2 gear sets" desc="Which sets to farm, and where" icon="tooltips/item_2216.png">
        <p>Season 1 gear loses its Season Level when the server moves to Season 2 and becomes weaker than even the basic Demonseal Gorge gear. The Season 2 sets worth farming:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (opens)</th><th>Set</th><th>2 pieces</th><th>4 pieces</th></tr></thead>
            <tbody>
              <tr><td>Warlord's Rest (day 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>A life-saving shield the first time you take lethal damage</td></tr>
              <tr><td>Bladeshire (day 40)</td><td>Masterful</td><td>Crit Rate +8%, SPD +20%</td><td>23% chance to reset the cooldown and cast again</td></tr>
              <tr><td>Bladeshire (day 40)</td><td>Pursuit</td><td>Accuracy +8%, SPD +20%</td><td>22.5% chance of a Chi Explosion when a Technique deals damage</td></tr>
              <tr><td>Celestship (day 53)</td><td>Chanting Prelude</td><td>Crit Rate +8%, Crit DMG +12%</td><td>−1 turn on the longest cooldown in your loadout</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Indomitable</strong> is the first set with both damage and a second life, a good fit for a fragile Sorcerer. Later <strong>Masterful</strong> is the strongest caster set: an instant recast of <Tip>Divine Wrath</Tip> or <Tip>Wind's Delight</Tip> is another big turn of damage.</p>
      </Part>
      <Part id="gems" title="Gems" desc="Which gem goes on which piece" icon="tooltips/item_529.png">
        <p>Gems add a percent of your base stat (level, rank, class). Season 1 allows 1 socket per piece, Season 2 allows 2.</p>
        <ul>
          <li><strong>Main weapon:</strong> <Tip>T10 Obsidian</Tip> (ATK + DMG Boost).</li>
          <li><strong>Boots:</strong> <Tip>T10 Amethyst</Tip> (SPD + 2% Crit Rate at T10, which never decays with rank).</li>
          <li><strong>Armor:</strong> <Tip>T10 Moonstone</Tip> (DEF + DMG RES) to be less fragile. A dead Sorcerer deals no damage, so a little DMG RES is well worth it.</li>
        </ul>
        <p>Combining details are in the <Link to="/guides/sword-x-staff-gems">Gems</Link> guide.</p>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pets worth using" icon="pets/nyxarchon.png">
        <ul>
          <li><strong><Tip>Nyxarchon</Tip></strong>: the best pet for Sorcerer in Seasons 1–2 (22 of 27 top Destroyers). Your AoE spells proc it constantly, each proc taking another 10% off enemy DEF.</li>
          <li><strong><Tip>Pandarial</Tip></strong>: from day 46 of Season 2; −1 turn on every opening cooldown and DMG Boost for the whole fight. Nearly every top Magister uses it.</li>
          <li><strong><Tip>Zeioletus</Tip></strong>: adds Light AoE hits and knocks airborne; good for a Light build before you have Nyxarchon.</li>
          <li><strong><Tip>Kels</Tip></strong>: dispels buffs on hit, worth it for PvP.</li>
        </ul>
      </Part>
      <Part id="companions" title="Companions" desc="Companion stats to aim for" icon="companions/npc_icon_8402.png">
        <p>Sorcerer favours companions with <strong>DMG Boost, ATK %, Crit Rate and Accuracy</strong>, plus one or two DMG RES companions to be less fragile.</p>
        <p>See the table and filter by stat on the <Link to="/guides/sword-x-staff-companions">Companions</Link> page.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Data: Affinity, Mastery, crit, SPD, gem, gear-set and class-tier figures from the game data on Purrwikimania; Meta builds from the Holy Radiance and Jade Tide leaderboards; PvP loadouts from the Purrwikimania community. Updated December 2026.</small></p>
    </>
  );
}
