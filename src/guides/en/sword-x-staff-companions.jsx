import { CompanionTable } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Companions give you passive stats as their Affinity grows. The percent stats are the part worth raising, and they step up every 10 levels. Lv 50 already gives about half of the Lv 100 value: the main stat is usually <strong>10–12%</strong> at Lv 50 and <strong>19–21%</strong> at Lv 100, while side stats such as <strong>Crit Rate</strong> and <strong>DMG Boost</strong> are 1% at Lv 50 and 2% at Lv 100. So raise a few companions that suit your class to Lv 50 first, then push them toward 100.</p>
      <h2 id="by-line">What each line is good at</h2>
      <ul>
        <li><strong>Duelist and Sorcerer</strong> are the damage lines. Almost every companion here has <strong>DMG Boost</strong>, and most also have <strong>Crit Rate</strong>. The main stat is usually <strong>SPD%</strong> or <strong>ATK%</strong>. Filter by the stat you are short on and raise the ones at the top.</li>
        <li><strong>Knight</strong> has no DMG Boost or Crit Rate. Instead it gives <strong>DEF%</strong>, <strong>HP%</strong>, <strong>DMG RES</strong> and <strong>Block Rate</strong>, exactly what a tank needs.</li>
        <li><strong>Sage</strong> mostly gives <strong>HP%</strong> and <strong>DMG RES</strong>, and about half of its companions add <strong>Healing Boost</strong>. <strong>Dorra</strong> (Harpadia) is the exception: she alone carries 10 different percent stats, including ATK 15%, DMG Boost 2% from Lv 50 and DMG RES 4% at Lv 100. Prioritise her once she is unlocked.</li>
      </ul>
      <p>Pick a class line, filter by the stat you need, then tap a companion’s portrait to see their stats at every milestone, the gift type they like and their combat skills.</p>
      <CompanionTable />
    </>
  );
}
