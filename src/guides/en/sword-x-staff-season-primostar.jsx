import { Link } from 'react-router-dom';
import { Alert, Img, Tab, Tabs, Tip } from '../../components/guide';

const PACT = [
  ['1', 'ATK', '+1%'],
  ['2', 'Dungeon: Gear Drop Ascension Rate', '+3%'],
  ['3', 'DEF', '+1%'],
  ['4', 'Gem Drop', '+5%'],
  ['5', 'HP', '+1%'],
  ['6', 'Dungeon: 2× Rating Reward Rate', '+2%'],
  ['7', 'SPD', '+1%'],
  ['8', 'EXP Gain', '+2%'],
];

const GOALS = [
  ['Season 1 · Witching Hours', 'Milestones 5 → 480', [['128', 'F2P and light spenders'], ['152', 'Light to medium spenders'], ['176', 'Medium spenders'], ['200', 'Medium to heavy spenders'], ['230', 'Heavy spenders']]],
  ['Season 2 · Crossed Paths', 'Milestones 505 → 1,880', [['800', 'F2P and light spenders'], ['920', 'Light to medium spenders'], ['1,060', 'Light and medium: stop here'], ['1,200', 'Heavy spenders'], ['1,280', 'Heavy spenders: stop here']]],
  ['Season 3 · Finale of Chaos', 'Milestones 1,940 → 4,680', [['2,880', 'F2P and light spenders'], ['3,160', 'F2P: stop here'], ['3,300', 'Light to medium spenders'], ['3,590', 'Light spenders: stop here'], ['3,740', 'Medium to heavy spenders'], ['3,890', 'Medium spenders: stop here'], ['4,040', 'Very heavy spenders']]],
  ['Season 4 · Bizarre Spectacle', 'Milestones 4,770 → 11,800', [['7,080', 'F2P'], ['7,560', 'Light spenders'], ['8,040', 'Medium spenders'], ['9,080', 'Medium to heavy spenders'], ['10,200', 'Heavy spenders']]],
  ['Season 5 · Frostfire Anthem', 'Milestones 12,040 → 24,520', [['15,480', 'F2P and light spenders'], ['16,280', 'Medium spenders start here'], ['17,080', 'Medium spenders'], ['17,960', 'Medium spenders, weaker class'], ['18,840', 'Medium to heavy spenders'], ['19,800', 'Heavy spenders start here'], ['20,760', 'Heavy spenders'], ['22,840', 'Server top']]],
];

const SCORE = [
  ['Season 1', '100', '38', '13', '14', '57', '100', '10'],
  ['Season 2', '100', '18', '7', '8', '33', '27', '45'],
  ['Season 3', '100', '14', '5', '6', '26', '13', '65'],
  ['Season 4', '100', '17', '5', '11', '28', '7', '120'],
  ['Season 5', '100', '18', '6', '12', '30', '4', '150'],
  ['Season 6', '100', '20', '6', '12', '35', '2.6', '200'],
];

const SHOPS = [
  ['Verdantglade', 'S1', 'Abundance Leaf', '128,800'],
  ['Cinder Ridge', 'S1', 'Alloy Gear', '137,800'],
  ['Aqualis', 'S1', 'Shimmer Scale', '110,200'],
  ['Loong Haven', 'S2', 'Blade Coin', '110,800'],
  ['Aethyris', 'S3', 'Aethyrine Crest', '116,800'],
  ['Harpadia', 'S4', 'Points', '112,800'],
  ['Ignis', 'S5', 'Frostflame Coin', '112,800'],
  ['Aeperis', 'S6', 'No English name yet', '46,800 (incomplete data)'],
];

