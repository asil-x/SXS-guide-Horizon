import { Link } from 'react-router-dom';
import { Alert, Tip } from '../../components/guide';

const SLOTS = ['Main', 'Off-Hand', 'Helmet', 'Armor', 'Boots'];
const GEMS = [
  ['T10 Ruby', 'ATK', '18%', '136.7%', ['Main', 'Off-Hand', 'Boots']],
  ['T10 Sapphire', 'DEF', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Armor']],
  ['T10 Beryl', 'HP', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Armor']],
  ['T10 Citrine', 'SPD', '18%', '136.7%', ['Off-Hand', 'Helmet', 'Boots']],
  ['T10 Obsidian', 'ATK + DMG Boost', '15.5% + 0.5%', '131.7% + 1%', ['Main', 'Off-Hand']],
  ['T10 Moonstone', 'DEF + DMG RES', '15.5% + 0.5%', '131.7% + 1%', ['Off-Hand', 'Armor']],
  ['T10 Amethyst', 'SPD + Crit Rate', '15.5% + 1%', '131.7% + 2%', ['Main', 'Off-Hand', 'Boots']],
  ['T10 Amber', 'HP + Healing Boost', '15.5% + 2%', '131.7% + 4%', ['Off-Hand', 'Helmet', 'Boots']],
];
const COMBINE = [
  ['T6', 'T5 + T5', '100%', '–'],
  ['T7', 'T6 + T5', '36%', '2'],
  ['T8', 'T7 + T5', '18%', '5'],
  ['T9', 'T8 + T5', '8%', '11'],
  ['T10', 'T9 + T5', '4%', '23'],
  ['T11', 'T10 + T10', '100%', '–'],
  ['T12', 'T11 + T10', '36%', '2'],
  ['T13', 'T12 + T10', '32%', '3'],
  ['T14', 'T13 + T10', '24%', '5'],
  ['T15', 'T14 + T10', '15%', '8'],
];
const COST = [['T6', '2'], ['T7', '4'], ['T8', '8'], ['T9', '16'], ['T10', '31'], ['T11', '63'], ['T12', '127']];

export default function Page() {
  return (
    <>
      <p>Gems go into gear sockets to add stats. The single most important thing to know: a gem adds a <strong>percent of your base stat</strong> (the part from level, rank and class, before gear), not a percent of your total. So gems grow as you level, and they compare differently from gear lines.</p>
      <ul>
        <li>Gems open at <strong>Lv 100</strong>.</li>
        <li>Each piece has up to 5 sockets, opening at enhancement +1, +130, +160 and +190. <strong>The season sets how many you can use</strong>: 1 in Season 1, 2 in Season 2, 3 in Season 3, 4 in Seasons 4–6. Seasons 1–4 combine up to T12, Seasons 5–6 up to T13.</li>
        <li>Gems work in every season. When you replace gear, move the gems from the old piece to the new one.</li>
      </ul>

      <hr />

      <h2 id="types">The eight gems</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Gem</th><th>Stat</th><th className="num">T5</th><th className="num">T10</th>{SLOTS.map((s) => <th key={s} style={{ textAlign: 'center' }}>{s}</th>)}</tr></thead>
          <tbody>
            {GEMS.map(([name, stat, t5, t10, slots]) => (
              <tr key={name}>
                <td><Tip>{name}</Tip></td><td>{stat}</td><td className="num">{t5}</td><td className="num">{t10}</td>
                {SLOTS.map((s) => <td key={s} style={{ textAlign: 'center' }} className={slots.includes(s) ? '' : 'muted'}>{slots.includes(s) ? '✓' : '–'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">The first percent is of your base stat; the second part of a paired gem is a plain percent (DMG Boost, Crit Rate…). The off-hand takes every gem.</p>

      <h3 id="single-or-dual">Single-stat or paired gems</h3>
      <p>At the same tier, a single-stat gem gives 5% more of the base stat (T10 Ruby 136.7% base ATK, T10 Obsidian 131.7% + 1% DMG Boost). That sounds like a win for single-stat gems, but in practice <strong>paired gems are almost always better</strong>:</p>
      <ul>
        <li>Base stats are a small part of your total once you have gear. A top Templar at Lv 156 has 1.76 million ATK, while the level-based ATK at Lv 156 is only about 36,000. The 5% base-stat gap is worth about 0.1–0.3% of total ATK.</li>
        <li>The second part of a paired gem adds straight in: +1% DMG Boost is about +0.6% damage, +2% Crit Rate about +1% damage, and +1% DMG RES cuts damage taken directly.</li>
        <li>Use single-stat gems only in sockets where the right paired gem cannot go, or early on while your gear is still weak.</li>
      </ul>

      <h3 id="by-role">Suggested sockets by role</h3>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Slot</th><th>DPS (Duelist, Sorcerer, Erosion Sage)</th><th>Tank (Knight)</th><th>Healer (Sage)</th></tr></thead>
          <tbody>
            <tr><td>Main</td><td>Obsidian</td><td>Amethyst (SPD to taunt early) or Obsidian</td><td>Obsidian or Amethyst</td></tr>
            <tr><td>Off-Hand</td><td>Obsidian or Amethyst</td><td>Moonstone</td><td>Amber</td></tr>
            <tr><td>Helmet</td><td>Citrine</td><td>Beryl or Sapphire</td><td>Amber</td></tr>
            <tr><td>Armor</td><td>Moonstone (less fragile)</td><td>Moonstone</td><td>Beryl or Moonstone</td></tr>
            <tr><td>Boots</td><td>Amethyst</td><td>Citrine or Amethyst</td><td>Amber</td></tr>
          </tbody>
        </table>
      </div>
      <p>The helmet takes no offensive gem, so DPS put Citrine (SPD) there. Build-specific advice is in each class guide: <Link to="/guides/sword-x-staff-how-to-play-duelist">Duelist</Link>, <Link to="/guides/sword-x-staff-how-to-play-knight">Knight</Link>, <Link to="/guides/sword-x-staff-how-to-play-sorcerer">Sorcerer</Link>, <Link to="/guides/sword-x-staff-how-to-play-sage">Sage</Link>.</p>

      <hr />

      <h2 id="combining">Combining gems</h2>
      <h3 id="t1-t5">T1 to T5: the Alchemy Pot, free and never fails</h3>
      <p>3 T1 → T2, 3 T2 → T3, 2 T3 → T4, 2 T4 → T5. One T5 costs 36 T1.</p>

      <h3 id="t6-up">T6 and up: the Gem-Smith in Cinder Ridge</h3>
      <p>Each attempt uses <strong>1 gem of the tier below of the same kind + 1 secondary</strong> (a T5 up to T10, a T10 from T11). <strong>A failure only costs the secondary</strong>; the main gem is kept.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Makes</th><th>Recipe</th><th className="num">Chance</th><th className="num">Sure after this many fails</th></tr></thead>
          <tbody>{COMBINE.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td className="num">{r[2]}</td><td className="num">{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <Alert type="blue" title="Forge Energy">
        <p>Each failure at a tier adds one step of Forge Energy for that tier (shared by every gem kind). At full energy the next attempt succeeds, and a success empties it. Because the energy is shared, when a tier is close to full, combine the gem kind you need most.</p>
        <p className="muted"><small>The game scripts the first three times an account fails at full energy (with compensation gems), so those first few may not be guaranteed as described.</small></p>
      </Alert>
      <p>Expected T5 gems for one gem of each tier (starting from one T5, with the Forge Energy guarantee):</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr>{COST.map((c) => <th key={c[0]} className="num">{c[0]}</th>)}</tr></thead>
          <tbody><tr>{COST.map((c) => <td key={c[0]} className="num">{c[1]} T5</td>)}</tr></tbody>
        </table>
      </div>
      <ul>
        <li>A T10 costs about <strong>31 T5</strong> (about 1,130 T1). A sensible goal: T10 in your most important sockets first (Obsidian on the main weapon, Amethyst on boots).</li>
        <li>T11 costs about 63 T5 and T12 about 127. Only push to T11–T12 for your best gem once the other sockets have T10.</li>
        <li>Build up lots of T5 first: T5 never fails and feeds every tier from T6 to T10.</li>
      </ul>

      <hr />

      <h2 id="sources">Where gems come from</h2>
      <ul>
        <li><strong>Gem mines</strong> on the kingdom maps: T1 and T2, with a daily limit. Mine them regularly.</li>
        <li><strong>Split Mirage</strong> (opens at Lv 116): gems every day for the highest wave you clear.</li>
        <li><strong>Random Gem Boxes</strong> T1–T5: Beryl, Citrine, Ruby and Sapphire 17.5% each; Amber, Amethyst, Moonstone and Obsidian 7.5% each. Paired gems are much rarer, so do not waste them in sockets that only need a single-stat gem.</li>
        <li><strong>Dungeons, stages and tasks</strong>: Gem Drop works here. The <strong>Astral Pact</strong> gives +5% Gem Drop every 8-milestone cycle (see <Link to="/guides/sword-x-staff-season-primostar">Season & Primostar</Link>).</li>
        <li>Gem packs in the shop.</li>
      </ul>

      <hr />

      <p className="muted"><small>Data: stats per tier, sockets, sockets per season, recipes, chances, Forge Energy and gem box odds from the game data on Purrwikimania; the ATK example from the Holy Radiance leaderboard. Updated December 2026.</small></p>
    </>
  );
}
