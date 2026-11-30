import { CompanionTable } from '../components/guide';

export const meta = {
  title: 'Đồng hành (Companion)',
  desc: 'Toàn bộ đồng hành chia theo nhánh class, chỉ số ở các mốc level quan trọng, quà thích và skill khi chiến đấu.',
  order: 3,
  category: 'guide',
  cover: 'companions/npc_icon_8402.png',
  icon: 'companions/npc_icon_8402.png',
  topic: 'class',
};

export default function Page() {
  return (
    <>
      <p>Đồng hành cho bạn chỉ số bị động khi tăng Affinity (độ thân thiết). Các chỉ số % như <strong>DMG Boost</strong>, <strong>DMG RES</strong> hay <strong>Crit Rate</strong> chỉ mở ở một số mốc level, nên hãy nâng vài đồng hành hợp với class của mình lên Lv 50 trước, rồi mới nâng dần lên 100.</p>
      <p>Chọn nhánh class, lọc theo chỉ số bạn cần, rồi bấm vào ảnh đồng hành để xem chỉ số ở từng mốc level và skill khi chiến đấu.</p>
      <CompanionTable />
    </>
  );
}
