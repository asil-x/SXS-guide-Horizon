import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const QUALITY = [
  ['Mythic', 'Nyxarchon, Hexitty', 'Aegiswing', 'Pandarial, Prismora', '120', '100%'],
  ['Legendary', 'Zeioletus, Kels, Mumpkin', 'Terragon, Armopi, Cabbage Dog, Luminarch Steed', 'Sylvaerie, Herbote', '60', '92%'],
  ['Epic', 'Falko', 'Boaro', 'Mandragora, Chomusuke', '30', '83%'],
];

const CURVE = [
  [50, '1,167', '233', '186'],
  [80, '3,655', '731', '584'],
  [100, '6,746', '1,349', '1,079'],
  [120, '15,454', '3,090', '2,472'],
  [150, '38,242', '7,648', '6,118'],
  [200, '157,182', '31,436', '25,149'],
];

const MATERIALIZE = [
  ['First turn', 'Nyxarchon (starts at 990/1000), Hexitty (bar is only 400, but it stays for just 3 turns)'],
  ['~2 turns', 'Pandarial, Prismora'],
  ['~4 turns', 'Aegiswing, Mumpkin'],
  ['~5 turns', 'Boaro, Terragon, Armopi, Luminarch Steed'],
  ['~7 turns', 'Zeioletus, Sylvaerie'],
  ['~8 turns', 'Falko, Kels, Herbote, Cabbage Dog'],
  ['~10 turns', 'Mandragora'],
];

