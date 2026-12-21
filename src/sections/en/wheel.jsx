import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const VAULTS = [
  ['Verdantglade', '3'],
  ['Cinder Ridge', '4'],
  ['Aqualis', '5'],
  ['Loong Haven', '5'],
  ['Aethyris, Harpadia, Ignis', '5 each'],
];

const WHEELS = [
  ['Verdantglade', 'Damp Cliff', <><Tip>Auroral Elemental Badge</Tip>, then <Tip>Mythic Auroral Badge</Tip></>],
  ['Verdantglade', 'Jungle Camp', <Tip>Skill Shard Voucher</Tip>],
  ['Cinder Ridge', 'Mount Chestnut', 'Fantomon Aptitude materials'],
  ['Cinder Ridge', 'Stormcliff', <Tip>Skill Shard Voucher</Tip>],
  ['Cinder Ridge', 'Boulder Settlement', 'Dawnium, a gamble (top prize 2,880)'],
  ['Aqualis', 'Coral Settlement', <><Tip>Auroral Elemental Badge</Tip>, then <Tip>Mythic Auroral Badge</Tip></>],
  ['Aqualis', 'Vine Jungle', 'Dawnium, a gamble (top prize 2,880)'],
];

export default function Page() {
  return (
    <>
      <p>The Wheel of Destiny is a set of wheels scattered across the map, spun with <Tip>Lucky Ticket</Tip>s. Each wheel has its own prizes, but the thing most worth taking from almost all of them is the <Tip>Gateway Key</Tip>.</p>

      <hr />

      <h2 id="gateway-key">Why the Gateway Key matters</h2>
      <p>Every kingdom has a few <strong>key vaults</strong> sealed behind stone gates that only a Gateway Key opens (each gate uses up 1 key). No character level gets you in without one.</p>
      <table className="data-table">
        <thead>
          <tr><th>Kingdom</th><th>Key vaults</th></tr>
        </thead>
        <tbody>
          {VAULTS.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
        </tbody>
      </table>
      <ul>
        <li>Each vault holds a <strong>Lost Goddess Statue</strong> that adds 1% to one resource's yield (<Tip>Raw Ore</Tip>, <Tip>Chrono Sand</Tip>, <Tip>Battle Essence</Tip>, <Tip>Rolla</Tip>, <Tip>Basic Treats</Tip>…). Small, but it lasts forever.</li>
        <li>Some vaults also have 1–2 keys lying inside.</li>
        <li>Other key sources: the kingdom shop at levels 3 and 4 (1 key each), the Festival Shop during the festival event (300 Iridescent Seashell), and the Battle Pass advanced track. Beyond those, the wheels are the main source.</li>
      </ul>
      <Alert type="red" title="Take the key first, then move on">
        <p>On every wheel that has a key, spin until you get it, then move to the next wheel. Only once you have keys for every vault is it worth spinning for anything else.</p>
      </Alert>

      <hr />

      <h2 id="tickets">Where Lucky Tickets come from</h2>
      <ul>
        <li><strong>Kingdom shops:</strong> shop levels 2, 3 and 4 each sell 1 ticket for 3,000 of that kingdom's currency (see the Kingdom Shop part of the <Link to="/guides/sword-x-staff-season-primostar">Season & Primostar guide</Link>).</li>
        <li><strong>Events:</strong> login rewards and the $0.99 pack (with 60 Luminium and 2 <Tip>Destiny Fruit</Tip>).</li>
        <li><strong>Molly</strong> (the Destiny Fruit merchant) sometimes sells one for 90 <Tip>Dawnium</Tip>, 70% off.</li>
        <li><strong>Cumulative top-up tiers</strong> ($75 and $300).</li>
      </ul>

      <hr />

      <h2 id="wheels">Keys done: what to spin for on each wheel</h2>
      <table className="data-table">
        <thead>
          <tr><th>Kingdom</th><th>Wheel</th><th>Go for</th></tr>
        </thead>
        <tbody>
          {WHEELS.map((r) => <tr key={r[1]}><td>{r[0]}</td><td><strong>{r[1]}</strong></td><td>{r[2]}</td></tr>)}
        </tbody>
      </table>
      <ul>
        <li><strong>Auroral badges</strong> are relic draws. Auroral Elemental Badge ×10 lists at 450 Dawnium at Molly's and Mythic Auroral Badge ×5 at 500, so getting them from a wheel is a great deal.</li>
        <li><strong>Skill Shard Voucher</strong> is rare and trades for the skill shards you need, so on wheels that have it, aim for nothing else.</li>
        <li><strong>Mount Chestnut</strong>: Aptitude materials never go to waste (every pet has 10 Aptitude pages, see the <Link to="/guides/sword-x-staff-resources?tab=fantomon">Fantomon tab</Link>). A good place for tickets early on.</li>
        <li><strong>Dawnium wheels</strong> (Boulder Settlement, Vine Jungle): mostly small prizes, and the 2,880 top prize is hard to hit. Only spin them once you've taken everything worthwhile from the other wheels.</li>
      </ul>
      <p>Later kingdoms (Loong Haven onward) have their own wheels. The rule stays the same: keys first, then Auroral badges and Skill Shard Vouchers, Dawnium last.</p>

      <p className="muted">Sources: key vault counts, Lost Goddess Statues and key sources read from map and shop data via Purrwikimania (Maps, Kingdom Shops, Destiny Exploration, Top-up ladder).</p>
    </>
  );
}
