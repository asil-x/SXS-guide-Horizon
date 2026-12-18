# Hướng dẫn viết và sửa guide

Mỗi guide là **một file `.jsx`** trong `src/guides/`. Tên file chính là đường dẫn trang:
`src/guides/sword-x-staff-codes.jsx` → `/guides/sword-x-staff-codes`.

Trang chủ, menu, mục lục, "bài trước / bài tiếp" đều được tạo tự động, **không cần sửa file nào khác**.

```bash
npm install   # lần đầu
npm run dev   # mở http://localhost:5173, sửa file là trang tự cập nhật
```

## Cấu trúc một file guide

```jsx
import { Alert, Tip } from '../components/guide';

export const meta = {
  title: 'Tên hiển thị của guide',
  short: 'Knight',             // (tuỳ chọn) tên ngắn, dùng cho menu Build
  category: 'guide',           // 'class' | 'guide' | 'tool'
  cover: 'guides/pvp.webp',    // ảnh bìa, đường dẫn trong public/img/
  // order: 1,                 // (tuỳ chọn) thứ tự trong nhóm, mặc định xếp theo tên
  // draft: true,              // (tuỳ chọn) chỉ hiện khi chạy dev, không xuất bản
};

export default function Page() {
  return (
    <>
      <p>Đoạn mở đầu...</p>

      <h2 id="phan-1">Phần 1</h2>
      <p>Nội dung, có thể dùng <strong>in đậm</strong>, <em>in nghiêng</em>, <Tip>Dawnium</Tip>...</p>
    </>
  );
}
```

- Mỗi `<h2>` / `<h3>` sẽ tự xuất hiện trong **mục lục**. `id` là tuỳ chọn (dùng để link tới đúng mục).
- Dùng HTML bình thường: `<p>`, `<ul>/<li>`, `<ol>`, `<table>`, `<hr />`, `<details><summary>`…
- Khác với HTML: thẻ đơn phải đóng (`<hr />`, `<br />`), dùng `className` thay cho `class`.
  Ký tự `{ } < >` trong chữ phải viết là `&#123; &#125; &lt; &gt;`.

## Các component

Import những gì cần dùng ở đầu file: `import { Tip, Build, ... } from '../components/guide';`

| Component | Dùng để | Ví dụ |
|---|---|---|
| `Tip` | Tên skill / vật phẩm / pet / companion kèm icon và tooltip | `<Tip>Rebound</Tip>` |
| `Build` | Bộ skill (bấm vào để xem chi tiết) | xem bên dưới |
| `Tabs` + `Tab` | Chia nội dung thành tab | xem bên dưới |
| `Alert` | Hộp ghi chú. `type`: `gold` (mặc định), `red`, `blue`, `green` | `<Alert type="red" title="Lưu ý"><p>...</p></Alert>` |
| `ProsCons` + `Pro` + `Con` | Bảng điểm mạnh / điểm yếu | xem bên dưới |
| `Codes` | Danh sách gift code bấm để chép | `<Codes codes={['ABC', 'XYZ']} />` |
| `Img` | Ảnh minh hoạ, bấm để phóng to | `<Img src="guides/pvp.webp" alt="..." />` |

### Tip

```jsx
<Tip>Rebound</Tip>
<Tip name="Rebound">kỹ năng phản đòn</Tip>   {/* chữ hiển thị khác tên */}
```

Dữ liệu tooltip lấy từ `src/data/tooltips.json` (theo tên). Nếu không có ở đó, sẽ tìm trong
`src/data/skills.json` — nên mọi skill đã có trong dữ liệu đều dùng được ngay.
Muốn thêm vật phẩm/pet mới, thêm một mục vào `tooltips.json`:

```json
"Raw Ore": {
  "kind": "item",                     // skill | item | pet | companion
  "icon": "tooltips/item_41300.png",  // đường dẫn trong public/img/
  "rarity": "W",                      // SSR | SR | R | W | rainbow (tuỳ chọn)
  "description": "Use them for gear enhancement.",
  "sources": ["Fantasy Ladder", "Gameplay"]
}
```

Tên không tìm thấy sẽ hiện màu đỏ (và báo trong console khi chạy dev).

### Build

```jsx
<Build
  techniques={['Leap Attack', 'Mountain Collapse', 'Gravity Pull', 'Whirlwind Slash']}
  charms={['Blade of Lament', 'Insightful Eye', 'Block Awareness', 'Blade Tempest']}
/>
```

Tên skill phải trùng tên trong `src/data/skills.json`. Skill không tìm thấy sẽ có viền đỏ.

### Tabs

```jsx
<Tabs>
  <Tab label="AoE">
    <p>Nội dung tab 1</p>
  </Tab>
  <Tab label="Đơn mục tiêu">
    <p>Nội dung tab 2</p>
  </Tab>
</Tabs>

{/* Tab lớn có icon, ví dụ chọn class */}
<Tabs big>
  <Tab label="Warrior" icon="skills/classes/warrior.png">...</Tab>
</Tabs>
```

### ProsCons

```jsx
<ProsCons id="pros-cons" title="Điểm mạnh & điểm yếu của Knight">
  <Pro>Đỡ đòn tốt</Pro>
  <Con>Sát thương thấp</Con>
</ProsCons>
```

## Ảnh