export default function Page() {
  return (
    <>
      <p>Each season lasts about 3 months. When it ends, every <strong>Season Level</strong> (the levels past the season's cap) goes back to the cap, but nothing is lost outright: the excess is converted into <strong>Primostar</strong>, which unlocks <strong>permanent</strong> stat bonuses in the Astral Pact.</p>
      <p>Knowing how this works tells you where to put resources during the season, where to stop, and what to do in the days around a season change so nothing goes to waste.</p>

      <hr />

      <h2 id="checklist">Season change checklist</h2>
      <Tabs>
        <Tab label="Last 2 weeks">
          <ul>
            <li>Pick a Primostar target (table below) and plan it with the <Link to="/guides/sword-x-staff-primostar-calculator">Primostar calculator</Link>. The Astral Pact is the only thing from a season you keep forever.</li>
            <li>Start saving Material Realm tools, Speed-Ups and Temporal Crystals: they are worth more next season (new Goddess statue, higher rank).</li>
            <li>Stamina only regenerates to 300 (rewards can hold up to 1,200). Let it fill to 300 before the season ends and spend whatever would overflow.</li>
            <li>Push your <strong>Gameplay Rating</strong>: best dungeon grade, Fantasia Ascent floor, Arena rank, Nexus and map exploration all count. SSS needs 27,200 points and pays 80 Stellatie, 800 Rare Auroral Badges, 80 Bond Trinkets and 1,200 Fatum Sigils.</li>
            <li>Explore the season map to 100%: up to 3,000 Gameplay points, plus a reward that shrinks with every day late.</li>
            <li>Pick the Mythic-or-better pieces whose lines you want to keep and save Divinecraft Stones: 300 for 1 line, 1,200 for 2, 3,200 for 3, 8,000 for 4.</li>
            <li>F2P: spend Dawnium on dungeon runs first, then Guild donations, and save the rest for the new season. Spenders: spend on what carries over (relics, then Fantomon, then skills); end-of-season Season Level packs are the worst value. Do not buy a Battle Pass or Monthly Pass in the last days.</li>
          </ul>
        </Tab>
        <Tab label="Last 3 days">
          <ul>
            <li>Wear your best season gear and leave it on. Gear Rating (D to SSS) is based on what you are <strong>wearing</strong> when the season ends, for up to +5% HP, ATK, DEF, SPD and +2% DMG RES and DMG Boost permanently.</li>
            <li>Sell gear shards at the Trading House: you cannot list them once the season ends.</li>
            <li>Claim all Reward Retrieval and the Battle Pass levels you reached.</li>
            <li>Finish any relic or Fantomon close to its next star: stars are kept.</li>
            <li>Spend the currency of events that end with the season.</li>
          </ul>
        </Tab>
        <Tab label="Last 36 hours">
          <ul>
            <li>Stop claiming Bed EXP and turn off Quick Claim. In the new season, after lighting the new statue, that EXP is worth more. The excess over the cap is not lost; it becomes Primostar.</li>
            <li>One day before, stop claiming dungeon rewards and hold 4 claims (the maximum). The daily reset adds 2, so you start the new season with 6.</li>
            <li>Keep every Speed-Up and Temporal Crystal. Grand Treasure Hunt energy is kept, so do not burn it.</li>
          </ul>
        </Tab>
        <Tab label="New season, day 1">
          <ol>
            <li>Claim the season rewards: Primostar, ranking rewards, Arena, Guild Clash.</li>
            <li>Spend all Primostar in the Astral Pact.</li>
            <li><strong>Replace your gear:</strong> old-season gear loses its Season Level the moment the server changes season and is weaker than even the basic gear of the first new dungeon. Use your 6 banked dungeon claims in Demonseal Gorge.</li>
            <li>Light the new statue, claim Bed EXP and level as far as you can before using Speed-Ups.</li>
            <li>Only now buy the new Monthly Pass and Battle Pass.</li>
            <li>Use Speed-Ups only to reach unlocks: Lv 106 class tier IV, Lv 108 Fantomon evolution, Lv 116 Split Mirage.</li>
            <li>Recycle old-season gems into <Tip>Rolla</Tip> and move the kept lines onto new gear.</li>
            <li>Keep some Auroral Badges: the Ethereal Oracle relic gacha opens on day 32.</li>
          </ol>
        </Tab>
      </Tabs>

      <hr />

      <h2 id="keep-reset">What you keep and what you lose</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Kept</th><th>Reset or lost</th></tr></thead>
          <tbody>
            <tr><td>Relics, Fantomon, skills, companions and their stars</td><td>Season Levels: levels go back to the season's cap and the excess becomes Primostar</td></tr>
            <tr><td>Primostar and every Astral Pact bonus</td><td>The Season Level on old-season gear stops working</td></tr>
            <tr><td>Bonus Gear Rating, from the set you are <strong>wearing</strong> at season end</td><td>Season Trial quests, unfinished season badges, the season's Battle Pass</td></tr>
            <tr><td>Gear lines you paid Divinecraft Stones to carry over</td><td>Dungeon and Fantasia Ascent records</td></tr>
            <tr><td>Grand Treasure Hunt energy</td><td>EXP and Stamina waiting in Reward Retrieval</td></tr>
            <tr><td>Bed EXP (the excess over the cap becomes Primostar)</td><td>Trading old-season gear shards at the Trading House</td></tr>
            <tr><td>Each gear slot's base enhancement (up to the rank's cap; the part above the cap is Season Level)</td><td>Guild Clash points (guilds move to a new League); old-season gems should be recycled into Rolla</td></tr>
          </tbody>
        </table>
      </div>

      <hr />

      <h2 id="primostar">How Primostar is calculated</h2>
      <p>At season end the game scores every level <strong>past the cap</strong> you bought during the season, divides by a rate, rounds down and adds a fixed amount:</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Season</th><th className="num">Character</th><th className="num">Gear</th><th className="num">Skill</th><th className="num">Fantomon</th><th className="num">Relic</th><th className="num">Points / 1 Primostar</th><th className="num">Fixed</th></tr></thead>
          <tbody>{SCORE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? 'num' : ''}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="muted">Character to Relic columns are the points per season level. Gear adds up 5 pieces, skills 8 slots, relics 20 pieces (5 resonance elements × 4).</p>
      <ul>
        <li><strong>Relics give the most points per level</strong> every season, then gear; skills the least. But the season-level caps of gear, skills, Fantomon and relics open as your <strong>Season Character Level</strong> rises: a few character levels open room in all four.</li>
        <li>The character XP bar counts too: 1% of the bar = 1 point.</li>
        <li>The conversion rate drops sharply each season (100 → 2.6), so later seasons give far more Primostar. That is why Astral Pact milestones climb so fast.</li>
      </ul>
      <p>To see how many points you are short and which system to raise, use the <Link to="/guides/sword-x-staff-primostar-calculator">Primostar calculator</Link>.</p>

      <hr />

      <h2 id="astral-pact">Astral Pact</h2>
      <p>Primostar is a <strong>running total across every season</strong>. Each time the total reaches a milestone you unlock a permanent bonus. The milestones repeat in a cycle of 8:</p>
      <table className="data-table">
        <thead><tr><th>Position in cycle</th><th>Stat</th><th className="num">Per milestone</th></tr></thead>
        <tbody>{PACT.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td className="num">{r[2]}</td></tr>)}</tbody>
      </table>
      <ul>
        <li>The two most valuable dungeon stats: 2× Rating Reward +50% at level 200, up to +70% at level 278; Ascension +75% at level 200, up to +255% at level 518. See <Link to="/guides/sword-x-staff-daily-dungeon">Daily Dungeon</Link> for why 2× matters more.</li>
        <li>From level 204 (16,280 Primostar), the Pact also boosts Material Realm yield, up to +50% per Realm.</li>
      </ul>

      <h3 id="goals">How many Primostar to aim for</h3>
      <p>What long-time players usually aim for by the end of each season, by spending level (running total):</p>
      <Tabs>
        {GOALS.map(([name, range, rows]) => (
          <Tab label={name.split(' · ')[0]} key={name}>
            <p><strong>{name}</strong> <span className="muted">({range})</span></p>
            <table className="data-table">
              <thead><tr><th className="num">Total Primostar</th><th>Who it suits</th></tr></thead>
              <tbody>{rows.map(([n, who]) => <tr key={n}><td className="num">{n}</td><td>{who}</td></tr>)}</tbody>
            </table>
          </Tab>
        ))}
      </Tabs>
      <Alert title="What “stop here” means">
        <p>Past that point, each extra Primostar costs a lot of resources for about 1% of a stat. If you are a light or medium spender, stop at the mark and put resources into things you keep (relics, Fantomon) instead.</p>
      </Alert>

      <hr />

      <h2 id="season-2">Season 2 schedule (Loong Haven)</h2>
      <p>Days count from the day Loong Haven opens on your server. Season 2 starts for your character at <strong>Lv 130</strong> (Season 1 at Lv 100).</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Day</th><th>Opens</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Demonseal Gorge dungeon (Normal, Hard)</td></tr>
            <tr><td>14</td><td>Warlord's Rest dungeon (needs Lv 130)</td></tr>
            <tr><td>15</td><td>Acme Nexus season map (last zone on day 59)</td></tr>
            <tr><td>27</td><td>Cloudcrest Temple dungeon</td></tr>
            <tr><td>32</td><td>Ethereal Oracle relic gacha</td></tr>
            <tr><td>40</td><td>Bladeshire dungeon</td></tr>
            <tr><td>46</td><td>Advent of <Tip>Pandarial</Tip> Fantomon event</td></tr>
            <tr><td>53</td><td>Celestship dungeon (with Purgatory)</td></tr>
          </tbody>
        </table>
      </div>
      <p>By character level: Lv 106 class tier IV (Ming in Nimbuville, past Loong Haven V), Lv 108 Fantomon evolution, Lv 116 Split Mirage.</p>

      <hr />

      <h2 id="kingdom-shop">Kingdom Shop</h2>
      <p>Each kingdom has a shop paid in that kingdom's own currency. The shop has <strong>4 tiers</strong>: tier 1 opens when you reach the kingdom, tiers 2, 3 and 4 open once you have <strong>spent a total of 3,500, 8,000 and 13,000</strong> of its currency. Stock is per account and <strong>never refreshes</strong>.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Kingdom</th><th>Season</th><th>Currency</th><th className="num">Buying all limited stock</th></tr></thead>
          <tbody>{SHOPS.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="num">{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 id="shop-priority">What to buy first</h3>
      <ol>
        <li><strong>The 90% and 70% discount slots</strong>: Stellatie, Refined Ore, Covenite, Mythic Auroral Badge. A 90% slot costs 10% of the same item next to it. Buying them first also opens shop tiers faster, since the currency actually spent counts toward the next tier.</li>
        <li><strong>Covenite</strong> (tiers 3 and 4): Goddess Prayer gives skills for your current class, worth more than Stellatie.</li>
        <li><strong>Auroral Badges</strong> of every kind (all discounted) for relic gacha.</li>
        <li><strong>Lucky Tickets and Gateway Keys</strong>: only 1 per tier.</li>
        <li><strong>Map keys</strong> for the kingdom (Withering Potion, Magic Drill…) if you still have blocked areas.</li>
        <li>Unlimited companion gifts: a sink for leftover currency once the limited stock is gone.</li>
      </ol>
      <p>The <strong>Season Shop</strong> takes Fatum Sigils and only sells cosmetics (Skill Chroma, weapon Visages, Goddess statue looks…), with no power impact. An SSS Gameplay Rating at season end pays 1,200 Fatum Sigils.</p>
      <p><Img src="guides/season-upgrade.webp" alt="sword x staff astral pact" /></p>

      <hr />

      <p className="muted"><small>Data: point weights and Astral Pact milestones from the game data (kakotheris's tools and Purrwikimania); the Season 2 schedule and level unlocks from Purrwikimania; spending-based Primostar targets compiled from the community. Updated December 2026.</small></p>
    </>
  );
}
