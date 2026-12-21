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
  desc: 'Bảng ưu tiên của Guild Horizon chia theo từng tab: hoạt động, Daily Dungeon, Thể lực, Xe đẩy, Dawnium, Cửa hàng, Fantomon, Gem, Wheel of Destiny và Destiny Fruit.',
  order: 3,
  short: 'Tài nguyên & đầu tư',
  category: 'guide',
  cover: 'guides/stamina-usage.webp',
  icon: 'tooltips/Money_2.png',
  topic: 'economy',
};

// Mỗi tab mở đầu bằng phần bảng ưu tiên Horizon liên quan (ResourcePriority), rồi tới bài chi tiết.
const withPrio = (groups, Body) => function Section() {
  return <><ResourcePriority groups={groups} />{Body && <><hr /><Body /></>}</>;
};

export const TABS = (L) => [
  { key: 'activities', label: L.activities, icon: 'tooltips/item_120.png', Comp: withPrio(['activities']) },
  { key: 'dungeon', label: 'Daily Dungeon', icon: 'treasures/treasure_61003.png', Comp: L.Dungeon },
  { key: 'stamina', label: L.stamina, icon: 'tooltips/Money_57_Tili.png', Comp: withPrio(['stamina'], L.Stamina) },
  { key: 'cart', label: L.cart, icon: 'tooltips/item_42001.png', Comp: withPrio(['cart']) },
  { key: 'dawnium', label: 'Dawnium', icon: 'tooltips/Money_2.png', Comp: withPrio(['realms'], L.Dawnium) },
  { key: 'shops', label: L.shops, icon: 'tooltips/item_107.png', Comp: withPrio(['vendor', 'guild-shop', 'packs']) },
  { key: 'fantomon', label: 'Fantomon', icon: 'pets/aegiswing.png', Comp: withPrio(['fantomon', 'aptitude'], L.Fantomon) },
  { key: 'gems', label: 'Gem', icon: 'tooltips/item_529.png', Comp: withPrio(['gem-shop'], L.Gems) },
  { key: 'wheel', label: 'Wheel of Destiny', icon: 'tooltips/item_112.png', Comp: L.Wheel },
  { key: 'fruit', label: 'Destiny Fruit', icon: 'tooltips/item_115.png', Comp: L.Fruit },
];

const VI = TABS({ activities: 'Hoạt động', stamina: 'Thể lực (Stamina)', cart: 'Xe đẩy (Cart)', shops: 'Cửa hàng', Dungeon, Stamina, Fantomon, Gems, Wheel, Dawnium, Fruit });

export default function Page() {
  return <SectionTabs tabs={VI} />;
}
