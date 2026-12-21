import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const TOTALS = [
  ['+1% (Epic)', '10%', '20%', '24%'],
  ['+1.5% (Legendary)', '15%', '30%', '36%'],
  ['+3% (Mythic)', '30%', '60%', '72%'],
  ['+7% (Mythic)', '70%', '140%', '168%'],
];

const S2 = [
  ['Golden Dumplings', 'Mythic', '+7% SPD', 'Terrain Quest: ATK +40%, DMG Boost +40%', 'Golden Ganoderma ×16, Tidal Octopus ×4, Mustard Greens ×2, Exquisite Meat ×1'],
  ['Surf & Turf Hotpot', 'Mythic', '+3% SPD', 'Terrain Quest: DMG RES +40%', 'Golden Ganoderma ×6, Archclaw Crab ×4, Exquisite Meat ×1'],
  ['Victory Feast', 'Legendary', '+1.5% DEF', 'Terrain Quest: DEF +30%', "Giant Claws ×5, Devil's Chili ×5, Prime Meat ×2"],
  ['Crispy Gold', 'Legendary', '+1.5% DEF', 'Daily Dungeon: Crit +30% (1 run)', 'Prime Bamboo Shoot ×5, Giant Claws ×5, Prime Meat ×2'],
  ['Braised Meat & Tender Bamboo', 'Epic', '+1% ATK', 'Daily Dungeon: ATK +20% (1 run)', 'Bamboo Shoot ×10, Tender Meat ×2'],
  ['Honeyed Bean Cake', 'Epic', '+1% HP', 'Daily Dungeon: DMG Boost +20% (1 run)', 'Crunchy Beans ×5, Honey ×5'],
  ['Braised Meatballs', 'Epic', '+1% ATK', 'Fantasia Ascent, Bond Odyssey: ATK +20% (2 battles)', 'Chili Pepper ×10, Tender Meat ×2'],
  ['Soy-Braised Meat', 'Epic', '+1% HP', 'Fantasia Ascent, Bond Odyssey: HP +20% (2 battles)', 'Crunchy Beans ×10, Sugar ×2, Tender Meat ×2'],
];

const DUNGEON = [
  ['Rounberry Wine', 'Verdantglade', 'SPD +20%', '+1% SPD'],
  ['Solar Halo', 'Cinder Ridge', 'Healing Boost +30%', '+1.5% SPD'],
  ["Ocean's Bounty Platter", 'Aqualis', 'Block Rate +20%', '+1% HP'],
  ['Braised Meat & Tender Bamboo', 'Loong Haven', 'ATK +20%', '+1% ATK'],
  ['Honeyed Bean Cake', 'Loong Haven', 'DMG Boost +20%', '+1% HP'],
  ['Crispy Gold', 'Loong Haven', 'Crit +30%', '+1.5% DEF'],
];

const RECOVERY = [
  ['Verdantglade', 'Green Riceball', '1,000'],
  ['Cinder Ridge', 'Chargrilled Mushroom', '5,000'],
  ['Aqualis (Season 1)', 'Verdant Dew', '15,000'],
  ['Loong Haven (Season 2)', "Shepherd's Purse Pancake", '45,000'],
  ['Aethyris (Season 3)', 'Starlight Bread', '135,000'],
  ['Harpadia (Season 4)', 'Milky Popcorn', '400,000'],
  ['Ignis (Season 5)', 'Vanilla Cream Bun', '1,200,000'],
];

