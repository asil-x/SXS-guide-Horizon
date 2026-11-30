import { Alert, Roadmap, RoadmapTable } from '../components/guide';

export const meta = {
  title: 'Lộ trình & lịch mở khoá theo server',
  desc: 'Nhập ngày server bắt đầu, xem ngày mở từng vùng, phó bản, Power cần cho từng độ khó, thăng chức, bản đồ mùa và gacha cổ vật.',
  order: 0,
  short: 'Lộ trình server',
  category: 'tool',
  cover: 'guides/timeline.webp',
  icon: 'tooltips/item_115.png',
  topic: 'season',
};

export default function Page() {
  return (
    <>
      <p>Mỗi vùng (kingdom) mở nội dung theo <strong>số ngày kể từ khi vùng đó mở trên server của bạn</strong>. Nhập ngày server bắt đầu bên dưới, lịch sẽ quy mọi mốc ra ngày thật: vùng mới, phó bản hằng ngày kèm Power cần cho từng độ khó, thăng chức, bản đồ mùa, gacha cổ vật và Fantomon.</p>

      <h2 id="lich">Lịch của server bạn</h2>
      <Roadmap />

      <Alert type="blue" title="Cách đếm ngày">
        <p>Ngày 1 là ngày vùng mở trên server. Mỗi lần reset hằng ngày tính thêm 1 ngày, nên ngày 14 đến sau 13 lần reset.</p>
        <p>Khi <strong>Nexus Surge</strong> chạy trên server, mỗi ngày được tính gấp đôi cho các mốc của vùng mới nhất, nên mốc có thể đến sớm hơn lịch.</p>
        <p>Từ Aethyris trở đi, mỗi vùng trên server global thường kéo dài <strong>lâu hơn</strong> số ngày trong danh sách của game (khoảng 109–115 ngày thay vì 101), và gộp server cũng làm thay đổi ngày sang vùng mới. Vì vậy ngày của các vùng chưa mở chỉ là <strong>dự kiến</strong> (dấu ≈). Nếu server bạn sang vùng mới sớm hoặc muộn hơn lịch vài ngày, hãy lùi hoặc tiến ngày server bắt đầu đúng chừng ấy ngày.</p>
        <p><strong>"Kết thúc"</strong> nghĩa là: vùng kết thúc khi vùng sau mở; bản đồ mùa kết thúc khi hết mùa; phó bản và gacha cổ vật hết là nội dung <strong>mới nhất</strong> khi cái kế tiếp ra (phó bản cũ vẫn vào được). Thăng chức, Fantomon và các tính năng mở theo level là <strong>vĩnh viễn</strong>.</p>
      </Alert>

      <h2 id="thang-chuc">Điều kiện thăng chức</h2>
      <p>Cần đủ level nhân vật để tới chỗ người hướng dẫn, class hiện tại đạt level yêu cầu, và <strong>Tổng Class Level</strong> (tổng level mọi class đã chơi).</p>
      <RoadmapTable kind="ascension" />

      <h2 id="mua-giai">Các mùa và độ dài mỗi vùng</h2>
      <p>Mùa giải bắt đầu với nhân vật của bạn khi đạt level ghi trong bảng, dù vùng đang ở ngày nào. Cũng ở level này, phó bản thứ hai của vùng mở và bạn có <strong>Sức Mạnh Mùa Giải</strong>.</p>
      <RoadmapTable kind="seasons" />

      <h2 id="nguon">Nguồn dữ liệu</h2>
      <p>Ngày mở và Power từng độ khó: <a href="https://www.purrwikimania.com/timeline" target="_blank" rel="noreferrer">Purrwikimania</a> (đối chiếu với <a href="https://eog.gg/games/sword-x-staff/#roadmap" target="_blank" rel="noreferrer">EOG.GG Roadmap</a>). Vật phẩm mở vùng, gộp server và điều kiện thăng chức: <a href="https://qymaple.github.io/sxs-research-global/maple-sxs-timeline.html" target="_blank" rel="noreferrer">timeline của QY Maple</a>. Hệ số đồ đỏ Season 1–2: bảng của Guild Horizon.</p>
    </>
  );
}
