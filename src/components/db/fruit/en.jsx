import { Tip } from '../../guide';
import { ROWS } from './rows.js';

const NOTE = {
  lv40: 'from level 40',
  relic: 'a relic from the kingdom you stand in',
  bounty: "once the kingdom's bounties are open",
  event: 'only during an event, at most 20 in all',
};

export default function Page() {
  return (
    <>
      <p>Each <Tip>Destiny Fruit</Tip> exploration costs 1 fruit. The game rolls a rarity tier first, then one outcome inside it; every fruit rolls on its own, with no streaks or "due" outcomes beyond the guarantees. The second column is during an event: the event tier joins the pool and every other chance shrinks a little.</p>
      <table className="data-table">
        <thead>
          <tr><th>Outcome</th><th>Normal day</th><th>During an event</th><th>Guarantee / note</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([name, base, ev, extra, tier]) => (
            <tr key={name}>
              <td>{tier ? <strong>{name}</strong> : <span style={{ paddingLeft: '1em' }}>{name}</span>}</td>
              <td>{tier ? <strong>{base}</strong> : base}</td>
              <td>{tier ? <strong>{ev}</strong> : ev}</td>
              <td className="muted">{NOTE[extra] || (extra ? `guaranteed every ${extra}` : '')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Guarantees are per tier: if a tier hasn't come up in that many fruits, the last one is guaranteed to (any outcome in that tier). An account's very first exploration is always an Epic Chest. When an outcome can't appear where you stand, its share goes to the rest of its tier, so the in-game odds screen can differ slightly from this table.</p>
      <p className="muted">Source: the game's own weights, compiled by Purrwikimania (Destiny Exploration).</p>
    </>
  );
}
