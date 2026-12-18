import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const PER200 = [
  ['Common materials (Wood, Stone, Rolla, Raw Ore, Chrono Sand, Basic Treats)', '146'],
  ['Rare Chest', '20'],
  ['Dawnium', '12'],
  ['Regular Blessing Card', '4'],
  ['Rare relic', '3.2'],
  ['Epic Chest', '3.2'],
  ['Molly', '3'],
  ['Mysterious Merchant', '3'],
  ['Challenge Letter', '2.2'],
  ['Epic relic', '1'],
  ['Elite Bounty Scroll', '1'],
  ['Legendary Chest', '0.6'],
  ['Legendary relic', '0.3'],
];

export default function Page() {
  return (
    <>
      <p>Each <Tip>Destiny Fruit</Tip> (Destiny Exploration) costs 1 fruit and makes one thing appear near you on the map: materials, a chest, a relic, a merchant, a bounty, or rarely a Lost Goddess Statue. The game rolls a rarity tier first, then picks something inside it. You can use up to 10 at once, and each fruit rolls on its own.</p>
      <p>The full odds table is on the <Link to="/db/destiny-fruit">Destiny Fruit drop rates</Link> page.</p>

      <hr />

      <h2 id="what-you-get">What 200 fruits get you</h2>
      <p>73% of explorations are common materials. The average for 200 fruits on a normal day:</p>
      <table className="data-table">
        <thead>
          <tr><th>Outcome</th><th>Average / 200 fruits</th></tr>
        </thead>
        <tbody>
          {PER200.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <p>The real value isn't the materials but the <strong>merchants</strong> (1.5% each, about 3 per 200 fruits) and the <strong>relics</strong>. Everything a merchant sells is 20–90% off (see the <Link to="/guides/sword-x-staff-where-to-spend-dawnium">Dawnium guide</Link>), so using fruit while you're out of Dawnium is a waste.</p>

      <h3 id="pity">Guarantees</h3>
      <table className="data-table">
        <thead>
          <tr><th>Tier</th><th>Chance per fruit</th><th>Guaranteed within</th></tr>
        </thead>
        <tbody>
          <tr><td>Legendary (includes Molly and the Mysterious Merchant)</td><td>5.05%</td><td>110 fruits</td></tr>
          <tr><td>Mythic</td><td>0.23%</td><td>2,000 fruits</td></tr>
          <tr><td>Immortal (Lost Goddess Statue)</td><td>0.01%</td><td>20,000 fruits</td></tr>
        </tbody>
      </table>
      <p>Guarantees are per tier, not per item, so the Legendary guarantee can be any Legendary outcome. At 5% you average a Legendary result every 20 fruits, so the 110 mark is almost never reached. An account's very first exploration is always an Epic Chest.</p>

      <hr />

      <h2 id="relics">Relics: stand in the right kingdom</h2>
      <p>Relics drop from <strong>the relic pool of the kingdom you're standing in</strong> (its Goddess Statue shows the list). To complete a set, travel to that kingdom before using fruit.</p>
      <Alert type="blue" title="The game shows you where">
        <p>Open your collection and tap a relic you're missing; the game tells you where it drops.</p>
      </Alert>
      <p>Relic chances per fruit: Rare 1.6%, Epic 0.5%, Legendary 0.15%, Mythic 0.03%. Fruit is best for filling Rare and Epic sets; for Legendary and up, the relic gacha or the Mysterious Merchant are more reliable.</p>

      <hr />

      <h2 id="tokens">Tokens</h2>
      <p>Spend a token together with 1 fruit and that exploration always gives the token's outcome: <strong>Molly's Token</strong>, <strong>Mysterious Merchant's Token</strong>, the Elite and Boss bounty tokens, Challenger's Token, Lost Goddess Statue's Token. Bounties and challenges are tied to the region or kingdom you're in, so use those tokens where you want to fight. Use merchant tokens when you have Dawnium ready.</p>

      <hr />

      <h2 id="when-to-use">When to use them</h2>
      <ol>
        <li><strong>Daily:</strong> only what your missions need.</li>
        <li><strong>Save the rest for events.</strong> Many recurring events have "spend Destiny Fruit" missions, usually 200–300 fruits in total. Fruit only counts if you spend it while the event is running.</li>
      </ol>
      <p>During an event the game adds an event reward tier (5.66%, at most 20 rewards per event) and every other chance shrinks a little (about 6%). That's negligible, so put your fruit into events.</p>

      <h3 id="lucky-bingo">Lucky Bingo</h3>
      <p>Lucky Bingo is a side event that runs alongside the main event. You spin the Bingo board with <Tip>Bingo Ticket</Tip>s earned from the event's missions, and complete lines on the board for extra rewards.</p>
      <ul>
        <li>The missions usually include <strong>spending Destiny Fruit</strong> in several tiers, about 200–300 fruits in total. This is the main reason to save fruit.</li>
        <li><strong>Don't burn all your fruit right before the event opens.</strong></li>
        <li>When it opens, stand in the kingdom whose relic set you're missing before spending: you clear the Bingo missions and fill relic sets at the same time.</li>
        <li>Keep 1,000–2,000 Dawnium ready: 200–300 fruits will call up about 3–4 Mollys and 3–4 Mysterious Merchants.</li>
        <li>Mission tiers and rewards change each run, so check the mission list before spending.</li>
      </ul>

      <hr />

      <h2 id="where-to-get">Where to get fruit</h2>
      <ul>
        <li>Events, missions and daily rewards: enough for a free player to stock a few hundred between events.</li>
        <li>Molly sometimes sells Destiny Fruit ×5 for 90 Dawnium (list price 300).</li>
        <li>The cumulative top-up tiers include fruit too (for example the $10 and $100 tiers).</li>
      </ul>

      <p className="muted">Sources: odds, guarantees, tokens and merchant stock read from game data via Purrwikimania (Destiny Exploration, Top-up ladder).</p>
    </>
  );
}
