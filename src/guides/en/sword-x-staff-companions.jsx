import { CompanionTable } from '../../components/guide';

export default function Page() {
  return (
    <>
      <p>Companions give you passive stats as their Affinity grows. Percent stats such as <strong>DMG Boost</strong>, <strong>DMG RES</strong> and <strong>Crit Rate</strong> only unlock at certain levels, so raise a few companions that suit your class to Lv 50 first, then push them toward 100.</p>
      <p>Pick a class line, filter by the stat you need, then tap a companion’s portrait to see their stats at every milestone and their combat skills.</p>
      <CompanionTable />
    </>
  );
}
