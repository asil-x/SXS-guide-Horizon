import SectionTabs from '../../components/guide/SectionTabs.jsx';
import { TABS } from '../sword-x-staff-resources.jsx';
import Dungeon from '../../sections/en/dungeon.jsx';
import Stamina from '../../sections/en/stamina.jsx';
import Fantomon from '../../sections/en/fantomon.jsx';
import Gems from '../../sections/en/gems.jsx';
import Wheel from '../../sections/en/wheel.jsx';
import Dawnium from '../../sections/en/dawnium.jsx';
import Fruit from '../../sections/en/fruit.jsx';

const EN = TABS({ activities: 'Activities', stamina: 'Stamina', cart: 'Cart', shops: 'Shops', Dungeon, Stamina, Fantomon, Gems, Wheel, Dawnium, Fruit });

export default function Page() {
  return <SectionTabs tabs={EN} />;
}
