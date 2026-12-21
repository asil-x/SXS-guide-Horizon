import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const NODES = [
  ['Raw Ore', '12 × (8–12) ≈ 120', '1,200', '2,280', '~1.35 Iron Hammer swings'],
  ['Chrono Sand', '10 × (8–12) ≈ 100', '1,000', '1,900', '~1.3 Sand Shovel swings'],
  ['Rolla', '12 × (80–120) ≈ 1,200', '12,000', '22,800', '~1.35 Gold Pickaxe swings'],
  ['Monster (Battle Essence)', '150', '1,500', '2,850', '~1.35 Worn Knuckles swings'],
];

export default function Page() {
  return (
    <>
      <p><Tip>Stamina</Tip> is spent mining nodes and fighting monsters on the world map (Blessed Lands), <strong>5 Stamina each time</strong>. It yields the same four resources as the Material Realms, so in practice it's a free batch of Realm tools every day.</p>

      <h2 id="income">How much you get per day</h2>
      <ul>
        <li>Regenerates 5 per hour (120 a day), up to 300. It fills in 60 hours, so missing a day is fine, but leaving it more than two and a half days wastes some.</li>
        <li>The free 2-hour AFK Speedup each day: +10.</li>
        <li>Fantasia Ascent and Vista Dispatch (opens in Season 3): 40 a day between them.</li>
        <li>Each <Tip>Temporal Crystal</Tip> adds 2 hours of Stamina (+10), along with 2 hours of Bed and Cart.</li>
      </ul>
      <p>That's about 150–170 a day, or <strong>30–34 nodes</strong>. The daily task "spend 30 Stamina" also pays 5 <Tip>Worn Knuckles</Tip>.</p>

      <hr />

      <h2 id="nodes">What each node gives</h2>
      <p>Every node is multiplied by your promotion factor, the same as the Material Realms (Champion I is ×10, Master I ×19).</p>
      <table className="data-table">
        <thead>
          <tr><th>Node</th><th>Base (×1)</th><th>Champion I</th><th>Master I</th><th>Worth about</th></tr>
        </thead>
        <tbody>
          {NODES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>A 5-Stamina node is worth about 1.3–1.4 swings of the matching tool, and that ratio is nearly the same for all four. 34 nodes a day come to roughly 45 tools, more than buying the 2 cheap purchases of all four tools (40 tools, 480 <Tip>Dawnium</Tip>; see the <Link to="/guides/sword-x-staff-resources?tab=dawnium">Dawnium tab</Link>).</p>

      <Alert type="gold" title="What that means">
        <p>Since every node type is worth the same in tools, the only question is <strong>what you're shortest on</strong>. Use Stamina to patch that gap, and spend Dawnium on tools evenly across all four.</p>
      </Alert>

      <hr />

      <h2 id="what-to-farm">What to farm</h2>
      <h3 id="early">Before seasons and early game: Rolla</h3>
      <p><Tip>Rolla</Tip> goes everywhere: enhancement, gear ascension, shops. The Vendor Booth's General tab sells <Tip>Raw Ore</Tip>, <Tip>Chrono Sand</Tip>, <Tip>Battle Essence</Tip> and <Tip>Basic Treats</Tip> for Rolla (each list gets a random 0–40% cut, and refreshing costs Rolla too). So Rolla converts into everything else, just at a worse rate than mining it directly.</p>

      <h3 id="season">During a season: whichever Season Level you're chasing</h3>
      <ul>
        <li><strong>Relics:</strong> every relic Season Level needs both <Tip>Chrono Sand</Tip> and Rolla. In Season 2 the first one (relic 13 → 14) costs 33,750 Chrono Sand and 60,750 Rolla. At Champion I a Sand node gives 1,000, so one level takes about 34 nodes, a full day of Stamina.</li>
        <li><strong>Gear:</strong> <Tip>Raw Ore</Tip> for enhancement.</li>
        <li><strong>Skills:</strong> fight monsters for <Tip>Battle Essence</Tip>.</li>
      </ul>
      <p>In end-of-season Primostar terms (Season 2): each relic Season Level scores 33 points, gear 18, Fantomon 8, skill 7 (character level 100). To see which is worth most for your account, use the <Link to="/guides/sword-x-staff-season-primostar">Season & Primostar guide</Link>.</p>

      <hr />

      <h2 id="grand-ore-mine">Grand Ore Mines</h2>
      <p>While you mine, a Grand Ore Mine of the same kind sometimes appears and pays twice a normal node. Purrwikimania estimates about 5% per node, and the game has a guarantee (if it counts Stamina, at least one every 15 nodes).</p>
      <p>Whoever finds one can share an invite in chat. Everyone gets <strong>50 extra mining attempts a week</strong> reserved for invited Grand Ore Mines. A guild that shares them often, plus clicking invites until you've used all 50 each week, is free resources.</p>

      <hr />

      <h2 id="gathering">Map gathering: daily limits</h2>
      <p>Besides Stamina nodes, each kingdom has gathering spots that refill over time and are shared with everyone on the same map:</p>
      <table className="data-table">
        <thead>
          <tr><th>Kind</th><th>Per day</th><th>Gives</th></tr>
        </thead>
        <tbody>
          <tr><td>Gem Mines (from Loong Haven)</td><td>5</td><td>T1 gems; a large mine can give T2 the first time</td></tr>
          <tr><td>Refined Ore</td><td>4</td><td>110–130 <Tip>Refined Ore</Tip></td></tr>
          <tr><td>Rare ingredients</td><td>20</td><td>Dishes with temporary stats</td></tr>
          <tr><td>Epic ingredients</td><td>10</td><td>Dishes with permanent stats</td></tr>
          <tr><td>Legendary ingredients</td><td>5</td><td>Dishes with permanent stats</td></tr>
        </tbody>
      </table>
      <p>Gems aren't season-bound (see the <Link to="/guides/sword-x-staff-resources?tab=gems">Gems tab</Link>), and Epic and Legendary ingredients give permanent stats, so take the full daily limit when you have time. Sell whatever you don't use at the Auction House for Dawnium.</p>

      <hr />

      <h2 id="auto">Setting up auto</h2>
      <p>The first time you tap a node yourself, an auto button appears above the chat box. It lets you choose how much Stamina to spend on that resource, and your character goes mining on its own.</p>

      <p className="muted">Sources: Stamina, node, Vendor Booth and gathering-map figures read from game data via Purrwikimania (Primostar planner, Material Realms, Gathering map).</p>
    </>
  );
}