export default function Page() {
  return (
    <>
      <p>Food does three things: heals, gives temporary buffs in certain modes, and most importantly <strong>adds permanent stats every time you eat it</strong>. Over 60 dishes carry that permanent part, and how you eat decides how much of it you actually get.</p>

      <hr />

      <h2 id="permanent">Permanent stats</h2>
      <p>Every dish with a permanent bonus gives a fixed amount per meal, by rarity: Epic +1%, Legendary +1.5%, Mythic +3% or +7% (ATK, DEF, HP or SPD depending on the dish). That amount fades with the number of times you've eaten <strong>that same dish</strong>:</p>
      <table className="data-table">
        <thead>
          <tr><th>Meals of that dish</th><th>Efficiency</th></tr>
        </thead>
        <tbody>
          <tr><td>1–10</td><td>100%</td></tr>
          <tr><td>11–30</td><td>50%</td></tr>
          <tr><td>31–50</td><td>20%</td></tr>
          <tr><td>51+</td><td>5%</td></tr>
        </tbody>
      </table>
      <p>Added up, each dish gives in total:</p>
      <table className="data-table">
        <thead>
          <tr><th>Per meal</th><th>After 10 meals</th><th>After 30</th><th>After 50</th></tr>
        </thead>
        <tbody>
          {TOTALS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody>
      </table>

      <Alert type="gold" title="Eat many different dishes, 10 of each first">
        <p>The fade is counted per dish. The 11th meal of one dish is worth half the first meal of another. With 40 meals of +1% ATK dishes: one dish 40 times gives 22%, four different dishes 10 times each give 40%.</p>
        <p>The best order: bring every dish you have a recipe for to 10 meals, then to 30, then to 50.</p>
      </Alert>

      <p>Pick stats by role: DPS want ATK, tanks DEF and HP. SPD helps every class because it decides who acts first (see the SPD section in each class guide, for example <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>). Epic dishes use cheap ingredients, which makes them the easiest first 10 meals.</p>

      <h3 id="season-2">Season 2 dishes (Loong Haven)</h3>
      <table className="data-table">
        <thead>
          <tr><th>Dish</th><th>Rarity</th><th>Permanent per meal</th><th>Temporary buff</th><th>Ingredients</th></tr>
        </thead>
        <tbody>
          {S2.map((r) => <tr key={r[0]}><td><strong>{r[0]}</strong></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>)}
        </tbody>
      </table>
      <p>Each dish is learned from its recipe scroll (for example <Tip>Recipe: Golden Dumplings</Tip>). <Tip>Bamboo Shoot</Tip>, <Tip>Beans</Tip> and <Tip>Giant Claws</Tip> come from gathering spots in Loong Haven; the better versions (<Tip>Prime Bamboo Shoot</Tip>, <Tip>Crunchy Beans</Tip>, <Tip>Archclaw Crab</Tip>) drop 30% of the time.</p>

      <hr />

      <h2 id="temporary">Temporary buffs</h2>
      <p>Each buff dish only works in the modes written on it: Terrain Quest, Daily Dungeon, Fantasia Ascent, Bond Odyssey, Crucible of Hieromon, Raid: Chaos Tyrant, Split Mirage… Eat it right before entering that mode so the buff isn't wasted. Dishes with a permanent bonus still add it as usual.</p>
      <p>Daily Dungeon dishes are worth saving for hard runs (going for an S rating or opening a new difficulty). One serving lasts a whole dungeon run:</p>
      <table className="data-table">
        <thead>
          <tr><th>Dish</th><th>Kingdom</th><th>Dungeon buff</th><th>Permanent</th></tr>
        </thead>
        <tbody>
          {DUNGEON.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>)}
        </tbody>
      </table>
      <p>More on dungeons in the <Link to="/guides/sword-x-staff-resources?tab=dungeon">Daily Dungeon guide</Link>.</p>

      <hr />

      <h2 id="recovery">Healing dishes</h2>
      <p>Each kingdom unlocks a healing dish. One cook makes 50 servings that restore 8% HP plus a flat amount. Newer dishes heal far more, so always cook the latest kingdom's:</p>
      <table className="data-table">
        <thead>
          <tr><th>Kingdom</th><th>Dish</th><th>Restores</th></tr>
        </thead>
        <tbody>
          {RECOVERY.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>8% + {r[2]} HP</td></tr>)}
        </tbody>
      </table>
      <p>The Loong Haven dish takes <Tip>Salt</Tip> ×2 and <Tip>Mustard Greens</Tip> ×4. You can eat healing dishes at the rest camp inside a dungeon to start the boss fight at full HP.</p>

      <hr />

      <h2 id="ingredients">Ingredients and recipes</h2>
      <ul>
        <li><strong>Map gathering</strong>, up to 20 Rare, 10 Epic and 5 Legendary ingredients a day. Each kingdom has three of its own (see the <Link to="/guides/sword-x-staff-resources?tab=stamina">Stamina guide</Link>). Epic and Legendary ingredients are what the permanent dishes need, so take the full limit every day.</li>
        <li><strong>Recipes</strong>: the Arena shop, Guild Clash rewards, the Auction House (for <Tip>Luminium</Tip>), and the <Tip>Mysterious Merchant</Tip>'s cooking shop (10% of his visits; one dish or recipe plus two ingredients).</li>
        <li><strong>Mythic-dish ingredients</strong> (like Loong Haven's <Tip>Golden Ganoderma</Tip> and <Tip>Archclaw Crab</Tip>) show up in the Mysterious Merchant's cooking shop for 27–40 Dawnium after discount.</li>
        <li><strong>Cooked dishes</strong> are also sold at the Auction House. Event dishes (like Gilded Mooncake, +3% ATK) are only around during their event.</li>
      </ul>

      <p className="muted">Sources: recipes, effects, fade curve and gathering limits read from game data via Purrwikimania (Cookbook, Gathering map).</p>
    </>
  );
}
