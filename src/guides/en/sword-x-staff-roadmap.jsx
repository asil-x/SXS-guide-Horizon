import { Alert, Roadmap, RoadmapTable } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Each kingdom opens its content <strong>a set number of days after that kingdom opens on your server</strong>. Enter your server start date below and the calendar turns every milestone into a real date: new kingdoms, Daily Dungeons with the Power each difficulty needs, Class Ascension, season maps, Aeonic Gacha series and Fantomon events.</p>

      <h2 id="lich">Your server calendar</h2>
      <Roadmap />

      <Alert type="blue" title="How days are counted">
        <p>Day 1 is the day the kingdom opens on your server. Each daily reset adds a day, so Day 14 comes 13 resets later.</p>
        <p>While <strong>Nexus Surge</strong> runs on your server, each day counts twice toward the newest kingdom’s timers, so milestones can come early.</p>
        <p>From Aethyris on, kingdoms on global servers usually last <strong>longer</strong> than the game’s list says (about 109–115 days instead of 101), and server merges also move the day you reach a new kingdom. Dates in kingdoms that have not opened yet are <strong>estimates</strong> (marked ≈). If your server reaches a new kingdom a few days earlier or later than shown, move the server start date by the same number of days.</p>
        <p><strong>"Ends"</strong> means: a kingdom ends when the next one opens; a season map ends with the season; a dungeon or relic pool stops being the <strong>newest</strong> when the next one arrives (older dungeons stay playable). Class Ascension, Fantomons and level unlocks are <strong>permanent</strong>.</p>
      </Alert>

      <h2 id="thang-chuc">Class Ascension requirements</h2>
      <p>You need the character level to reach the tutor, your current class at the level shown, and the <strong>Total Class level</strong> (the sum of all your class levels).</p>
      <RoadmapTable kind="ascension" />

      <h2 id="mua-giai">Seasons and kingdom lengths</h2>
      <p>A season starts for your character once you reach its level, whatever day the kingdom is on. The same level opens the kingdom’s second dungeon and your <strong>Season Power</strong>.</p>
      <RoadmapTable kind="seasons" />

      <h2 id="nguon">Sources</h2>
      <p>Opening days and Power per difficulty: <a href="https://www.purrwikimania.com/timeline" target="_blank" rel="noreferrer">Purrwikimania</a> (checked against the <a href="https://eog.gg/games/sword-x-staff/#roadmap" target="_blank" rel="noreferrer">EOG.GG Roadmap</a>). Kingdom unlock items, server merges and ascension requirements: <a href="https://qymaple.github.io/sxs-research-global/maple-sxs-timeline.html" target="_blank" rel="noreferrer">QY Maple’s timeline</a>. Season 1–2 red drop multipliers: Guild Horizon’s sheet.</p>
    </>
  );
}
