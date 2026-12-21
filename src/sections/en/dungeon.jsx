import { Link } from 'react-router-dom';
import { Alert, Img, Tip } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Daily Dungeons are the main source of gear. Each kingdom has 3–5 dungeons that open day by day, each with several difficulties, and the season's best gear (with sets and high Season Level) only drops in the later dungeons and higher difficulties.</p>
      <p>You get 2 free runs a day and can buy 2 more with <Tip>Dawnium</Tip> (100 and 150). If you have spare Dawnium, buying both every day is the best Dawnium-to-gear trade.</p>
      <p><Img src="guides/daily-dungeon-sxs.webp" alt="sword x staff daily dungeon" /></p>

      <hr />

      <h2 id="season-2">Season 2 dungeons (Loong Haven)</h2>
      <p>Days count from the day Loong Haven opens on your server. The numbers are the <strong>Power</strong> each difficulty needs.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Dungeon</th><th>Opens</th><th className="num">Normal</th><th className="num">Hard</th><th className="num">Nightmare</th><th className="num">Purgatory</th><th>Drops (set)</th></tr></thead>
          <tbody>
            <tr><td>Demonseal Gorge</td><td>Day 1</td><td className="num">None</td><td className="num">2.35M</td><td className="num">–</td><td className="num">–</td><td>Jade (no set)</td></tr>
            <tr><td>Warlord's Rest</td><td>Day 14, needs Lv 130</td><td className="num">3.55M</td><td className="num">5M</td><td className="num">6M</td><td className="num">–</td><td>Ink: Assimilation, Indomitable</td></tr>
            <tr><td>Cloudcrest Temple</td><td>Day 27</td><td className="num">6.2M</td><td className="num">7.7M</td><td className="num">9.8M</td><td className="num">–</td><td>Cloud: Cratering, Ephemeral</td></tr>
            <tr><td>Bladeshire</td><td>Day 40</td><td className="num">10M</td><td className="num">12.5M</td><td className="num">15.8M</td><td className="num">–</td><td>Crimson: Pursuit, Masterful</td></tr>
            <tr><td>Celestship</td><td>Day 53</td><td className="num">16.5M</td><td className="num">20M</td><td className="num">24.5M</td><td className="num">40M</td><td>Qilin's: Immolation, Cold; Celestial: Chanting Prelude</td></tr>
          </tbody>
        </table>
      </div>
      <p>Each set's effects and which class it suits are in the class guides: <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>, <Link to="/guides/sword-x-staff-how-to-play-knight">Knight</Link>, <Link to="/guides/sword-x-staff-how-to-play-sorcerer">Sorcerer</Link>, <Link to="/guides/sword-x-staff-how-to-play-sage">Sage</Link>.</p>
      <Alert type="red" title="Season 1 gear loses its power in Season 2">
        <p>Most of a dungeon piece's stats sit in its <strong>Season Level</strong>, which only counts while the piece belongs to the season the server is in. In Season 2 a Hellhold weapon (Season Level 90) drops from about 18,900 main ATK to about 2,000, while a Jade weapon from Demonseal Gorge (level 130) already has about 4,460. Replace your gear from day 1 of Season 2. Enhancement (+N) belongs to the slot, so it is kept.</p>
      </Alert>

      <h3 id="unlock">How a difficulty unlocks</h3>
      <ul>
        <li><strong>Power</strong> at the number in the table. It is checked each time you queue, so you need it on the day you run too.</li>
        <li><strong>An S rating on the difficulty below</strong> in the same dungeon: Hard needs S on Normal, Nightmare needs S on Hard, Purgatory needs S on Nightmare.</li>
        <li>The dungeon's region on the kingdom map must be a <strong>Blessed Land</strong> (statue activated or exploration at 100%).</li>
        <li>Each kingdom's second dungeon needs a character level (Warlord's Rest needs Lv 130).</li>
        <li>From Champion I, a rank above the dungeon's rank skips the Power line (the game calls it <em>Rank Overpower</em>).</li>
        <li>While the server runs <strong>Nexus Surge</strong>, each day counts twice toward the newest kingdom's timers.</li>
      </ul>

      <hr />

      <h2 id="rewards">What one run pays</h2>
      <ul>
        <li><strong>Room drops:</strong> every Elite, Boss and final boss room drops 1 piece. On claim, each piece gets one roll to move up a quality: Rare → Epic 30%, Epic → Legendary 20%, Legendary → Mythic only 0.5%.</li>
        <li><strong>Rating chest:</strong> one chest at the end of the run, by your grade. On higher difficulties it pays Mythic shards with a chance of a whole Mythic or Divine piece.</li>
        <li><strong>Gear shards:</strong> 100 shards trade for a piece of your choice. When a new dungeon opens, the old dungeon's shards can only be salvaged, so do not hoard them.</li>
      </ul>
      <p>Example, Gate of Genesis Hard at S: the chest pays 96.1% 10 Mythic shards, 2.8% one Mythic piece, 1.1% one Divine piece, about <strong>0.135 Mythic-or-better pieces per run</strong>. The two boss-room upgrade rolls are worth about 0.01. <strong>Endgame gear comes from the chest, not the rooms.</strong></p>

      <h3 id="ranking">The S rating</h3>
      <p>Your grade depends only on how far you get, not on which tiles you pick on the way. Killing the boss is always an S. Since the chest is the valuable part, route to reach the boss rather than picking "safe" or "loot" tiles.</p>

      <hr />

      <h2 id="boosting-drops">Boosting rewards: 2× Rating Reward or Ascension</h2>
      <ul>
        <li><strong>2× Rating Reward Rate:</strong> the chance the rating chest is paid twice.</li>
        <li><strong>Gear Drop Ascension Rate</strong> (some lines say Promotion Rate): raises the chance a room drop moves up a quality.</li>
      </ul>
      <p>Extra Mythic-or-better pieces after 100 runs of Gate of Genesis Hard at S:</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Source</th><th className="num">2× Rating</th><th className="num">Ascension</th><th className="num">2× better by</th></tr></thead>
          <tbody>
            <tr><td>1 older-kingdom line (2× +5%, Ascension +10%)</td><td className="num">+0.68</td><td className="num">+0.1</td><td className="num">6.8×</td></tr>
            <tr><td>1 newer-kingdom line (2× +10%, Ascension +20%)</td><td className="num">+1.35</td><td className="num">+0.2</td><td className="num">6.8×</td></tr>
            <tr><td>Astral Pact level 200 (2× +50%, Ascension +75%)</td><td className="num">+6.75</td><td className="num">+0.75</td><td className="num">9×</td></tr>
          </tbody>
        </table>
      </div>
      <p>A 2× line has half the percent of an Ascension line but brings nearly <strong>7 times</strong> more gear, because it doubles the whole chest. From Nightmare up, skip Ascension entirely: the chest pays Divine gear there, while Ascension only lifts room drops to Mythic.</p>
      <p className="muted"><small>Both rolls happen on the server. The math above reads Ascension as multiplying the base chance, which matches player observation but is not confirmed by the game.</small></p>

      <h3 id="lines">Gear lines</h3>
      <p>Each dungeon only uses the line named after its own kingdom. Another kingdom's line does nothing.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Kingdom</th><th className="num">2× Rating Reward</th><th className="num">Ascension</th><th>Which pieces can roll it</th></tr></thead>
          <tbody>
            <tr><td>Verdantglade, Cinder Ridge, Aqualis</td><td className="num">+5%</td><td className="num">+10%</td><td>Most slots, Epic and up</td></tr>
            <tr><td>Loong Haven onward</td><td className="num">+10%</td><td className="num">+20%</td><td><strong>Off-hands only</strong>, Mythic and Divine (Orb, Spellbook, Shield, Gloves)</td></tr>
          </tbody>
        </table>
      </div>
      <Alert type="blue" title="From Season 2 there is only one slot for dungeon lines">
        <p>In Season 1 you could build a whole farming set with 2× on every piece. From Loong Haven gear, only Mythic and Divine off-hands can roll it, so keep one off-hand with <strong>[Loong Haven Dungeon] 2× Rating Reward Rate</strong> and swap it in before your runs.</p>
      </Alert>

      <h3 id="other-sources">Other 2× sources</h3>
      <ul>
        <li><strong><Tip>Lucky Statue</Tip></strong> (relic from Grand Treasure Hunt): +10% 2× Rating Reward at 0 stars, up to +40% at 6 stars. Equip it before your runs and take it off after.</li>
        <li><strong>Astral Pact</strong> (unlocked with Primostar, kept across seasons): 2× Rating Reward +2% at level 6, +50% at level 200, up to +70% at level 278. Ascension +3% at level 2, +75% at level 200, up to +255% at level 518. Works in every dungeon.</li>
      </ul>
      <p><Img src="guides/lucky-statue.webp" alt="sword x staff lucky statue" /></p>

      <hr />

      <h2 id="season-end">End of season: bank your claims</h2>
      <p>You can bank up to <strong>4 reward claims</strong>. One day before the season ends, stop claiming dungeon rewards; the daily reset adds 2, so you start the new season with 6 claims. That is exactly when to use them: old-season gear just lost its Season Level, and the first new-season dungeon's Jade gear is already much stronger.</p>
      <p>Rewards retrieved through Reward Retrieval still get both 2× Rating Reward and Ascension.</p>

      <hr />

      <p className="muted"><small>Data: dungeon requirements, opening days, chest tables, upgrade chances and dungeon gear lines from the game data on Purrwikimania. Updated December 2026.</small></p>
    </>
  );
}
