// Trang gộp: bảng ưu tiên của Horizon + Daily Dungeon, Stamina, Fantomon, Gem, Wheel of Destiny, Dawnium, Destiny Fruit.
// Nội dung từng tab nằm ở src/sections/vi/*.jsx (bản EN: src/sections/en/*.jsx).
import SectionTabs from '../components/guide/SectionTabs.jsx';
import ResourcePriority from '../components/guide/ResourcePriority.jsx';
import Dungeon from '../sections/vi/dungeon.jsx';
import Stamina from '../sections/vi/stamina.jsx';
import Fantomon from '../sections/vi/fantomon.jsx';
import Gems from '../sections/vi/gems.jsx';
import Wheel from '../sections/vi/wheel.jsx';
import Dawnium from '../sections/vi/dawnium.jsx';
import Fruit from '../sections/vi/fruit.jsx';

export const meta = {
  title: 'Tài nguyên & đầu tư: chơi gì, đào gì, mua gì',
  desc: 'Bảng ưu tiên của Guild Horizon cùng Daily Dungeon, Thể lực, Fantomon, Gem, Wheel of Destiny, Dawnium và Destiny Fruit, mỗi phần một tab.',
  order: 3,
  short: 'Tài nguyên & đầu tư',
  category: 'guide',
  cover: 'guides/stamina-usage.webp',
  icon: 'tooltips/Money_2.png',
  topic: 'economy',
};

export const TABS = (L) => [
  { key: 'priority', label: L.priority, icon: 'tooltips/Money_1.png', Comp: ResourcePriority },
  { key: 'dungeon', label: 'Daily Dungeon', icon: 'treasures/treasure_61003.png', Comp: L.Dungeon },
  { key: 'stamina', label: L.stamina, icon: 'tooltips/Money_57_Tili.png', Comp: L.Stamina },
  { key: 'fantomon', label: 'Fantomon', icon: 'pets/aegiswing.png', Comp: L.Fantomon },
  { key: 'gems', label: 'Gem', icon: 'tooltips/item_529.png', Comp: L.Gems },
  { key: 'wheel', label: 'Wheel of Destiny', icon: 'tooltips/item_112.png', Comp: L.Wheel },
  { key: 'dawnium', label: 'Dawnium', icon: 'tooltips/Money_2.png', Comp: L.Dawnium },
  { key: 'fruit', label: 'Destiny Fruit', icon: 'tooltips/item_115.png', Comp: L.Fruit },
];

const VI = TABS({ priority: 'Bảng ưu tiên', stamina: 'Thể lực (Stamina)', Dungeon, Stamina, Fantomon, Gems, Wheel, Dawnium, Fruit });

export default function Page() {
  return <SectionTabs tabs={VI} />;
}