export default function Page() {
  return (
    <>
      <p>Fantomons do two jobs. First, <strong>every one you own adds stats</strong> to your character, even the ones sitting in storage. Second, <strong>one of them follows you into battle</strong> and fires its support skill. Most players only look at the second part, but the stats are what keep growing season after season: a level-150 pet has almost 6 times the ATK it had at level 100.</p>
      <p>Full skill text for every pet is in the <Link to="/db/fantomons">Fantomon database</Link>.</p>

      <Alert type="gold" title="Short version">
        <ul>
          <li>Season 1 through day 45 of Season 2: Duelist and Sorcerer run <Tip>Nyxarchon</Tip>, Knight runs <Tip>Aegiswing</Tip>.</li>
          <li>From day 46 of Season 2: <Tip>Pandarial</Tip> is the default pick for nearly every class.</li>
          <li>Put Aptitude into your 4 deployed pets, main slot first. Keep the 4 at the same level.</li>
          <li>Shards spent on pet skills are never wasted: from Season 4 they also count toward Synchro.</li>
        </ul>
      </Alert>

      <hr />

      <h2 id="obtaining">Getting Fantomons</h2>
      <ul>
        <li><strong>The tree in your home</strong> (opens at level 50): base rate 0.8% for SSR, 5% for SR. Every 10 pulls give at least 1 <Tip>Summon Crystal</Tip>.</li>
        <li><strong>Crystal shop:</strong> 60 <Tip>Summon Crystal</Tip> buy a Mythic, and only <Tip>Aegiswing</Tip> and <Tip>Nyxarchon</Tip> are on offer. Skip the weekly random SSR for 18 crystals and save for a Mythic.</li>
        <li><strong>Arena shop:</strong> the only place that sells <Tip>Kels</Tip>.</li>
        <li><strong>Day-46 events each season:</strong> <Tip>Pandarial</Tip> (Season 2), <Tip>Prismora</Tip> (Season 3), Hexitty (Season 4).</li>
      </ul>
      <p>Pets are summoned with shards. A pet's quality is fixed and decides three things: how many shards it needs, how strong its Aptitude tree is, and how high its Synchro can go later.</p>
      <table className="data-table">
        <thead>
          <tr><th>Quality</th><th>DPS</th><th>Tank</th><th>Support</th><th>Shards to summon</th><th>Aptitude vs Mythic</th></tr>
        </thead>
        <tbody>
          {QUALITY.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h2 id="stats">How pet stats reach your character</h2>
      <p>Your character gets a share of each pet's HP, ATK, DEF and SPD, depending on its slot:</p>
      <table className="data-table">
        <thead>
          <tr><th>Slot</th><th>Share you get</th></tr>
        </thead>
        <tbody>
          <tr><td>Main (1 slot)</td><td>100%</td></tr>
          <tr><td>Sub (3 slots)</td><td>50% each</td></tr>
          <tr><td>Not deployed</td><td>20% each</td></tr>
        </tbody>
      </table>
      <p>The four deployed pets already give 250% between them, and every pet in storage adds another 20%. So <strong>collecting more pets is also a stat upgrade</strong>, even pets you never take into battle.</p>
      <p>The pet that fights with you doesn't have to be the one in the main slot. Put the pet with the highest stats there (usually the Mythic with the most Aptitude), then pick your battle pet for its skill.</p>

      <Alert title="Resonance: keep the 4 deployed pets at the same level">
        <p>The lowest level among your 4 deployed pets becomes the resonance level, and every other pet you own counts as that level. If one deployed pet is left at 120 while the other three are at 150, your whole collection counts as level 120.</p>
      </Alert>

      <h3 id="growth">Pet level matters more every season</h3>
      <p>Every pet shares one growth curve. <Tip>Falko</Tip>, <Tip>Boaro</Tip>, <Tip>Mandragora</Tip> and <Tip>Zeioletus</Tip> also apply their own multipliers, shown on their cards.</p>
      <table className="data-table">
        <thead>
          <tr><th>Pet level</th><th>HP</th><th>ATK / DEF</th><th>SPD</th></tr>
        </thead>
        <tbody>
          {CURVE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>From level 100 to 150 stats grow about 5.7 times, and from 150 to 200 another 4 times. In Seasons 1–2 pets sit around 100–130, so the gap isn't obvious yet. Later it becomes a large source of stats: the top 48 on Holy Radiance (characters Lv 177–182) all keep their pets at 168–183.</p>

      <h3 id="treats">Treats</h3>
      <p>Pets level with <Tip>Basic Treats</Tip>, <Tip>Deluxe Treats</Tip> and <Tip>Premium Treats</Tip>, from the cart's idle rewards, the daily cart shop (paid in <Tip>Rolla</Tip>) and the guild shop. Spread them evenly across the 4 deployed pets because of Resonance.</p>

      <hr />

      <h2 id="aptitude">Aptitude</h2>
      <p>Each role has its own Aptitude tree with 10 pages, and every node has 10 levels. Each tree uses its own material family, where 4 of one tier merge into 1 of the next:</p>
      <table className="data-table">
        <thead>
          <tr><th>Tree</th><th>Material</th><th>Page 1 gives you</th><th>Each of pages 2–10 gives you</th></tr>
        </thead>
        <tbody>
          <tr><td>DPS</td><td><Tip>Magic Wool</Tip> → <Tip>Bronze Wool</Tip> → <Tip>Silver Wool</Tip> …</td><td>+1% DMG Boost</td><td>+2% Crit Rate, +2% Accuracy</td></tr>
          <tr><td>Tank</td><td><Tip>Brown Egg</Tip> → <Tip>Bronze Egg</Tip> → <Tip>Silver Egg</Tip> …</td><td>+1% DMG RES</td><td>+2% Block Rate, +2% Crit RES</td></tr>
          <tr><td>Support</td><td><Tip>Fresh Essence</Tip> → <Tip>Focus Essence</Tip> → <Tip>Inspiration Essence</Tip> …</td><td>+1% DMG Boost</td><td>+1% DMG Boost, +1% DMG RES</td></tr>
        </tbody>
      </table>
      <p>These figures are for a Mythic pet. Besides these lines, every page adds HP, ATK, DEF and SPD (flat and %) to the pet itself, and you receive that by the slot shares above. Legendary pets get 92% and Epic 83% of the Mythic numbers.</p>
      <p>Wool, Egg and Essence don't convert into each other (only self-choose material boxes cross over). A lineup with a DPS, a Tank and a Support pet can spend all three families instead of leaving one in storage.</p>
      <p>Pages open with your character rank: page 2 at Expert I, page 4 at Champion I, page 6 at Master I, page 8 at Paragon I, page 9 at Saint I.</p>

      <h3 id="aptitude-order">Upgrade order</h3>
      <p>Page 1 is cheap (570 base material) and gives by far the best return: in the main slot, 100 material buys about 6,200 power, while page 2 gives about 2,700 and it keeps falling. The order that gets the most power per material:</p>
      <ol>
        <li>Page 1 on the main pet.</li>
        <li>Page 1 on the 3 sub pets.</li>
        <li>Pages 2–6 on the main pet.</li>
        <li>Page 2 on the 3 sub pets.</li>
        <li>Pages 7–8 on the main pet.</li>
        <li>Page 1 on pets you don't deploy.</li>
      </ol>
      <p>Focusing on the lineup always beats spreading: with the same material, an even spread across your whole collection loses 27–38% of the power. Aptitude can be reset if you change your deployed pets.</p>

      <hr />

      <h2 id="evolution">Evolution and Materialization</h2>
      <h3 id="requirements">Requirements</h3>
      <ul>
        <li>Character level 108 (unlocks Fantomon evolution).</li>
        <li>The pet at level 100.</li>
        <li>The pet's support skill at Mythic quality. Skills start one tier below the pet (a Mythic pet has Legendary skills) and rank up with that pet's shards.</li>
      </ul>
      <table className="data-table">
        <thead>
          <tr><th>Skill rank-up</th><th>Shards</th></tr>
        </thead>
        <tbody>
          <tr><td>Rare → Epic</td><td>30</td></tr>
          <tr><td>Epic → Legendary</td><td>60</td></tr>
          <tr><td>Legendary → Mythic</td><td>120</td></tr>
          <tr><td>Mythic → Divine</td><td>120</td></tr>
          <tr><td>Divine → Immortal</td><td>240</td></tr>
        </tbody>
      </table>
      <p>A Mythic pet needs 120 shards to qualify for evolution, a Legendary pet 180, an Epic pet 210.</p>

      <h3 id="materialization">Materialization</h3>
      <p>After evolving, the pet gets a Fantasmia bar (1,000). Each pet enters battle with some energy already filled, then gains 50 per turn and 6 each time you are hit. When the bar is full the pet materializes on the field and fights alongside you with its adult battle skills. While it is materialized, the bar stops filling.</p>
      <table className="data-table">
        <thead>
          <tr><th>Materializes after</th><th>Pet (if you take no hits)</th></tr>
        </thead>
        <tbody>
          {MATERIALIZE.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <p>PvP fights are often over in a few turns, so pets that appear early (<Tip>Nyxarchon</Tip>, <Tip>Pandarial</Tip>) are worth far more than ones that need 7–8 turns. Tank pets fill faster than the table says, because you get hit more.</p>

      <hr />

      <h2 id="synchro">Synchro (Season 4)</h2>
      <p>Synchro opens in Season 4, once you watch its story scene or fully explore Harpadia's fourteenth area (a Paragon III area at level 178). It makes the share of stats each pet lends you bigger.</p>
      <ul>
        <li><strong>Free:</strong> the game only checks the total shards you have spent on that pet's skills (the support skill and the adult's 2 battle skills). Shards spent before Synchro opened still count.</li>
        <li><strong>Mythic pets get +3% per level</strong>, up to Synchro 40 = <strong>+120%</strong> (1,440 shards, all 3 skills at Immortal). Legendary caps at +56%, Epic at +40%.</li>
        <li><strong>The bonus is the same in every slot.</strong> A Mythic at Synchro 40 sitting in storage lends 20% + 120% = 140% of its stats, more than an un-synchro'd main pet (100%).</li>
        <li>Resetting skills refunds the shards but puts Synchro back to 0.</li>
      </ul>
      <table className="data-table">
        <thead>
          <tr><th>All 3 skills of a Mythic pet at</th><th>Shards spent</th><th>Synchro</th></tr>
        </thead>
        <tbody>
          <tr><td>Mythic</td><td>360</td><td>12 (+36%)</td></tr>
          <tr><td>Divine</td><td>720</td><td>24 (+72%)</td></tr>
          <tr><td>Immortal</td><td>1,440</td><td>40 (+120%)</td></tr>
        </tbody>
      </table>
      <Alert type="blue" title="What to do now">
        <p>Spend shards on your Mythic pets' skills first, even pets you rarely deploy. Every shard makes the skill stronger today and becomes Synchro in Season 4. Don't reset pet skills unless you really need to.</p>
      </Alert>

      <hr />

      <h2 id="picks">Pet picks by class</h2>
      <table className="data-table">
        <thead>
          <tr><th>Class</th><th>Season 1 → day 45 of Season 2</th><th>From day 46 of Season 2</th></tr>
        </thead>
        <tbody>
          <tr><td>Duelist</td><td><Tip>Nyxarchon</Tip></td><td><Tip>Pandarial</Tip>; Nyxarchon is still good on crowded stages</td></tr>
          <tr><td>Knight</td><td><Tip>Aegiswing</Tip></td><td>Pandarial for damage builds, Aegiswing for pure tanks</td></tr>
          <tr><td>Sorcerer</td><td>Nyxarchon</td><td>Pandarial</td></tr>
          <tr><td>Sage</td><td>Nyxarchon (Erosion), Aegiswing or <Tip>Mandragora</Tip> (healer)</td><td>Pandarial</td></tr>
        </tbody>
      </table>
      <p>For reference: on Jade Tide (Season 2), 19/21 top Conquerors and 22/27 top Destroyers run Nyxarchon, and 10/14 top Guardians run Aegiswing. On Holy Radiance (past Season 3), the top 48 run 33 Pandarial, 8 Nyxarchon, 6 Aegiswing and 1 <Tip>Mumpkin</Tip>.</p>

      <h3 id="nyxarchon">Nyxarchon (Mythic, DPS)</h3>
      <p>Each time you use a damaging technique, <em>Requiem Blast</em> hits the target and every enemy within 2 grids with Dark DMG, always applying 1 stack of 10% DEF Reduction (up to 3 stacks, 2 turns). It triggers up to twice every 2 turns. The 30% DEF cut helps your whole team. The adult form materializes on the first turn, and <em>Nightshade Blast</em> deals up to 50% more to low-HP targets.</p>

      <h3 id="aegiswing">Aegiswing (Mythic, Tank)</h3>
      <p><em>Radiant Sanctuary</em> grants Guardian Angel for the first 3 turns: a fatal hit leaves you at 1 HP instead. When it expires you recover 50% of the HP you lost and gain Power Unsealed (Accuracy and Crit Rate) for the rest of the battle. This is the pet that gets you through the opening burst in PvP. The adult form taunts and takes less damage from taunted enemies.</p>

      <h3 id="pandarial">Pandarial (Mythic, Support)</h3>
      <p><em>Ink Burst</em>: at the start of battle, cuts the cooldown of all your techniques by 1 turn and grants DMG Boost for the whole battle. Getting your big skills out a turn early is a huge edge in PvP, which is why this pet replaced almost everything else. The adult form materializes in about 2 turns, <em>Verdant Spikes</em> always inflicts Fragility (+5% DMG taken) and <em>Emerald Dew</em> heals allies at the start of each turn.</p>

      <h3 id="others">Other options</h3>
      <ul>
        <li><strong><Tip>Kels</Tip></strong> (Arena shop): when you attack, randomly dispels 1 buff from the target, at most once per turn. Useful in PvP before you have Pandarial.</li>
        <li><strong><Tip>Luminarch Steed</Tip></strong>: reduces DMG taken for the first 3 turns and raises Block Rate for the whole battle, neither of which can be dispelled. A good fit for Block Knights.</li>
        <li><strong><Tip>Chomusuke</Tip></strong>: only 30 shards. Adds an area physical hit each turn with a 50% chance to cut DEF by 15%. A stopgap for new players.</li>
        <li><strong><Tip>Prismora</Tip></strong> (day 46 of Season 3): its support skill is built for players who cast many non-damaging techniques (heals, buffs). None of the top 48 on Holy Radiance use it, so only consider it as a pure healer.</li>
      </ul>

      <p className="muted">Sources: Purrwikimania's pet, Aptitude tree and Synchro tables (taken from game data), and the Jade Tide and Holy Radiance leaderboards.</p>
    </>
  );
}