Bỏ ảnh vào `public/img/...` rồi dùng đường dẫn tính từ `public/img/`, ví dụ
`public/img/guides/pvp.webp` → `<Img src="guides/pvp.webp" />` hoặc `cover: 'guides/pvp.webp'`.

## Thêm guide mới

1. Copy một file có sẵn trong `src/guides/` (vd. `sword-x-staff-food-guide.jsx`) và đổi tên.
2. Sửa `meta` và nội dung.
3. Chạy `npm run dev` để xem. Xong thì commit — GitHub Actions sẽ tự build và deploy.

## Song ngữ Việt / Anh

- Web có nút gạt **VI / EN** trên thanh menu. Lần đầu vào: máy để múi giờ Việt Nam hoặc trình duyệt tiếng Việt
  thì hiện tiếng Việt, còn lại hiện tiếng Anh. Lựa chọn của người xem được nhớ lại.
- Link ép tiếng Anh khi chia sẻ cho người nước ngoài: `https://horizonsxs.io.vn/?lang=en`.
- Bài tiếng Anh nằm ở `src/guides/en/<cùng tên file>.jsx` (chỉ có `export default function Page`, import từ
  `'../../components/guide'`). Tiêu đề / mô tả tiếng Anh nằm trong `src/guides/en/_meta.js`.
  **Sửa bài tiếng Việt thì nhớ sửa luôn bản tiếng Anh.** Bài chưa có bản tiếng Anh sẽ hiện bản tiếng Việt kèm dòng báo.
- Chữ trên giao diện (menu, nút…) nằm trong `src/i18n/ui.js`, có khoá cho cả `vi` và `en`.

## Tier list class

Thứ hạng nằm trong `src/lib/tierList.js` (theo Class Tier List của Sword x Staff Compass). Khi thứ hạng đổi,
chỉ cần sửa `grade` (S/A/B/C…), `avoid` và ngày `TIER_LIST_UPDATED`, rồi cập nhật phần nhận xét trong
`src/guides/sword-x-staff-class-tier-list.jsx` và bản tiếng Anh. Trong bài dùng:

```jsx
<TierOverview />          {/* bảng tổng quan 4 nhánh × 8 tier */}
<TierRanking tier={5} />  {/* hàng S / A / B / C của một tier */}
```

Bấm vào class sẽ mở đúng tier trong bài build nhờ link dạng `/guides/<bài build>?tier=5`.

## Build class lấy từ dữ liệu

```jsx
<Tab label="Guardian" icon="skills/classes/guardian.png">
  <ClassBuild name="Guardian" />
</Tab>
```

`ClassBuild` hiện mô tả class và bộ skill đề xuất, đọc từ `src/data/en/classes.json`. Bạn có thể viết thêm
nội dung riêng ngay dưới nó, trong cùng `<Tab>`.

## Tra cứu đổi class

```jsx
<ClassChange from="Knight" to="Duelist" />
```

Hiện 2 ô chọn class và bảng “skill nào có thể thành skill nào” theo từng tier. Dữ liệu lấy từ `pool` trong
`classes.json` và độ hiếm (`quality`) trong `skills.json`, nên chỉ cần sync dữ liệu là bảng tự cập nhật.

## Bảng rộng trên điện thoại

Bọc bảng nhiều cột trong `<div className="table-wrap">…</div>` để cuộn ngang được trên điện thoại.
Thêm `className="num"` cho ô số để căn phải.

## Cập nhật dữ liệu và bản dịch

```bash
npm run sync:compass   # lấy skill / Fantomon / companion / build class mới từ Sword x Staff Compass
npm run translate      # sinh dữ liệu tiếng Việt (src/data/vi) từ bản gốc tiếng Anh (src/data/en)
```

- `sync:compass` chỉ **thêm** mục mới và trường còn thiếu, không ghi đè dữ liệu hay bản dịch đang có. Icon còn thiếu
  được tải về `public/img/.../compass/`. Xong việc, script tự chạy `translate`.
- Dữ liệu gốc là `src/data/en/*.json`; muốn sửa dữ liệu thì sửa ở đó rồi chạy `npm run translate`. Đừng sửa tay `src/data/vi`.
- Câu nào chưa có bản dịch sẽ được ghi vào `scripts/i18n/todo.vi.json` theo dạng `"câu tiếng Anh": ""`.
  Điền bản dịch vào rồi chạy `npm run translate`, các câu đó sẽ được chuyển vào từ điển `scripts/i18n/vi.json`.
- Câu theo khuôn mẫu (ví dụ "Obtain X's Journal…") nằm trong `scripts/i18n/rules.mjs`.

## Parts (chia bài dài thành bong bóng)

Dùng cho bài build class: đầu trang hiện các ô để người xem chọn phần, chỉ phần đang chọn hiện ra.

```jsx
<Parts>
  <Part id="builds" title="Build theo tier" desc="Meta và PvP cho từng tier" icon="skills/classes/magister.png" main>
    ...
  </Part>
  <Part id="gems" title="Gem" desc="Gem nào gắn vào món nào" icon="tooltips/item_529.png">...</Part>
</Parts>
```

- `main`: phần mở sẵn khi vào trang (không có thì mở phần đầu).
- Tiêu đề phần tự hiện từ `title`, không cần viết thêm `<h2>`. Bên trong dùng `<h3 id="...">`.
- Link `#id` (id của phần hoặc của `<h3>` bên trong) tự mở đúng phần.
