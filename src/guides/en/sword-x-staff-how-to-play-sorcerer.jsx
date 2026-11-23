import { Alert, Build, Con, Pro, ProsCons, Tab, Tabs, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p><strong>The king of AoE damage, and also the king of dying early if the party has no tank.</strong></p>
      <p>Sorcerer has huge AoE damage and good single-target damage, in exchange for less HP and fewer defensive layers than other classes.</p>
      <ProsCons id="pros-cons" title="Sorcerer strengths & weaknesses">
        <Pro>Very high damage ceiling with Techniques in almost every element except Dark. You will never lack damage to bring enemies down</Pro>
        <Pro>The more tiers you unlock, the more spectacular and fun the AoE builds get. If that is your thing, this class is for you</Pro>
        <Pro>Good area crowd control: Water skills inflict Frozen/Wet, Wind skills knock up or push back, letting you control whole packs</Pro>
        <Con>A squishy class. You could even call it the squishiest in the game, since it has almost no defensive layers</Con>
        <Con>Without Mana Surge or good gear, crit rate sources are very hard to find early on</Con>
        <Con>Many builds need enough techniques of the same element to work (Electro needs Light skills, Tideform needs 5 Water casts), so switching playstyles costs more skills and resources</Con>
      </ProsCons>
      <Alert title="Experiment with builds!">
        <p><strong>Remember this is only a template</strong> for you to adjust to your gear, playstyle, skills and Fantomons.</p>
      </Alert>

      <hr />

      <h2 id="best-stats">Best stats</h2>
      <p>Sorcerer is pure damage, so its stats are simpler than Sage or Knight, which have more to worry about.</p>
      <p>Top priority goes to both <strong>Crit Rate</strong> and <strong>Crit DMG</strong>, with <strong>Elemental Mastery</strong> right behind for even more damage.</p>
      <p>After those 3 stats, <strong>ATK</strong> and <strong>SPD</strong> (both flat and %) are the next targets so your damage keeps up with other classes.</p>
      <p>Finally, do not completely forget <strong>Accuracy</strong> and <strong>Effect Hit Rate</strong>.</p>

      <h3 id="best-stats-detail">In more detail</h3>
      <ul>
        <li><strong>Built-in class bonus:</strong> the Sorcerer line gets Accuracy: +10% (Sorcerer), +15% (Archmage), +20% from Destroyer on. Base stats lean heavily on ATK, the highest of the four lines at every tier.</li>
        <li><strong>Accuracy:</strong> it comes straight off the enemy's Block Rate. The class already gives up to 20%, so you only need more against high-Block enemies.</li>
        <li><strong>Crit Rate or Crit DMG:</strong> average damage = 1 + crit chance × Crit DMG (the bonus part). While your Crit DMG is larger than your crit chance, buy Crit Rate; otherwise buy Crit DMG; they are balanced when the two are about equal. The enemy's Crit RES lowers both, and crit chance caps at 100%.</li>
        <li><strong>Prefer % lines:</strong> flat Crit Rate and ATK lose value fast as you level; percentage lines do not.</li>
        <li><strong>Elemental Mastery</strong> has diminishing returns. Once it is high, Crit and ATK give more.</li>
        <li><strong>Gear lines to keep:</strong> ATK % (up to +40%), Crit Rate % (up to +16%).</li>
      </ul>

      <hr />

      <h2 id="fantomons">Fantomons</h2>
      <p><strong><Tip>Nyxarchon</Tip> is the best in slot (BiS) for every DPS build.</strong> Pull on the pet banner until you can exchange for it.</p>
      <p>The extra charm slot and higher base stats make Mythic Fantomons stronger in most situations.</p>
      <p>Other popular choices are <Tip>Sylvaerie</Tip>, <Tip>Zeioletus</Tip> and <Tip>Kels</Tip> depending on your build.</p>

      <hr />

      <h2 id="companions">Companions</h2>
      <p>Companions give passive stats at certain level milestones, so focus on getting a few companions that directly benefit your class to level 50 first, then level the rest.</p>
      <p><strong>EVERY CLASS benefits from DMG Boost and Reduction</strong> to raise both damage and survivability.</p>
      <p>For Sorcerer, the most important stat is <em>Crit Rate</em>: <Tip>Eiichi</Tip>, <Tip>Freya</Tip>, <Tip>Naira</Tip>, <Tip>Qin</Tip>, <Tip>Reina</Tip>, <Tip>Sylvia</Tip>… there are plenty of companions to choose from.</p>
      <p>The second priority is <em>Accuracy</em>, with companions like <Tip>Akane</Tip>, <Tip>Hermes</Tip>, <Tip>Jiangwang</Tip> and <Tip>Ophelia</Tip>.</p>

      <hr />

      <h2 id="gems">Gems</h2>
      <Alert type="blue" title="Gem tiers">
        <p>I use T10 gems as examples, but <strong>the higher the tier, the better the stats</strong>. Gems go from T1 to T15.</p>
      </Alert>
      <p><Tip>T10 Obsidian</Tip> is good for every class, since everyone needs more damage no matter how they play.</p>
      <p><Tip>T10 Moonstone</Tip> is also popular with every class for extra survivability.</p>
      <p>Sorcerer also benefits a lot from <Tip>T10 Amethyst</Tip> since it gives SPD and Crit Rate.</p>
      <p>Single-stat gems are still good for filling the rest of your gear, <Tip>T10 Ruby</Tip> and <Tip>T10 Citrine</Tip> are the second-best picks for this class.</p>

      <hr />

      <h2 id="about-harmony-builds">About Harmony builds</h2>
      <p>Sorcerer can play single-element builds, but using several elements with <Tip>Elemental Harmony</Tip> gives higher damage in most situations.</p>
      <p>That means treat every build as a reference only, and always swap spells based on rarity and the type of enemy you are fighting to exploit elemental weaknesses.</p>
      <p><strong>You should have at least 2-3 Techniques of different elements.</strong></p>
      <p>One of the best things about Sorcerer is its flexibility and the number of spells / elements you can use, so always experiment with builds!</p>

      <hr />

      <h2 id="builds">Builds</h2>
      <Alert type="blue" title="Build update, November 2026">
        <p>Builds labelled <strong>Meta (top players)</strong> are the exact skills top-ranked players run right now, taken from the leaderboards of the Holy Radiance and Jade Tide servers (data from Purrwikimania). <strong>PvP</strong> builds come from the community’s highest-voted PvP loadouts. The other builds are alternatives for specific situations.</p>
        <p>Classes from tier 6 up have no top players to compare against yet, so their builds are still suggestions based on the skill descriptions.</p>
        <p>Tiers 1–3 (live in season 1) are checked against community loadouts and the few top players still at tier 3.</p>
        <p>Builds labelled <strong>PvP (Horizon pick)</strong> are put together by Horizon for classes with no proven PvP loadout yet, using one rule set: <strong>1 opening technique</strong> (zero initial CD, a pre-battle buff or a gap closer), <strong>the 2 strongest single-target damage techniques</strong>, <strong>1 control or dispel technique</strong>; for charms, <strong>1 life-saver</strong> (a second life or a low-HP shield), <strong>2 damage charms</strong> matching your techniques’ elements, and <strong>1 SPD or defensive charm</strong>. Treat them as a starting point and adjust to your skill levels.</p>
      </Alert>
      <Tabs big>
        <Tab label="Mage" icon="skills/classes/mage.png">
          <p>Early on there are not many builds since you are limited by the spells you have.</p>
          <p><strong>Most people will play an elemental damage build at this stage</strong>, with water being the most popular thanks to <Tip>Water Assault</Tip> and <Tip>Water to Ice</Tip>.</p>
          <Tabs>
            <Tab label="AoE">
              <Build
                techniques={[
                  'Water Assault',
                  "Wind's Delight",
                  'Water Shot',
                  'Fireball',
                ]}
                charms={[
                  'Water to Ice',
                  'Mana Surge',
                  'Unstable Aura',
                  'Elemental Mystery',
                ]}
              />
              <p>A squishy build but with the highest damage in most situations.</p>
              <p>I got very good results using both <Tip>Fireball</Tip> and <Tip>Water Shot</Tip> (I used to use <Tip>Blazing Fire Ring</Tip>).</p>
              <p>The other spells synergize very well with <Tip>Unstable Aura</Tip> since they are all AoE or multi-projectile.</p>
              <p><Tip>Mana Surge</Tip> makes the build deal much more damage, but if you keep dying you can swap it for <Tip>Gale Shield</Tip>.</p>
            </Tab>
            <Tab label="Single target">
              <Build
                techniques={[
                  'Tempest Sphere',
                  "Wind's Delight",
                  'Flame Jet',
                  'Water Shot',
                ]}
                charms={[
                  'Unstable Aura',
                  'Mana Surge',
                  'Elemental Mystery',
                  'Gale Shield',
                ]}
              />
              <p>Single-target damage is very good thanks to the many projectiles and damage instances that can trigger <Tip>Unstable Aura</Tip>.</p>
              <p>Even skills with “reduced” damage when hitting the same target work very well here, since there are so many chances for <Tip>Unstable Aura</Tip> to deal extra damage and make up for it.</p>
              <p><Tip>Water Shot</Tip> can actually be replaced by any spell, single target or multi-projectile, for extra damage.</p>
            </Tab>
            <Tab label="Freeze">
              <Build
                techniques={[
                  'Water Assault',
                  'Water Shot',
                  'Ice Spike',
                ]}
                charms={[
                  'Unstable Aura',
                  'Mana Surge',
                  "Dew's Blessing",
                  'Water to Ice',
                ]}
              />
              <p>Great for freezing bosses (making them lose turns, and once their stamina bar is depleted they take extra damage).</p>
              <p>The last spell depends on the boss, good options are <Tip>Flame Jet</Tip> or any multi-projectile wind spell like <Tip>Tempest Sphere</Tip>.</p>
              <p>We still use <Tip>Unstable Aura</Tip> since at tier 1 it is one of the strongest passives, combined with <Tip>Mana Surge</Tip> to rely less on crit luck.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Tempest Sphere', 'Flame Jet', 'Ice Spike', 'Cyclone']}
                charms={['Mana Surge', 'Elemental Mystery', 'Unstable Aura', 'Gale Shield']}
              />
              <p><Tip>Tempest Sphere</Tip> hits 5 times with Wind from 3–5 grids away, <Tip>Flame Jet</Tip> hits 3 times with Fire, <Tip>Ice Spike</Tip> has a 40% chance to Freeze and <Tip>Cyclone</Tip> knocks the opponent airborne.</p>
              <p><Tip>Gale Shield</Tip> gives a shield before battle (standing in for the life-saver Mage does not have yet), and <Tip>Unstable Aura</Tip> adds Wind damage and can push melee opponents back.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Sorcerer" icon="skills/classes/sorcerer.png">
          <Alert type="red" title="IMPORTANT NOTES">
            <p><strong>Staying alive</strong>: always consider adding <Tip>Void Bubble</Tip> to your build, the best defensive charm unlocked at Tier 2.</p>
            <p><strong>Crit luck</strong>: New dungeons and gear reduce your reliance on crits, so you can consider dropping <Tip>Mana Surge</Tip> depending on your stats.</p>
          </Alert>
          <p><Tip>Elemental Harmony</Tip> is one of the strongest damage charms, and we finally have builds for every element, becoming a true Sorcerer.</p>
          <Tabs>
            <Tab label="Harmony">
              <Build
                techniques={[
                  'Lightning Chain',
                  'Fiery Star Trail',
                  "Wind's Delight",
                  'Water Assault',
                ]}
                charms={[
                  'Elemental Harmony',
                  'Mana Surge',
                  "Wind's Shadow",
                  'Lightning Mystery',
                ]}
              />
              <p>The strongest build for general content, making use of the huge elemental mastery that <Tip>Elemental Harmony</Tip> brings.</p>
              <p>Since there are so many elemental spells, you can tweak this build, as long as you have at least 3 different elements to get that juicy buff.</p>
              <p>If you want more single-target damage, swap to <Tip>Water Shot</Tip>, <Tip>Flame Jet</Tip>, and <Tip>Light of Dawn</Tip>.</p>
              <p><strong>The community’s most-voted Sorcerer variant (15 votes):</strong> the same 4 techniques, with <Tip>Unstable Aura</Tip>, <Tip>Lightning Mystery</Tip>, <Tip>Water to Ice</Tip> and <Tip>Elemental Harmony</Tip> as charms. All 4 elements are present, so <Tip>Elemental Harmony</Tip> reaches its full 4 stacks.</p>
            </Tab>
            <Tab label="Sét">
              <Build
                techniques={[
                  'Lightning Chain',
                  'Flickering Stars',
                  "Wind's Delight",
                  'Light of Dawn',
                ]}
                charms={[
                  'Lightning Mystery',
                  "Wind's Shadow",
                  'Elemental Harmony',
                  'Mana Surge',
                ]}
              />
              <p>One of the best AoE mob-clearing builds in dungeons, and it is becoming my favorite element to play.</p>
              <p>We mix in a spell from another element to make use of <Tip>Elemental Harmony</Tip>, but you can use <Tip>Energy Burst</Tip> if you want to buff your spells even more.</p>
            </Tab>
            <Tab label="Freeze">
              <Build
                techniques={[
                  'Water Assault',
                  'Frosty Nova',
                  'Water Shot',
                  'Ice Spike',
                ]}
                charms={[
                  'Lightning Mystery',
                  'Water to Ice',
                  'Mana Surge',
                  "Dew's Blessing",
                ]}
              />
              <p>A strong build that makes it easy to deplete a boss’s stamina bar and freeze it fairly often.</p>
              <p>Personally I do not like <Tip>Ice Spike</Tip>, so like the other builds, I use a hybrid version.</p>
            </Tab>
            <Tab label="Fire">
              <Build
                techniques={[
                  'Fireball',
                  'Fiery Star Trail',
                  'Blazing Fire Ring',
                  'Flame Jet',
                ]}
                charms={[
                  'Heart of Flame',
                  'Raging Wildfire',
                  'Lightning Mystery',
                  'Mana Surge',
                ]}
              />
              <p><em>Update: It seems <Tip>Flaming Path</Tip> and <Tip>Raging Wildfire</Tip> do not work well together</em>. My guess is you cannot stack multiple “burns” on the same grid, so <Tip>Flaming Path</Tip> always deals very little or no damage.</p>
              <p>We drop it and replace it with <Tip>Mana Surge</Tip> for more crits.</p>
              <p>A good build for AoE content but not great for single target unless you swap Charms.</p>
            </Tab>
            <Tab label="Wind">
              <Build
                techniques={[
                  'Tempest Sphere',
                  "Wind's Delight",
                  'Iron Thorn',
                  'Cyclone',
                ]}
                charms={[
                  'Unstable Aura',
                  "Wind's Shadow",
                  "Wind's Whisper",
                  'Lightning Mystery',
                ]}
              />
              <p><Tip>Unstable Aura</Tip> is still a solid choice for damage with multi-projectile spells, and even better at Tier 2 after unlocking <Tip>Wind's Shadow</Tip>.</p>
              <p>Cinder Ridge has many enemies weak to Wind, so I use this build quite a lot while exploring the map.</p>
            </Tab>
            <Tab label="Single target (community)">
              <Build
                techniques={['Flame Jet', 'Water Assault', 'Light of Dawn', "Wind's Delight"]}
                charms={['Unstable Aura', 'Lightning Mystery', 'Water to Ice', 'Elemental Harmony']}
              />
              <p>The boss version of the community build: <Tip>Water Assault</Tip> hits large bosses several times, <Tip>Flame Jet</Tip> hits 3 times, <Tip>Light of Dawn</Tip> twice as Doom damage and <Tip>Wind's Delight</Tip> in 7 waves. Still 4 elements for <Tip>Elemental Harmony</Tip>.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Energy Burst', 'Tempest Sphere', 'Light of Dawn', 'Ice Spike']}
                charms={['Void Bubble', 'Lightning Mystery', 'Mana Surge', 'Unstable Aura']}
              />
              <p><Tip>Energy Burst</Tip> makes your next damaging technique 50% stronger and more accurate, then <Tip>Tempest Sphere</Tip> (5 hits from range) or <Tip>Light of Dawn</Tip> (2 Doom hits) bursts. <Tip>Ice Spike</Tip> can freeze the opponent.</p>
              <p><Tip>Void Bubble</Tip> gives a shield and Dodge the first time you drop below 50% HP, <Tip>Lightning Mystery</Tip> and <Tip>Mana Surge</Tip> add damage, and <Tip>Unstable Aura</Tip> pushes melee opponents back.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Archmage" icon="skills/classes/archmage.png">
          <Alert type="red" title="IMPORTANT NOTES">
            <p><strong>Staying alive</strong>: always consider adding <Tip>Void Bubble</Tip>, <Tip>Frost Guard</Tip> and/or <Tip>Repelling Wind</Tip> to your build, great defensive tools.</p>
            <p><strong>Cooldown reduction</strong>: <Tip>Rapid Cast</Tip> lets you cast spells faster at the start of battle. Even though it only works once, it is the best charm at this tier, and it also gives elemental mastery.</p>
          </Alert>
          <p>New AoE spells to sweep enemies along the way, plus a few (much needed) single-target spells for some elements.</p>
          <p>In general for single-element builds: <strong>Lightning &gt; Fire &gt; Ice = Wind</strong>.</p>
          <p>Even so, the Harmony build is still the strongest if you have a good <Tip>Elemental Harmony</Tip> charm.</p>
          <Tabs>
            <Tab label="Meta (top players)">
              <Build
                techniques={['Divine Wrath', 'Meteoric Flames', "Wind's Delight", 'Aqua Vortex']}
                charms={['Rapid Cast', 'Radiant Sear', 'Elemental Harmony', 'Mana Surge']}
              />
              <p><strong>The set run by both tier 3 Archmages in the Jade Tide top 100</strong>, and also the community’s "Purr's Recommendation" build (which uses <Tip>Water Assault</Tip> instead of <Tip>Aqua Vortex</Tip>).</p>
              <p>4 different elements (Light, Fire, Wind, Water) give <Tip>Elemental Harmony</Tip> its full 4 stacks. <Tip>Rapid Cast</Tip> cuts cooldowns before battle and <Tip>Radiant Sear</Tip> adds Light hits that can Blind. <strong>Pet: <Tip>Nyxarchon</Tip></strong>.</p>
            </Tab>
            <Tab label="Maximum damage (64 votes)">
              <Build
                techniques={['Fire Blast', 'Meteoric Flames', "Wind's Delight", 'Divine Wrath']}
                charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Mana Surge']}
              />
              <p><strong>The most-voted loadout on Purrwikimania (64 votes).</strong> Use it for Crucible, Guild Conquest and anything that wants maximum damage.</p>
              <p><Tip>Fire Blast</Tip> has no cast time and hits hard, while <Tip>Wind's Delight</Tip> and <Tip>Divine Wrath</Tip> hit many times and keep on-hit charms firing. <Tip>Lightning Mystery</Tip> is a budget <Tip>Radiant Sear</Tip> that still delivers damage.</p>
              <p>If you solo Guild Conquest, swap <Tip>Mana Surge</Tip> for <Tip>Void Bubble</Tip> for an extra shield.</p>
            </Tab>
            <Tab label="Harmony">
              <Build
                techniques={[
                  'Lightning Chain',
                  'Meteoric Flames',
                  'Howling Hurricane',
                  'Aqua Vortex',
                ]}
                charms={[
                  'Elemental Harmony',
                  'Rapid Cast',
                  'Radiant Sear',
                  'Lightning Mystery',
                ]}
              />
              <p><strong>The best AoE build in the game</strong>, using all the new spells unlocked at Tier 3.</p>
              <p><Tip>Aqua Vortex</Tip> does not deal very high damage, but the extra damage from knockback is decent and makes up for it.</p>
              <p>Even though the skills have long cooldowns, this is still the best set for AoE content.</p>
              <hr />
              <p><strong>For single-target content</strong></p>
              <p>I swap <Tip>Lightning Chain</Tip> for <Tip>Fire Blast</Tip>, since it gives much higher single-target damage.</p>
              <p>Against large targets and bosses, I add <Tip>Divine Wrath</Tip>, which spell to replace is up to you.</p>
              <ul>
                <li>If you want 4 different elements for <Tip>Elemental Harmony</Tip>, replace <Tip>Meteoric Flames</Tip></li>
                <li>If you only need 3 elements, I would replace <Tip>Howling Hurricane</Tip> or <Tip>Aqua Vortex</Tip> depending on what the enemies resist</li>
              </ul>
              <hr />
              <p><strong>Nuke version</strong></p>
              <p>No spammable skill (drop <Tip>Lightning Chain</Tip> and/or <Tip>Fire Blast</Tip>), using only big AoE spells.</p>
              <p><Tip>Meteoric Flames</Tip>, <Tip>Howling Hurricane</Tip>, <Tip>Aqua Vortex</Tip> and <Tip>Divine Wrath</Tip> all at once.</p>
              <p>A spectacular option, but it usually deals less damage than having a no-cooldown spell for mob clearing / extra damage.</p>
            </Tab>
            <Tab label="Sét">
              <Build
                techniques={[
                  'Divine Wrath',
                  'Flickering Stars',
                  'Light of Dawn',
                  'Lightning Chain',
                ]}
                charms={[
                  'Lightning Mystery',
                  'Radiant Sear',
                  'Incarnation of Light',
                  'Rapid Cast',
                ]}
              />
              <p><Tip>Divine Wrath</Tip> becomes our strongest spell, despite its long cooldown.</p>
              <p><Tip>Radiant Sear</Tip> is also a great spell, since it has a 50% base chance to trigger with ANY element / technique, making it the best passive damage charm at Tier 3.</p>
            </Tab>
            <Tab label="Freeze">
              <Build
                techniques={[
                  'Water Assault',
                  'Frosty Nova',
                  'Water Shot',
                  'Aqua Vortex',
                ]}
                charms={[
                  'Radiant Sear',
                  'Water to Ice',
                  'Rapid Cast',
                  "Dew's Blessing",
                ]}
              />
              <p>A strong build that makes it easy to deplete a boss’s stamina bar and freeze it fairly often.</p>
              <p>We finally replace <Tip>Ice Spike</Tip> with a newer (and stronger) spell, <Tip>Aqua Vortex</Tip>.</p>
            </Tab>
            <Tab label="Fire">
              <Build
                techniques={[
                  'Meteoric Flames',
                  'Fiery Star Trail',
                  'Fireball',
                  'Fire Blast',
                ]}
                charms={[
                  'Heart of Flame',
                  'Raging Wildfire',
                  'Mana Surge',
                  'Rapid Cast',
                ]}
              />
              <p><Tip>Fire Blast</Tip> becomes the main spam spell and… wow is it strong. The strongest single-target spell in the game <strong>among Sorcerer’s no-cooldown techniques</strong>.</p>
              <p>The only other change is adding <Tip>Meteoric Flames</Tip>, our new main damage skill.</p>
              <p>Since most fire spells are AoE / single-hit, we can drop <Tip>Radiant Sear</Tip> and swap to <Tip>Mana Surge</Tip> for more spell crits (or a defensive charm).</p>
              <hr />
              <p><Tip>Fireball</Tip> can be replaced depending on content with <Tip>Flame Jet</Tip> for higher single-target damage, at the cost of standing close to enemies, so adjust your charms accordingly.</p>
            </Tab>
            <Tab label="Wind">
              <Build
                techniques={[
                  'Howling Hurricane',
                  "Wind's Delight",
                  'Tempest Sphere',
                  'Cyclone',
                ]}
                charms={[
                  'Radiant Sear',
                  "Wind's Shadow",
                  "Wind's Whisper",
                  'Rapid Cast',
                ]}
              />
              <p><Tip>Unstable Aura</Tip> is finally replaced after a long time, since <Tip>Radiant Sear</Tip> triggers more often and is generally more useful, with higher damage.</p>
              <p><Tip>Iron Thorn</Tip> is also out, and we get a shiny new and strongest toy: <Tip>Howling Hurricane</Tip>. Despite its long cooldown, the damage is still great.</p>
              <hr />
              <p>What about <Tip>Repelling Wind</Tip>? Great for PvP, great when playing solo. <em>I would never use it in multiplayer content</em> since its damage is not high.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Fire Blast', 'Divine Wrath', 'Meteoric Flames', 'Howling Hurricane']}
                charms={['Rapid Cast', 'Radiant Sear', 'Lightning Mystery', 'Void Bubble']}
              />
              <p>The PvP version of the 64-vote build: <Tip>Fire Blast</Tip> hits instantly from range, <Tip>Divine Wrath</Tip> and <Tip>Meteoric Flames</Tip> burst, and <Tip>Howling Hurricane</Tip> (5 Wind hits) knocks the opponent airborne so you keep your distance.</p>
              <p><Tip>Void Bubble</Tip> replaces <Tip>Mana Surge</Tip> for a shield and Dodge below 50% HP. <Tip>Radiant Sear</Tip> can Blind, making the opponent miss.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Destroyer" icon="skills/classes/destroyer.png">
          <Alert type="red" title="IMPORTANT NOTES">
            <p><strong>Staying alive</strong>: always consider adding a defensive layer when needed: <Tip>Void Bubble</Tip>, <Tip>Repelling Wind</Tip>, <Tip>Frost Guard</Tip> or <Tip>Overload Protection</Tip></p>
            <p><strong>Crit luck</strong>: New dungeons and gear reduce your reliance on crits, so you can consider dropping <Tip>Mana Surge</Tip> and <Tip>Explosive Spirit</Tip> depending on your stats.</p>
          </Alert>
          <p>Tier 4 is… a bit bland, but still an upgrade over the previous sets.</p>
          <p>Quick summary: Harmony builds got slightly weaker, making room for hybrid builds (usually 2 elements), while single-element builds became quite good for solo play.</p>
          <p>Finally, one of the best spells unlocked at this tier is a buff rather than a damage technique. <Tip>Formation Breaker</Tip> is good solo and <strong>extremely popular</strong> in group content.</p>
          <Tabs>
            <Tab label="Meta (top players)">
              <Build
                techniques={['Formation Breaker', 'Divine Wrath', 'Thunder of Judgment', "Wind's Delight"]}
                charms={['Rapid Cast', 'Radiant Sear', 'Mana Surge', 'Incarnation of Light']}
              />
              <p><strong>The most common build among top Destroyers.</strong> <Tip>Formation Breaker</Tip> is in 19 of 27 top Jade Tide Destroyers, <Tip>Divine Wrath</Tip> in 18, <Tip>Thunder of Judgment</Tip> in 16, and 25 of 27 run <Tip>Rapid Cast</Tip>.</p>
              <p>Compared with the old single-target build, <Tip>Wind's Delight</Tip> (7 waves of wind blades) replaces <Tip>Meteoric Flames</Tip>, and <Tip>Incarnation of Light</Tip> (more Light damage) replaces <Tip>Elemental Harmony</Tip>.</p>
              <p>Variants: <Tip>Lightning Mystery</Tip> instead of <Tip>Mana Surge</Tip>, or <Tip>Starlight Burst</Tip> instead of <Tip>Wind's Delight</Tip> when you need more AoE Light damage. <strong>Recommended pet: <Tip>Nyxarchon</Tip></strong> (22 of 27 use it).</p>
            </Tab>
            <Tab label="Fire">
              <Build
                techniques={[
                  'Fireball',
                  'Fiery Star Trail',
                  'Meteoric Flames',
                  'Blazing Fire Ring',
                ]}
                charms={[
                  'Explosive Spirit',
                  'Fiery Burst',
                  'Raging Wildfire',
                  'Fiery Rejuvenation',
                ]}
              />
              <p>I cannot stress enough how strong fire has become in long fights and AoE content with many enemies.</p>
              <p><Tip>Fiery Burst</Tip> becomes the main damage charm, which means crit rate is very important.</p>
              <p>If you are lucky enough to have good gear, you can swap <Tip>Explosive Spirit</Tip> for <Tip>Radiant Sear</Tip>, <Tip>Rapid Cast</Tip> or a defensive tool.</p>
            </Tab>
            <Tab label="Sét">
              <Build
                techniques={[
                  'Flickering Stars',
                  'Starlight Burst',
                  'Thunder of Judgment',
                  'Divine Wrath',
                ]}
                charms={[
                  'Rapid Cast',
                  'Radiant Sear',
                  'Lightning Mystery',
                  'Incarnation of Light',
                ]}
              />
              <p>Good for both solo play and AoE mob clearing.</p>
              <p>Both newly unlocked spells are quite strong and are the core spells of the hybrid build, <Tip>Starlight Burst</Tip> for AoE and <Tip>Thunder of Judgment</Tip> for single-target damage.</p>
            </Tab>
            <Tab label="Freeze">
              <Build
                techniques={[
                  'Aqua Vortex',
                  'Water Assault',
                  'Flowing Doom',
                  'Frosty Nova',
                ]}
                charms={[
                  'Rapid Cast',
                  'Water to Ice',
                  'Shattering Ice',
                  "Dew's Blessing",
                ]}
              />
              <p>Not great for single-target content, <strong>but amazing in AoE and stages with lots of adds</strong>, where you can trigger <Tip>Shattering Ice</Tip> constantly.</p>
              <p>The only other change from earlier tiers is the addition of <Tip>Flowing Doom</Tip>, a new technique that is basically an upgraded <Tip>Water Assault</Tip> (about time lmao).</p>
              <p>Personally I find <Tip>Radiant Sear</Tip> better than <Tip>Water to Ice</Tip>, but I like themed single-element builds, so which one you use is up to you.</p>
            </Tab>
            <Tab label="Wind">
              <Build
                techniques={[
                  'Tempest Sphere',
                  'Wind Blade Spiral',
                  "Wind's Delight",
                  'Howling Hurricane',
                ]}
                charms={[
                  'Cyclone Lament',
                  'Repelling Wind',
                  "Wind's Shadow",
                  'Unstable Aura',
                ]}
              />
              <p>Wind improves massively over Tier 3 thanks to new charms and techniques focused on Laceration, <strong>a new effect that deals damage when enemies move</strong>.</p>
              <p>For charms I use three offensive ones, you can replace one with <Tip>Wind's Shadow</Tip> for more wind affinity, or drop <Tip>Repelling Wind</Tip> if the boss is immune to knockback to take <Tip>Radiant Sear</Tip> or another defensive tool.</p>
            </Tab>
            <Tab label="PvP Arena (Wind)">
              <Build
                techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]}
                charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Overload Protection']}
              />
              <p><strong>The highest-voted PvP build of any class.</strong> It revolves around the Laceration debuff: <Tip>Cyclone Lament</Tip> boosts Wind damage and has a 35% chance to inflict Laceration on every Wind technique hit, so the three multi-hit Wind techniques keep spreading it.</p>
              <p><Tip>Overload Protection</Tip> grants a shield whenever you lose more than 15% HP in one turn. It can be swapped for <Tip>Void Bubble</Tip>, <Tip>Repelling Wind</Tip> (against melee without a pull) or <Tip>Wind's Shadow</Tip>.</p>
            </Tab>
            <Tab label="PvP 4v4">
              <Build
                techniques={['Formation Breaker', 'Wind Blade Spiral', 'Howling Hurricane', "Wind's Delight"]}
                charms={['Rapid Cast', 'Cyclone Lament', "Wind's Shadow", 'Unstable Aura']}
              />
              <p><strong>The 4v4/2v2 version of the Wind build</strong>, close to what the rank 3 Destroyer on Jade Tide runs. <Tip>Formation Breaker</Tip> raises ATK for allies within 3 grids and can advance their action bar.</p>
              <p><Tip>Unstable Aura</Tip> and <Tip>Howling Hurricane</Tip> knock enemies back and airborne, and every knock triggers Laceration. <Tip>Wind's Shadow</Tip> can delay the opponent’s turn.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Magister" icon="skills/classes/magister.png">
          <p>Magister builds a whole playstyle around <strong>Electro and Thunder Strike</strong>, while unlocking more skills for all four elements.</p>
          <p><Tip>Thunderbolt Mark</Tip> has a 65% Base Chance to inflict Electro whenever a Light technique hits. When a target with Electro takes more Light damage, Electro is removed to deal an extra instance of Light damage that spreads to nearby enemies.</p>
          <p><Tip>Thunder Judgment</Tip> even punishes enemy turns: whenever an enemy within 5 grids uses a technique, there is a 30% chance to strike with Thunder Strike, rising to <strong>90%</strong> if they have Electro or Wet.</p>
          <p><Tip>Light Burst</Tip> is the main new technique for this style: it hits 1 target then spreads to up to 2 more enemies, each enemy hit once.</p>
          <Alert type="red" title="Important notes">
            <p><strong>Only use Light techniques</strong> in the Electro build: <Tip>Thunderbolt Mark</Tip> only inflicts Electro from Light damage.</p>
            <p><Tip>Divine Wrath</Tip> hits up to 16 random times, so even though damage per hit decreases, it is the best skill for spreading Electro over many enemies.</p>
            <p><Tip>Frostsoul Ward</Tip> inflicts Wet on your attackers, which also raises <Tip>Thunder Judgment</Tip>’s chance to 90%. Consider it if you get hit a lot.</p>
          </Alert>
          <Tabs>
            <Tab label="Meta (top players)">
              <Build
                techniques={['Formation Breaker', 'Divine Wrath', 'Meteoric Flames', 'Thunder of Judgment']}
                charms={['Rapid Cast', 'Radiant Sear', 'Fiery Burst', 'Lightning Mystery']}
              />
              <p><strong>Top Magisters still play the Destroyer core</strong>: <Tip>Formation Breaker</Tip> is in 11 of 12 top Holy Radiance Magisters, <Tip>Rapid Cast</Tip> and <Tip>Radiant Sear</Tip> in 9 of 12. This is the rank 4 Magister’s set.</p>
              <p><Tip>Meteoric Flames</Tip> inflicts Burn, <Tip>Fiery Burst</Tip> adds Fire damage around the target on every Fire crit, and <Tip>Lightning Mystery</Tip> boosts <Tip>Divine Wrath</Tip> and <Tip>Thunder of Judgment</Tip>.</p>
              <p>The rank 5 player’s variant takes <Tip>Elemental Harmony</Tip> and <Tip>Incarnation of Light</Tip> instead of <Tip>Fiery Burst</Tip> and <Tip>Lightning Mystery</Tip>. <strong>Recommended pet: <Tip>Pandarial</Tip></strong> (10 of 12 use it).</p>
            </Tab>
            <Tab label="Wind meta">
              <Build
                techniques={['Formation Breaker', 'Storm Rhapsody', 'Wind Blade Spiral', "Wind's Delight"]}
                charms={['Rapid Cast', 'Radiant Sear', 'Cyclone Lament', 'Unstable Aura']}
              />
              <p>The Wind Laceration style from top players. <Tip>Storm Rhapsody</Tip> is Magister’s new Wind technique: 3 hits within 3 grids of the chosen grid, and it can knock enemies toward the middle.</p>
              <p><Tip>Cyclone Lament</Tip> inflicts Laceration from every Wind hit. The rank 7 player runs <Tip>Howling Hurricane</Tip> instead of <Tip>Wind's Delight</Tip> and <Tip>Lightning Mystery</Tip> instead of <Tip>Unstable Aura</Tip>.</p>
            </Tab>
            <Tab label="Electro">
              <Build
                techniques={['Light Burst', 'Starlight Burst', 'Thunder of Judgment', 'Divine Wrath']}
                charms={['Thunderbolt Mark', 'Thunder Judgment', 'Radiant Sear', 'Rapid Cast']}
              />
              <p><strong>Magister’s own Electro style</strong>, not seen among top players yet. All 4 techniques are Light: <Tip>Divine Wrath</Tip> and <Tip>Starlight Burst</Tip> spread Electro over an area, <Tip>Light Burst</Tip> and <Tip>Thunder of Judgment</Tip> detonate it.</p>
              <p><Tip>Radiant Sear</Tip> has a 50% chance to add 1 Light hit on every hit (another chance to inflict Electro), while <Tip>Rapid Cast</Tip> reduces cooldowns before battle so your first rotation comes faster.</p>
            </Tab>
            <Tab label="PvP 1v1">
              <Build
                techniques={['Formation Breaker', 'Wind Blade Spiral', 'Storm Rhapsody', 'Thunder of Judgment']}
                charms={['Radiant Warp', 'Vital Rhythm', 'Overload Protection', 'Rapid Cast']}
              />
              <p><strong>Magister’s highest-voted PvP build</strong>, good in 1v1 as well as 2v2 and 4v4 thanks to the AoE of <Tip>Wind Blade Spiral</Tip> and <Tip>Storm Rhapsody</Tip>.</p>
              <p><Tip>Radiant Warp</Tip> raises DMG RES and has a 50% chance to teleport away when hit, and <Tip>Overload Protection</Tip> adds shields to keep HP above 30%, so <Tip>Vital Rhythm</Tip> reaches its 5 stacks. If you are tanky enough, swap <Tip>Overload Protection</Tip> for <Tip>Cyclone Lament</Tip>.</p>
              <p>If you already have <Tip>Pandarial</Tip> cutting opening cooldowns, you can drop <Tip>Rapid Cast</Tip> for another charm.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Arcanarch" icon="skills/classes/arcanarch.png">
          <p>Arcanarch has three clear directions: <strong>Water Tideform</strong>, <strong>Fire Burn</strong> and <strong>Wind knock-up</strong>.</p>
          <p>The highlight is the <Tip>Riptide</Tip> charm: after 5 Water technique casts, you enter Tideform for 2 turns, gaining damage, and every cast has a 30% chance to refresh its cooldown so you can use it again (up to 2 times per turn).</p>
          <p>On the Fire side, <Tip>Blackflame Scorch</Tip> burns grids in an area, then <Tip>Flare Eruption</Tip> absorbs every Burn within 3 grids, each Burn adding 10% damage (up to 100%). The Wind side has <Tip>Riftwind Wheel</Tip> (4 hits, knock-up) combined with <Tip>Rupture Storm</Tip>.</p>
          <Alert type="red" title="Important notes">
            <p><Tip>Surging Tide</Tip> starts at 0% and only gains 5% for each Water skill you equip, so it is only worth using when your build has many Water skills.</p>
            <p><Tip>Frigid Spike</Tip> has Zero Initial CD and can inflict Frozen, so put it first in your skill order to lock enemies down on turn one.</p>
            <p><Tip>Overload Protection</Tip> creates a shield whenever you lose more than 15% Max HP in one turn, perfect for a paper-thin caster.</p>
          </Alert>
          <Tabs>
            <Tab label="Water Tideform">
              <Build
                techniques={['Tideburst', 'Frost Thorn', 'Frigid Spike', 'Judgment Thunder']}
                charms={['Radiant Warp', 'Overload Protection', 'Surging Tide', 'Riptide']}
              />
              <p>Three Water techniques to quickly reach 5 casts for <Tip>Riptide</Tip>, while <Tip>Judgment Thunder</Tip> (9 random Light hits) adds area damage.</p>
              <p><Tip>Tideburst</Tip> inflicts Wet, and <Tip>Frost Thorn</Tip> and <Tip>Frigid Spike</Tip> can inflict Frozen, so the build both deals damage and controls well.</p>
            </Tab>
            <Tab label="Fire Burn">
              <Build
                techniques={['Blackflame Scorch', 'Flare Eruption', 'Crimson Whirl', 'Blast Spirit']}
                charms={['Pyre of Souls', 'Ember Flare', 'Omnirune Sigil', 'Rapid Cast']}
              />
              <p><Tip>Blackflame Scorch</Tip> burns the ground first, then <Tip>Flare Eruption</Tip> absorbs the Burn to deal Doom DMG. <Tip>Pyre of Souls</Tip> raises Blast Spirit damage over time, and <Tip>Ember Flare</Tip> can place an extra Blast Spirit whenever you kill an enemy.</p>
              <p><Tip>Omnirune Sigil</Tip> creates Runes based on the technique’s element, with Fire Runes raising Crit DMG.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Formation Breaker', 'Riftwind Wheel', 'Wind Blade Spiral', 'Storm Rhapsody']}
                charms={['Rupture Storm', 'Cyclone Lament', 'Radiant Warp', 'Overload Protection']}
              />
              <p>The next step of the Destroyer and Magister Wind PvP builds. <Tip>Riftwind Wheel</Tip> hits 4 times with Wind and knocks airborne; <Tip>Rupture Storm</Tip> triggers Laceration whenever the opponent goes airborne, on top of the Laceration from <Tip>Cyclone Lament</Tip> and <Tip>Wind Blade Spiral</Tip>.</p>
              <p><Tip>Radiant Warp</Tip> teleports you away when hit and <Tip>Overload Protection</Tip> shields you after big HP losses in one turn.</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Thaumaturge" icon="skills/classes/compass/class-25.webp">
          <p>Thaumaturge is the tier of <strong>multi-hit area Light</strong>, while also making Fire Burn stronger and longer-lasting.</p>
          <p><Tip>Lightning Grid</Tip> drops 8 lightning orbs in a 3×5 area, each spreading to one more enemy. <Tip>Void Lightwave</Tip> sweeps a whole 1×7 row. Together with <Tip>Judgment Thunder</Tip>, every rotation has a huge number of hits, perfect for charms that trigger per hit.</p>
          <p>On the Fire side, <Tip>Ravaging Flame</Tip> has a 40% chance to burn the ground in a 3-grid area around you, <Tip>Scorching Resonance</Tip> raises Fire Affinity based on the number of burning grids, and <Tip>Phoenix Rise</Tip> helps you survive and turns Burn into a shield.</p>
          <Alert type="red" title="Important notes">
            <p><Tip>Formation Breaker</Tip> deals no damage but raises ATK for allies within 3 grids and can speed up their turns. It is a strong skill in a team.</p>
            <p><Tip>Glare Fusion</Tip> stores Energy from Light techniques and releases it on the 4th, so the more Light techniques in your build, the better it works.</p>
            <p><Tip>Gale Scar</Tip> has a 50% chance to add 1 Wind hit <strong>every time</strong> a technique hits, regardless of element, so it is very strong with multi-hit techniques.</p>
          </Alert>
          <Tabs>
            <Tab label="Light">
              <Build
                techniques={['Formation Breaker', 'Judgment Thunder', 'Void Lightwave', 'Lightning Grid']}
                charms={['Radiant Sear', 'Thunderbolt Mark', 'Glare Fusion', 'Gale Scar']}
              />
              <p><Tip>Radiant Sear</Tip> and <Tip>Gale Scar</Tip> each have a 50% chance to add damage on every hit, multiplied by the huge hit counts of <Tip>Lightning Grid</Tip> and <Tip>Judgment Thunder</Tip>.</p>
              <p>If you play solo, you can swap <Tip>Formation Breaker</Tip> for <Tip>Divine Wrath</Tip> for more damage.</p>
            </Tab>
            <Tab label="Fire Burn">
              <Build
                techniques={['Ravaging Flame', 'Blackflame Scorch', 'Flare Eruption', 'Blast Spirit']}
                charms={['Scorching Resonance', 'Phoenix Rise', 'Ember Flare', 'Pyre of Souls']}
              />
              <p>Keep as many burning grids around you as possible so <Tip>Scorching Resonance</Tip> maxes out, then use <Tip>Flare Eruption</Tip> as the finisher.</p>
              <p>Note that <Tip>Flare Eruption</Tip> absorbs (removes) Burn, so use it after you have made use of the Burn for <Tip>Scorching Resonance</Tip>.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Formation Breaker', 'Backdraft Strike', 'Gale Plume', 'Riftwind Wheel']}
                charms={['Phoenix Rise', 'Gale Scar', 'Void Gale', 'Cyclone Lament']}
              />
              <p><Tip>Backdraft Strike</Tip> hits one target 3 times with Wind and steps you back 1 grid if they are close, perfect for kiting. <Tip>Gale Plume</Tip> hits 6 times with an 80% Laceration chance and <Tip>Riftwind Wheel</Tip> knocks airborne.</p>
              <p><Tip>Phoenix Rise</Tip> is your second life, <Tip>Gale Scar</Tip> adds Wind hits that can Cripple, and <Tip>Void Gale</Tip> raises Wind Affinity and can knock back (each knock triggers Laceration).</p>
            </Tab>
          </Tabs>
        </Tab>
        <Tab label="Entropist" icon="skills/classes/compass/class-29.webp">
          <Alert type="red" title="Class not released yet">
            <p>Entropist is this line’s tier 8 class and is <strong>not in the current version yet</strong>. Skill data comes from the game files and may change at launch. The build below is only a preview.</p>
          </Alert>
          <p>Entropist focuses on <strong>Water control with Rimebound</strong> and <strong>long-lasting Fire Burn</strong>.</p>
          <p><Tip>Frostflow Pact</Tip> applies 1 Rime Mark stack every time a Water technique hits, and at 4 stacks guarantees Rimebound. <Tip>Rime Shackle</Tip> and <Tip>Frost Undertow</Tip> also have a chance to inflict Rimebound directly.</p>
          <p><Tip>Fluidshift</Tip> reduces damage taken and stores part of the damage enemies deal to convert into Marks, stronger the more Water techniques you equip.</p>
          <p>On the Fire side, <Tip>Cinder Dominion</Tip> extends Burn by 2 turns and explodes when Burn expires, and <Tip>Flameward</Tip> reduces damage taken based on the number of burning grids around you.</p>
          <Tabs>
            <Tab label="Water Rimebound">
              <Build
                techniques={['Tideburst', 'Frostfall Assault', 'Rime Shackle', 'Frost Shatter']}
                charms={['Riptide', 'Frost Undertow', 'Fluidshift', 'Frostflow Pact']}
              />
              <p>Every technique is Water, so <Tip>Riptide</Tip> enters Tideform very quickly and <Tip>Fluidshift</Tip> has its highest storage rate.</p>
            </Tab>
            <Tab label="Fire Burn">
              <Build
                techniques={['Emberfall Inferno', 'Ashfall Inferno', 'Blackflame Scorch', 'Flare Eruption']}
                charms={['Cinder Dominion', 'Flameward', 'Scorching Resonance', 'Phoenix Rise']}
              />
              <p><Tip>Emberfall Inferno</Tip> deals extra damage for each burning grid in range, and <Tip>Ashfall Inferno</Tip> is 5% stronger for each burning grid around the target. Burn the ground with <Tip>Blackflame Scorch</Tip> first.</p>
            </Tab>
            <Tab label="PvP (Horizon pick)">
              <Build
                techniques={['Formation Breaker', 'Wayward Gale', 'Backdraft Strike', 'Gale Plume']}
                charms={['Phoenix Rise', 'Banishing Wind', 'Eclipse Pursuit', 'Gale Scar']}
              />
              <p>A kiting build: <Tip>Wayward Gale</Tip> hits from 3–5 grids and inflicts Laceration, <Tip>Backdraft Strike</Tip> hits then retreats, and <Tip>Gale Plume</Tip> spreads Laceration.</p>
              <p>The charms punish anyone who closes in: <Tip>Banishing Wind</Tip> knocks back nearby enemies whenever you lose more than 10% HP, and <Tip>Eclipse Pursuit</Tip> deals Light damage whenever the opponent moves. <Tip>Phoenix Rise</Tip> is your second life.</p>
            </Tab>
          </Tabs>
        </Tab>
      </Tabs>
    </>
  );
}
