import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const LADDER = [
  ['1–2', '60', '12'],
  ['3–4', '100', '20'],
  ['5–6', '150', '30'],
  ['7–8', '200', '40'],
  ['9', '250', '50'],
  ['10–20', '300', '60'],
];

const BUDGET = [
  ['1', '240', '20'],
  ['2', '480', '40'],
  ['3', '880', '60'],
  ['4', '1,280', '80'],
  ['6', '2,480', '120'],
  ['9', '5,080', '180'],
];

export default function Page() {
  return (
    <>
      <p><Tip>Dawnium</Tip> doesn't pull characters the way premium currency does in most gacha games. It buys resources, and each thing it buys lasts a different length of time. Once you see that, you know how much to put into each one.</p>

      <table className="data-table">
        <thead>
          <tr><th>What you buy</th><th>How long it lasts</th></tr>
        </thead>
        <tbody>
          <tr><td>Dungeon gear shards (Trading House), extra dungeon runs</td><td>Until the next dungeon opens (about 13 days in Season 2)</td></tr>
          <tr><td>Material Realm tools</td><td>Until the season ends: what you dig up buys Season Levels, and Season Levels reset with the season. Part of it comes back as Primostars.</td></tr>
          <tr><td>Relic draws, Fantomons, skills</td><td>Forever</td></tr>
        </tbody>
      </table>
      <p>The rule: buy Realm tools at a level you can <strong>keep up every day until the season ends</strong>, and put the rest into what lasts forever.</p>

      <hr />

      <h2 id="permanent">What lasts forever: fixed prices</h2>
      <table className="data-table">
        <thead>
          <tr><th>Item</th><th>Price</th><th>Used for</th></tr>
        </thead>
        <tbody>
          <tr><td><Tip>Rare Auroral Badge</Tip></td><td>8 each (80 for 10)</td><td>10 = 1 Rare Aeonic Gacha capsule (relic draw)</td></tr>
          <tr><td><Tip>Bond Trinket</Tip></td><td>160</td><td>Summoning Fantomons at the tree</td></tr>
          <tr><td><Tip>Stellatie</Tip></td><td>100</td><td>Goddess Prayer, for skills</td></tr>
        </tbody>
      </table>
      <p>The price stays the same however many you buy. Relics, relic stars, Fantomons and skills carry into every later season (only their Season Levels reset). Most players start with relic draws, because relics are what gets them past a dungeon they're stuck on.</p>

      <hr />

      <h2 id="realm-tools">Material Realm tools</h2>
      <p>Every swing costs 1 tool, and there are no free swings. Each Realm uses its own tool:</p>
      <table className="data-table">
        <thead>
          <tr><th>Tool</th><th>Realm</th><th>Gives</th><th>Used for</th></tr>
        </thead>
        <tbody>
          <tr><td><Tip>Iron Hammer</Tip></td><td>Ironvein Pit</td><td><Tip>Raw Ore</Tip>, <Tip>Refined Ore</Tip></td><td>Gear enhancement</td></tr>
          <tr><td><Tip>Gold Pickaxe</Tip></td><td>Gilded Depths</td><td><Tip>Rolla</Tip>, sometimes Dawnium</td><td>Enhancement, shops, relics</td></tr>
          <tr><td><Tip>Worn Knuckles</Tip></td><td>Dread Hollow</td><td><Tip>Battle Essence</Tip></td><td>Skill levels</td></tr>
          <tr><td><Tip>Sand Shovel</Tip></td><td>Dustfall Dune</td><td><Tip>Chrono Sand</Tip></td><td>Relic levels</td></tr>
        </tbody>
      </table>
      <p><strong>Free every day:</strong> 5 Iron Hammers and 5 Gold Pickaxes (the "buy 2 items at the Vendor Booth" task), 5 Worn Knuckles (spend 30 Stamina), 5 Sand Shovels from Fantasia Ascent and 5 more from Vista Dispatch (opens in Season 3).</p>

      <h3 id="tool-prices">Prices climb through the day</h3>
      <p>Each purchase gives 5 tools, up to 20 purchases a day per tool. Each tool has its own price ladder, which resets daily:</p>
      <table className="data-table">
        <thead>
          <tr><th>Purchase</th><th>Price (5 tools)</th><th>Per tool</th></tr>
        </thead>
        <tbody>
          {LADDER.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>The last purchase costs 5 times the first. All 20 purchases of one tool cost 4,570 Dawnium for 100 tools. The same 4,570 spread over all four tools, cheapest purchase first, buys 165 tools with 240 left over. So <strong>buy the cheap purchases of every tool before the expensive purchases of any tool</strong>.</p>
      <table className="data-table">
        <thead>
          <tr><th>Purchases of each tool (all 4)</th><th>Dawnium a day</th><th>Extra tools a day</th></tr>
        </thead>
        <tbody>
          {BUDGET.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>Pick a row you can hold every day until the season ends. Buying heavily for a few days and then stopping is worse than buying evenly, because the cheap purchases of the days you skip never come back.</p>
      <p>To see how many Primostars that pace earns by the end of the season, use the <Link to="/guides/sword-x-staff-season-primostar">Season & Primostar guide</Link>.</p>

      <h3 id="rolla">Short on Rolla: Pickaxe or the Rolla shop?</h3>
      <p>The Rolla shop sells 1,500 Rolla × your promotion factor per purchase (Champion I is ×10, so 15,000 Rolla), at 30 Dawnium for the first 5 purchases, 50 for the next 5, then 100. A Gold Pickaxe swing gives about 880 × your promotion factor (8,800 at Champion I), and 5% of the veins are Dawnium veins that also pay 110 Dawnium per swing. In Rolla per Dawnium:</p>
      <table className="data-table">
        <thead>
          <tr><th>Purchase</th><th>Rolla per Dawnium</th></tr>
        </thead>
        <tbody>
          <tr><td>Pickaxe, 60 purchase</td><td>~730</td></tr>
          <tr><td>Rolla shop, 30 purchase</td><td>500</td></tr>
          <tr><td>Pickaxe, 100 purchase</td><td>~440</td></tr>
          <tr><td>Rolla shop, 50 purchase / Pickaxe, 150 purchase</td><td>~300</td></tr>
          <tr><td>Pickaxe, 200 purchase</td><td>~220</td></tr>
          <tr><td>Rolla shop, 100 purchase / Pickaxe, 300 purchase</td><td>~150</td></tr>
        </tbody>
      </table>
      <p>The ratio doesn't change with rank, since both scale with the same factor. A sensible order: the first 2 Pickaxe purchases, the 5 Rolla-shop purchases at 30, then Pickaxe at 100.</p>

      <hr />

      <h2 id="dungeon">Dungeons and gear</h2>
      <ul>
        <li><strong>Extra dungeon runs:</strong> 2 a day, at 100 and 150. Details in the <Link to="/guides/sword-x-staff-resources?tab=dungeon">Daily Dungeon tab</Link>.</li>
        <li><strong>Trading House:</strong> one Mythic shard trades for 10–300 Dawnium, one Divine shard for 10–500 (up to 1,500 for a kingdom's last Divine set). 100 shards make a piece of your choice. You can also sell your own dungeon shards here for Dawnium.</li>
      </ul>
      <p>A Legendary drop takes its Season Level from your Season Character Level on the day it drops (about 2 Season Levels per level of yours). Dungeon Mythic and Divine pieces have a fixed Season Level per dungeon. So as you level, Legendary drops catch up with the main stat of older dungeon gear and only trail on quality (Legendary +42%, Mythic +62%, Divine +80% stats).</p>
      <p>That leads to two ways to play it (from QY Maple on the game's Discord):</p>
      <ul>
        <li><strong>Power focus:</strong> wear Legendary gear, sell your dungeon shards for Dawnium, and spend it on relics, Fantomons and skills. You start every season stronger, but give up special lines and some Power in PvP. You can keep a few Mythic pieces just for their lines.</li>
        <li><strong>Combat focus:</strong> wear the newest dungeon's gear every time one opens. It fights above its Power in dungeons and PvP, but leaves less Dawnium for what lasts. The budget version uses Mythic instead of Divine (Divine has 11% more main stat plus a set bonus).</li>
      </ul>
      <p>If your class is weak this season, skip the gear race: special lines move to a later season's piece, and the Dawnium goes into what lasts.</p>

      <hr />

      <h2 id="guild">Guild donations</h2>
      <table className="data-table">
        <thead>
          <tr><th>Donation</th><th>Cost</th><th>You get</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Free</td><td rowSpan={5}>300 Guild Tokens and 10 Contribution each; the guild gets 500 of each resource</td></tr>
          <tr><td>2</td><td>20</td></tr>
          <tr><td>3</td><td>50</td></tr>
          <tr><td>4</td><td>100</td></tr>
          <tr><td>5</td><td>200</td></tr>
        </tbody>
      </table>
      <p>The guild shop sells <Tip>Bond Trinket</Tip> for 800 Guild Tokens (weekly limit). Donations 2 and 3 give 600 tokens for 70 Dawnium, far cheaper than buying a Bond Trinket outright (160). Donation 5 is 200 Dawnium for 300 tokens and only worth it when your guild needs the resources.</p>
      <p>The guild shop also sells livestock for the guild farms (<Tip>Stone Sheep</Tip>, <Tip>Steely Chicken</Tip>, <Tip>Resilient Sprout</Tip> and their higher tiers). The harvest is <Tip>Basic Treats</Tip> and Fantomon Aptitude materials, so pick the kind that matches the Aptitude tree you're short on (see the <Link to="/guides/sword-x-staff-resources?tab=fantomon">Fantomon tab</Link>).</p>

      <hr />

      <h2 id="merchants">Destiny Fruit merchants</h2>
      <Alert type="red" title="Always keep some Dawnium back">
        <p>Using <Tip>Destiny Fruit</Tip> can spawn a merchant. They wait on the map for 5 minutes, the shop stays open for 1 hour, and everything is on sale. If you're out of Dawnium then, you miss it. Keep at least 1,000–2,000 Dawnium.</p>
      </Alert>
      <ul>
        <li><strong>Molly:</strong> her badge shop always has <Tip>Rare Auroral Badge</Tip> ×10 for 16–24 (normally 80). Sometimes Legendary Auroral Badge ×10 for 180 or Mythic ×5 for 200. Her sundries shop has Destiny Fruit ×5 for 90 and <Tip>Stellatie</Tip> at 20–50% off.</li>
        <li><strong>Mysterious Merchant:</strong> Epic relics 90–240, Legendary 240–640, Mythic 720–1,920; skills of your class (Epic 135–360, Legendary 405–1,080); more rarely a Legendary Fantomon (420–1,260) or a Mythic one (1,440–4,320).</li>
      </ul>

      <hr />

      <h2 id="arena">Arena: a Dawnium source</h2>
      <p>The arena pays Dawnium every day by rank. When several servers share one arena (Server Rally), every rank pays more:</p>
      <table className="data-table">
        <thead>
          <tr><th>Rank</th><th>1 server</th><th>16+ servers</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>200</td><td>300</td></tr>
          <tr><td>21–50</td><td>100</td><td>180</td></tr>
          <tr><td>101–200</td><td>80</td><td>140</td></tr>
          <tr><td>501–1000</td><td>60</td><td>100</td></tr>
          <tr><td>2001–5000</td><td>40</td><td>80</td></tr>
        </tbody>
      </table>
      <p>The season end pays more on top (rank 1: 500 to 2,500 depending on the number of servers). Climbing the arena is a steady Dawnium income, plus Arena Tokens for the Arena shop (the only place that sells <Tip>Kels</Tip>).</p>

      <hr />

      <h2 id="daily-order">Daily spending order</h2>
      <ol>
        <li>Keep a reserve for merchants.</li>
        <li>Guild donations 2 and 3 (70).</li>
        <li>Extra dungeon runs if you're farming gear (250).</li>
        <li>Realm tools: the cheap purchases of all 4, up to the pace you can hold until the season ends (table above).</li>
        <li>The rest: relic draws, Bond Trinkets, Stellatie.</li>
      </ol>
      <p>Vendor Booth each day: buy 2 items to finish the task (it pays 5 Hammers and 5 Pickaxes) and grab the free Stamina. Buy anything else only when it's cheaper than the fixed prices above.</p>

      <p className="muted">Sources: prices and reward tables read from game data via Purrwikimania (Material Realms, Primostars, Arena, Guild, Destiny Exploration); the two gear paths from QY Maple's write-up.</p>
    </>
  );
}
