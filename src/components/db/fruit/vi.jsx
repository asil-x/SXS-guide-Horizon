import { Tip } from '../../guide';
import { ROWS } from './rows.js';

const NOTE = {
  lv40: 'từ cấp 40',
  relic: 'cổ vật của vương quốc bạn đang đứng',
  bounty: 'khi vương quốc đã mở truy nã',
  event: 'chỉ khi có sự kiện, tối đa 20 phần',
};

export default function Page() {
  return (
    <>
      <p>Mỗi lần dùng <Tip>Destiny Fruit</Tip> tốn 1 quả. Game quay độ hiếm trước, rồi chọn một kết quả trong độ hiếm đó; mỗi quả quay riêng, không có chuỗi hay "sắp tới lượt" ngoài các mốc bảo hiểm. Cột thứ hai là khi có sự kiện: tầng sự kiện vào bảng và mọi tỉ lệ khác giảm nhẹ.</p>
      <table className="data-table">
        <thead>
          <tr><th>Kết quả</th><th>Ngày thường</th><th>Khi có sự kiện</th><th>Bảo hiểm / ghi chú</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([name, base, ev, extra, tier]) => (
            <tr key={name}>
              <td>{tier ? <strong>{name}</strong> : <span style={{ paddingLeft: '1em' }}>{name}</span>}</td>
              <td>{tier ? <strong>{base}</strong> : base}</td>
              <td>{tier ? <strong>{ev}</strong> : ev}</td>
              <td className="muted">{NOTE[extra] || (extra ? `chắc chắn sau ${extra} quả` : '')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Bảo hiểm tính theo độ hiếm: nếu không ra độ hiếm đó trong số quả ghi ở bảng, quả cuối chắc chắn ra (bất kỳ kết quả nào trong độ hiếm đó). Lần khám phá đầu tiên của tài khoản luôn ra Epic Chest. Kết quả nào không thể xuất hiện ở chỗ bạn đứng thì phần tỉ lệ của nó chia cho các kết quả khác cùng độ hiếm, nên màn hình tỉ lệ trong game có thể lệch nhẹ so với bảng.</p>
      <p className="muted">Nguồn: trọng số trong dữ liệu game, tổng hợp bởi Purrwikimania (Destiny Exploration).</p>
    </>
  );
}
