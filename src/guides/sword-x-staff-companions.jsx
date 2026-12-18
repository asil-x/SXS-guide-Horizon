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
      <p>Đồng hành cho bạn chỉ số bị động khi tăng Affinity (độ thân thiết). Phần chỉ số % mới là phần đáng nâng, và nó tăng theo bậc mỗi 10 level. Lv 50 đã cho khoảng một nửa giá trị của Lv 100: chỉ số chính thường là <strong>10–12%</strong> ở Lv 50 và <strong>19–21%</strong> ở Lv 100, còn các chỉ số phụ như <strong>Crit Rate</strong> hay <strong>DMG Boost</strong> là 1% ở Lv 50 và 2% ở Lv 100. Vì vậy hãy nâng vài đồng hành hợp class lên Lv 50 trước, rồi mới đẩy dần lên 100.</p>
      <h2 id="theo-nhanh">Mỗi nhánh mạnh ở đâu</h2>
      <ul>
        <li><strong>Duelist và Sorcerer</strong> là hai nhánh có sát thương. Gần như mọi đồng hành ở đây có <strong>DMG Boost</strong>, phần lớn có thêm <strong>Crit Rate</strong>. Chỉ số chính thường là <strong>SPD%</strong> hoặc <strong>ATK%</strong>. Lọc theo chỉ số bạn đang thiếu rồi nâng những người đứng đầu bảng.</li>
        <li><strong>Knight</strong> không có DMG Boost hay Crit Rate. Bù lại có <strong>DEF%</strong>, <strong>HP%</strong>, <strong>DMG RES</strong> và <strong>Block Rate</strong>, đúng thứ một tanker cần.</li>
        <li><strong>Sage</strong> chủ yếu cho <strong>HP%</strong>, <strong>DMG RES</strong>, và khoảng một nửa số đồng hành có thêm <strong>Healing Boost</strong>. Riêng <strong>Dorra</strong> (Harpadia) là ngoại lệ: một mình có 10 loại chỉ số %, gồm ATK 15%, DMG Boost 2% ngay từ Lv 50 và DMG RES 4% ở Lv 100. Nên ưu tiên Dorra nếu bạn đã mở được.</li>
      </ul>
      <p>Chọn nhánh class, lọc theo chỉ số bạn cần, rồi bấm vào ảnh đồng hành để xem chỉ số ở từng mốc level, loại quà thích và skill khi chiến đấu.</p>
      <CompanionTable />
    </>
  );
}
