import { Link } from 'react-router-dom';
import { Alert, Build, Con, Part, Parts, Pro, ProsCons, SeasonStats, Tab, Tabs, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Sage is the <strong>support</strong> branch of Mage, but it is far more than a healer. The branch has three clear styles: <strong>healer</strong> keeping the whole team alive, <strong>Erosion</strong> spreading Dark damage over time, and <strong>summoner</strong> letting summons fight for you.</p>

      <Parts>
      <Part id="builds" title="Builds by tier" desc="Meta and PvP for every tier" icon="skills/classes/prophet.png" main>
        <Alert type="blue" title="How to read the builds">
          <p><strong>Meta</strong> builds are what top players actually run (Holy Radiance and Jade Tide leaderboards, Purrwikimania data). <strong>PvP</strong> builds come from community loadouts or are put together by Horizon with one rule set.</p>
          <p>Put zero-initial-CD summons (<Tip>Frenzy Totem</Tip>, <Tip>Waterling Summon</Tip>) first and <Tip>Shadow of Termination</Tip> last.</p>
        </Alert>
        <Tabs big>
          <Tab label="Mage" icon="skills/classes/mage.png">
            <p>Mage is shared by the Sage and Sorcerer branches. At tier 1 just play AoE damage to reach Lv 44; the support role starts at Sage.</p>
            <Tabs>
              <Tab label="Clearing">
                <Build techniques={['Water Assault', "Wind's Delight", 'Water Shot', 'Fireball']} charms={['Water to Ice', 'Mana Surge', 'Unstable Aura', 'Elemental Mystery']} />
                <p><Tip>Water Assault</Tip> hits a 3×4 area and <Tip>Wind's Delight</Tip> sends 7 waves of wind blades. Enough to clear until you promote.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Tempest Sphere', 'Flame Jet', 'Ice Spike', 'Cyclone']} charms={['Mana Surge', 'Elemental Mystery', 'Unstable Aura', 'Gale Shield']} />
                <p>Hit from range with <Tip>Tempest Sphere</Tip>, freeze with <Tip>Ice Spike</Tip>, knock airborne with <Tip>Cyclone</Tip>.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Sage" icon="skills/classes/sage.png">
            <p>Sage opens both of the branch's styles: <Tip>Dark Bullet</Tip>, <Tip>Shadow Impact</Tip> and <Tip>Shadow Erosion</Tip> for Erosion, and <Tip>Radiant Restoration</Tip> and <Tip>Resurrection</Tip> for healing.</p>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Dark Bullet', 'Shadow Impact', 'Weakening Hex', 'Flame Wolf Summon']} charms={['Shadow Erosion', 'Soul Impact', 'Insight', 'Elemental Mystery']} />
                <p><Tip>Shadow Erosion</Tip> has a 40% chance to inflict Erosion on every Dark hit, and <Tip>Insight</Tip> raises Effect Hit Rate so Erosion lands reliably. <Tip>Flame Wolf Summon</Tip> calls 2 stealthed wolves to split attacks; when they vanish, <Tip>Soul Impact</Tip> adds a Dark blast.</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Healing Touch', 'Void Blessing', 'Radiant Restoration', 'Iron Thorn']} charms={['Healing Mastery', 'Resurrection', 'Tough Soul', 'Gale Shield']} />
                <p><Tip>Radiant Restoration</Tip> heals the team within 4 grids, <Tip>Healing Touch</Tip> heals and cleanses 1 debuff, and <Tip>Void Blessing</Tip> raises allies' Max HP. <Tip>Tough Soul</Tip> adds HP, which also means bigger heals.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Weakening Hex', 'Dark Bullet', 'Shadow Impact', 'Flame Wolf Summon']} charms={['Shadow Erosion', 'Curse Resonance', 'Insight', 'Gale Shield']} />
                <p><Tip>Curse Resonance</Tip> adds damage per debuff on the opponent, and <Tip>Gale Shield</Tip> gives a pre-battle shield.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Arcanist" icon="skills/classes/arcanist.png">
            <p>Arcanist is the Season 1 tier and has the full Erosion core you keep to the end: <Tip>Mana Blast</Tip>, <Tip>Abyssal Hand</Tip>, <Tip>Shadow of Termination</Tip>, <Tip>Linked Misfortune</Tip> (60% chance to apply Erosion again) and <Tip>Shadow Vengeance</Tip>.</p>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Mana Blast', 'Abyssal Hand', 'Dark Bullet', 'Shadow of Termination']} charms={['Shadow Erosion', 'Linked Misfortune', 'Shadow Vengeance', "Night's Blessing"]} />
                <p><strong>Checked:</strong> exactly the community's "Poring" 4v4 PvP set, good for both PvE and PvP. Three spells spread Erosion, <Tip>Shadow of Termination</Tip> detonates it last, and <Tip>Night's Blessing</Tip> boosts Dark damage.</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Healing Touch', 'Void Blessing', 'Radiant Restoration', 'Waterling Summon']} charms={['Healing Mastery', 'Resurrection', 'Shadow Vengeance', 'Overhealing']} />
                <p><Tip>Overhealing</Tip> has a 30% chance to also heal every ally within 1 grid of the target, good when the team stacks up. <Tip>Waterling Summon</Tip> acts immediately and adds healing.</p>
              </Tab>
              <Tab label="Booster">
                <Build techniques={['Healing Touch', 'Frenzy Totem', 'Weakening Hex', 'Dark Bullet']} charms={['Healing Mastery', 'Shadow Erosion', 'Insight', 'Overhealing']} />
                <p>Heal and buff at once: <Tip>Frenzy Totem</Tip> supports the team from turn 1 and <Tip>Weakening Hex</Tip> weakens enemies.</p>
              </Tab>
              <Tab label="PvP 4v4 support">
                <Build techniques={['Frenzy Totem', 'Waterling Summon', 'Healing Touch', 'Void Blessing']} charms={['Shadow Vengeance', 'Overhealing', 'Resurrection', 'Healing Mastery']} />
                <p>The community's 4v4 support set: two summons act right away, and <Tip>Resurrection</Tip> revives an ally once.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Dominator" icon="skills/classes/dominator.png">
            <p>Dominator (Season 2) has <Tip>Dark Starburst</Tip> (3 Dark hits on one target), <Tip>Decoy Clone</Tip> (a clone linked to one enemy: whatever HP it loses, the enemy loses as True DMG), <Tip>Rejuvenating Rain</Tip> and <Tip>Mantra of Blessings</Tip> (a damage buff on the highest-ATK ally).</p>
            <Tabs>
              <Tab label="Erosion meta (top players)">
                <Build techniques={['Mana Blast', 'Dark Starburst', 'Dark Bullet', 'Shadow of Termination']} charms={['Linked Misfortune', 'Shadow Erosion', "Night's Blessing", 'Shadow Vengeance']} />
                <p>4 of 16 top Jade Tide Dominators run exactly these techniques; <Tip>Linked Misfortune</Tip> is in 12 of 16. Variant: <Tip>Abyssal Hand</Tip> (inflicts Slow) instead of <Tip>Dark Bullet</Tip>. <strong>Pet: <Tip>Nyxarchon</Tip></strong> (9 of 16 use it).</p>
              </Tab>
              <Tab label="Healer (top players)">
                <Build techniques={['Frenzy Totem', 'Radiant Restoration', 'Void Blessing', 'Waterling Summon']} charms={['Healing Mastery', 'Mantra of Blessings', 'Overhealing', 'Resurrection']} />
                <p>The set of the rank 2 Dominator on Jade Tide, a support healer. Two summons act on turn 1, <Tip>Mantra of Blessings</Tip> buffs the team's main DPS and <Tip>Resurrection</Tip> saves one death.</p>
                <p>If you have the highest ATK in the team, or another Sage already brings Mantra, swap it for <Tip>Shadow Vengeance</Tip>: Mantra only hits the highest-ATK ally and only the highest-rank copy applies.</p>
              </Tab>
              <Tab label="AoE Erosion">
                <Build techniques={['Mana Blast', 'Dark Starburst', 'Dark Bullet', 'Shadow Impact']} charms={['Linked Misfortune', 'Shadow Erosion', 'Mantra of Blessings', 'Aberrancy']} />
                <p>For crowded stages. <Tip>Aberrancy</Tip> cuts damage from debuffed attackers, and AoE Erosion debuffs nearly everything.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Abyssal Hand', 'Dark Starburst', 'Dark Bullet', 'Shadow of Termination']} charms={['Linked Misfortune', 'Shadow Erosion', 'Mantra of Blessings', 'Shadow Vengeance']} />
                <p>A simple burst set: spread Erosion, slow with <Tip>Abyssal Hand</Tip>, detonate with <Tip>Shadow of Termination</Tip>.</p>
              </Tab>
              <Tab label="PvP 4v4 support">
                <Build techniques={['Void Blessing', 'Decoy Clone', 'Waterling Summon', 'Rejuvenating Rain']} charms={['Aberrancy', 'Shadow Vengeance', 'Mantra of Blessings', 'Resurrection']} />
                <p>Dominator's highest-voted 4v4 support loadout, close to the rank 19 Dominator's set on Jade Tide. <Tip>Decoy Clone</Tip> deals True DMG through shields and reflects.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Prophet" icon="skills/classes/prophet.png">
            <p>Prophet (Season 3) is the real healer tier, with <Tip>Radiant Rhythm</Tip> (a heal that chains up to 5 times) and <Tip>Rejuvenating Elixir</Tip> (potions used automatically when an ally drops below 50% HP). The Dark style gets <Tip>Desperate Shadow</Tip> (random debuffs) and <Tip>Hexed Blast</Tip> (extra hits per debuff type on the target).</p>
            <Tabs>
              <Tab label="Meta (top players)">
                <Build techniques={['Desperate Shadow', 'Hexed Blast', 'Soul Reap', 'Frenzy Totem']} charms={['Ring of Omen', 'Shadowy Current', 'Soul Pact Resonance', 'Mantra of Blessings']} />
                <p>All 9 top Holy Radiance Prophets run <Tip>Desperate Shadow</Tip>, 8 of 9 run <Tip>Hexed Blast</Tip>. <Tip>Frenzy Totem</Tip> is a summon, which keeps <Tip>Soul Pact Resonance</Tip> (more ATK with a summon out) active. <strong>Pet: <Tip>Pandarial</Tip></strong> (7 of 9 use it).</p>
              </Tab>
              <Tab label="Healer">
                <Build techniques={['Rejuvenating Rain', 'Healing Touch', 'Radiant Rhythm', 'Radiant Restoration']} charms={['Phantom Light', 'Overhealing', 'Rejuvenating Elixir', 'Resurrection']} />
                <p><Tip>Phantom Light</Tip> turns 100% of overhealing into a shield, so no healing is wasted. Class II heals shrink from Season 3, so phase out <Tip>Radiant Restoration</Tip> for Prophet heals when you can.</p>
              </Tab>
              <Tab label="PvP 1v1">
                <Build techniques={['Decoy Clone', 'Desperate Shadow', 'Hexed Blast', 'Soul Reap']} charms={['Shadowy Current', 'Mantra of Blessings', 'Shadow Vengeance', 'Ring of Omen']} />
                <p>Strongest against tanks: <Tip>Decoy Clone</Tip> ignores shields and reflects, and <Tip>Soul Reap</Tip> finishes a low-HP opponent. Struggles against Berserkers with a second life.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Hierarch" icon="skills/classes/hierarch.png">
            <Alert type="gold" title="Preview (Season 4)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Darkveil Formation', 'Void Assault', 'Judgment Word', 'Shadow of Termination']} charms={['Hex Edict', 'Nightshade Soulplate', 'Veritas Pact', 'Linked Misfortune']} />
                <p><Tip>Nightshade Soulplate</Tip> triggers one Erosion at the end of each turn and cuts damage taken; <Tip>Hex Edict</Tip> adds Erosion whenever a debuff lands.</p>
              </Tab>
              <Tab label="Summoner">
                <Build techniques={['Rock Rex Summon', 'Thalasson Summon', 'Phantom Summon', 'Flamewyrm Summon']} charms={["Summoner's Frenzy", 'Summoning Pact', 'Soulweave', 'Eidolon Whisper']} />
                <p>Four summons; <Tip>Eidolon Whisper</Tip> raises their ATK and advances their turns.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Darkveil Formation', 'Void Assault', 'Decoy Clone', 'Shadow of Termination']} charms={['Hex Edict', 'Nightshade Soulplate', 'Shadow Vengeance', 'Linked Misfortune']} />
                <p><Tip>Darkveil Formation</Tip> has zero initial cooldown and spreads Erosion on turn 1.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Demiurge" icon="skills/classes/compass/class-26.webp">
            <Alert type="gold" title="Preview (Season 5)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Erosion">
                <Build techniques={['Darkveil Formation', 'Ravenous Curse', 'Shadow Wraith', 'Eclipse Burst']} charms={['Soul Corrosion', 'Shadow Erosion', 'Linked Misfortune', 'Cursed Link']} />
                <p><Tip>Soul Corrosion</Tip> triggers Erosion whenever Dark damage hits an eroded target.</p>
              </Tab>
              <Tab label="Summoner">
                <Build techniques={['Thalasson Summon', 'Flamewyrm Summon', 'Flora Summon', 'Wraithguard Summon']} charms={['Soulweave', 'Eidolon Whisper', 'Deathrattle', 'Soulbinder']} />
                <p><Tip>Soulbinder</Tip> makes your first permanent summon tougher and stronger.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Darkveil Formation', 'Eclipse Burst', 'Void Assault', 'Decoy Clone']} charms={['Soul Corrosion', 'Cursed Link', 'Nightshade Soulplate', 'Shadow Vengeance']} />
                <p><Tip>Eclipse Burst</Tip> slows and instantly detonates Erosion on the target.</p>
              </Tab>
            </Tabs>
          </Tab>

          <Tab label="Omnifex" icon="skills/classes/compass/class-30.webp">
            <Alert type="gold" title="Preview (Season 6)">
              <p>Builds follow the skill descriptions; no top-player data yet.</p>
            </Alert>
            <Tabs>
              <Tab label="Debuff">
                <Build techniques={['Decoy Clone', 'Ravenous Curse', 'Darkveil Formation', 'Triune Salvo']} charms={['Shadow Vengeance', 'Mantra of Blessings', 'Cursed Link', 'Hexecho']} />
                <p><Tip>Hexecho</Tip> raises Effect Hit Rate and ATK whenever a debuff lands.</p>
              </Tab>
              <Tab label="Summoner">
                <Build techniques={['Tideguard Summon', 'Thalasson Summon', 'Flora Summon', 'Flamewyrm Summon']} charms={['Phantomcraft', 'Spiritune', 'Soulbinder', 'Eidolon Whisper']} />
                <p><Tip>Phantomcraft</Tip> summons a Shadeborn whenever a summon kills an enemy.</p>
              </Tab>
              <Tab label="PvP (Horizon pick)">
                <Build techniques={['Darkveil Formation', 'Doom Spiral', 'Eclipse Burst', 'Decoy Clone']} charms={['Hexecho', 'Cursed Link', 'Nightshade Soulplate', 'Shadow Vengeance']} />
                <p><Tip>Doom Spiral</Tip> stacks an undispellable Etch on one target.</p>
              </Tab>
            </Tabs>
          </Tab>
        </Tabs>
      </Part>
      <Part id="overview" title="Overview" desc="Strengths, weaknesses, class path" icon="skills/classes/sage.png">
        <p>In a party of four, a good Sage healer decides whether the team clears a hard dungeon. Solo or against bosses, the Erosion style of Dominator and Prophet deals damage on par with the DPS branches.</p>
        <ProsCons id="pros-cons" title="Strengths and weaknesses">
          <Pro>The only healing class; every team needs one</Pro>
          <Pro>Erosion and <Tip>Decoy Clone</Tip> deal damage that goes through shields and reflects</Pro>
          <Pro>Its own life-saver (<Tip>Shadow Vengeance</Tip>) and ally revive (<Tip>Resurrection</Tip>)</Pro>
          <Con>Erosion damage never crits, so it gains nothing from Crit Rate or Crit DMG</Con>
          <Con>Older classes' heals shrink from Season 3, so heals must be replaced by tier</Con>
          <Con>The summoner style needs summons to survive their full duration, which is hard in hard content</Con>
        </ProsCons>

        <h3 id="path">Class path by season</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Tier</th><th>Class</th><th>Opens</th><th>Built-in bonus</th></tr></thead>
            <tbody>
              <tr><td>I</td><td>Mage</td><td>Game start</td><td>–</td></tr>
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
      <Part id="stats" title="Stats to stack" desc="Mechanics and gear lines to keep" icon="tooltips/item_2206.png">
        <h3 id="healing">How a heal is calculated</h3>
        <p><strong>Heal = (healer's Max HP × Healing Power + flat part) × (1 + Healing Boost)</strong></p>
        <ul>
          <li><strong>Healing Power</strong> is the % on the skill card and depends only on skill quality. The flat part grows with skill level.</li>
          <li>Because heals scale with <strong>your own Max HP</strong>, a healer wants HP: every % of HP is more healing.</li>
          <li><strong>Healing Boost</strong> adds straight in (the class already gives 10–20%). It only softens past +500%, so in practice there is no cap to worry about.</li>
          <li>Flat <strong>Bonus Healing</strong> is divided by the same hidden base as flat Crit Rate; see the season table below.</li>
        </ul>
        <Alert type="red" title="Season 3: older classes' heals shrink">
          <p>A heal's flat part grows on a curve the game picks from the skill's class. From Master rank (Season 3), Class I and II skills share one low curve: at skill level 200, <Tip>Radiant Restoration</Tip> (Class II) keeps only about 20% of its Season 2 flat part. In Season 3, favour Dominator and Prophet heals (<Tip>Rejuvenating Rain</Tip>, <Tip>Radiant Rhythm</Tip>).</p>
          <p>From Paragon (Season 4), dungeons also cut healing: 20% on Nightmare, 55% on Purgatory and Abyss.</p>
        </Alert>
        <Alert type="gold" title="Flat lines, season by season">
          <p>Bonus Healing, Crit Rate and Crit RES without % are turned into a percent by dividing by a hidden base: <strong>real % = number on the line ÷ base</strong>. The base grows with level, Season Levels count as levels, and every rank has its own table:</p>
          <SeasonStats />
          <ul>
            <li><strong>Within a season</strong>, a flat line is strongest right after you promote and weakens from there. Season Levels push the base up fast: after S1's 70 Season Levels it is about 20 times the Lv 100 value.</li>
            <li><strong>A new rank</strong> moves you to a lower table (182,167 at the end of S1, only 44,737 on reaching Champion), so the start of a season is when flat lines are worth most.</li>
            <li>Gear numbers differ from season to season, so do not judge by the raw number: convert it to % at your current level and compare with the % line. % lines are never divided.</li>
          </ul>
        </Alert>

        <h3 id="erosion">Erosion and Dark damage</h3>
        <ul>
          <li><strong>Erosion is a debuff</strong>: the chance to land it = the skill's base chance × (1 + your Effect Hit Rate) / (1 + enemy Effect RES). An Erosion build needs <strong>Effect Hit Rate</strong> (the <Tip>Insight</Tip> charm, gear lines) and gains a lot from <Tip>Ring of Omen</Tip> (lowers enemy Effect RES).</li>
          <li><strong>Erosion damage never crits.</strong> Crit only boosts a spell's direct hit, so an Erosion build puts Crit behind Dark Affinity, ATK and Effect Hit Rate.</li>
          <li>Every Erosion spell is <strong>Dark</strong>, so gather relics for <strong>Dark Affinity</strong>. At Champion, 1,000 Affinity of the right element adds +14.9% damage while 1,000 Elemental Mastery adds only +1.2%.</li>
          <li><Tip>Shadow of Termination</Tip> detonates every Erosion stack on the target; always put it in the last slot so it fires after the stacks are up.</li>
        </ul>

        <h3 id="lines">Gear lines to keep</h3>
        <ul>
          <li><strong>Healer:</strong> HP %, Healing Boost %, DEF %, DMG RES %, Crit RES %.</li>
          <li><strong>Erosion:</strong> ATK %, DMG Boost %, Effect Hit Rate, and <em>Gains X% of Effect Hit as ATK</em> (land debuffs and gain ATK at once).</li>
          <li>Flat lines (Crit Rate, Crit RES, Bonus Healing without %): convert them to % with the table above and keep them only if they beat the % line in the same slot.</li>
        </ul>
      </Part>
      <Part id="sets" title="Season 2 gear sets" desc="Which sets to farm, and where" icon="tooltips/item_2216.png">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Dungeon (opens)</th><th>Set</th><th>2 pieces</th><th>4 pieces</th><th>For</th></tr></thead>
            <tbody>
              <tr><td>Warlord's Rest (day 14)</td><td>Indomitable</td><td>DMG Boost +4%, ATK +20%</td><td>A life-saving shield the first time you take lethal damage</td><td>Erosion</td></tr>
              <tr><td>Cloudcrest Temple (day 27)</td><td>Ephemeral</td><td>DEF +20%, HP +20%</td><td>12% chance to teleport when hit</td><td>Healer</td></tr>
              <tr><td>Celestship (day 53)</td><td>Cold</td><td>Block Rate +8%, HP +20%</td><td>16% chance to freeze the attacker</td><td>Healer</td></tr>
            </tbody>
          </table>
        </div>
        <p>Healers should pick sets with <strong>HP +20%</strong>: tankier and bigger heals at once, since heals scale with Max HP. Ephemeral also helps a backline healer escape divers. Season 1 gear loses its Season Level in Season 2, so switch to Jade gear from Demonseal Gorge right away.</p>
      </Part>
      <Part id="gems" title="Gems" desc="Which gem goes on which piece" icon="tooltips/item_529.png">
        <ul>
          <li><strong>Healer:</strong> <Tip>T10 Amber</Tip> (HP + Healing Boost) on helmet and boots; <Tip>T10 Beryl</Tip> (HP) on armor if you do not need defence yet. Both raise your heals.</li>
          <li><strong>Erosion:</strong> <Tip>T10 Obsidian</Tip> on the main weapon, <Tip>T10 Moonstone</Tip> on armor to be less fragile.</li>
          <li>Season 1 allows 1 socket per piece, Season 2 allows 2. Combining details are in the <Link to="/guides/sword-x-staff-gems">Gems</Link> guide.</li>
        </ul>
      </Part>
      <Part id="fantomons" title="Fantomon" desc="Pets worth using" icon="pets/pandarial.png">
        <ul>
          <li><strong>Erosion:</strong> <Tip>Nyxarchon</Tip> (9 of 16 top Dominators); your AoE spells proc it constantly and lower enemy DEF for the whole team. <Tip>Pandarial</Tip> from day 46 of Season 2, used by 7 of 9 top Prophets.</li>
          <li><strong>Healer:</strong> <Tip>Mandragora</Tip> adds a heal whenever you cast on an ally; <Tip>Aegiswing</Tip> if you keep dying (5 of 16 top Dominators).</li>
          <li><strong><Tip>Herbote</Tip></strong>: self-heals at the start of your turn below 80% HP and can cleanse a debuff, good for a solo healer.</li>
        </ul>
      </Part>
      <Part id="companions" title="Companions" desc="Companion stats to aim for" icon="companions/npc_icon_8439.png">
        <p>A healer favours companions with <strong>Healing Boost, HP % and DMG RES</strong>; several Sage-line companions (Suzu, Suimo, Lillie…) give Healing Boost at Lv 100. The Erosion style favours <strong>DMG Boost and ATK %</strong>.</p>
        <p>See the table and filter by stat on the <Link to="/guides/sword-x-staff-companions">Companions</Link> page.</p>
      </Part>
      </Parts>

      <p className="muted"><small>Data: heal formula, heal curves by season, debuff, Affinity, gem, gear-set and class-tier figures from the game data on Purrwikimania; Meta builds from the Holy Radiance and Jade Tide leaderboards; PvP loadouts from the Purrwikimania community. Updated December 2026.</small></p>
    </>
  );
}
