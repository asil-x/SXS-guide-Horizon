// Lộ trình mở khoá nội dung theo vùng (kingdom), đếm theo ngày kể từ khi vùng mở trên server.
// Nguồn (đã đối chiếu, khớp nhau về ngày):
//   - Purrwikimania: /timeline, /dungeon-requirements (tên tiếng Anh chính thức, ngày trong vùng, Power từng độ khó)
//   - QY Maple timeline (Google Sheet): vật phẩm mở vùng, gộp server, điều kiện thăng chức
//   - EOG.GG roadmap: ngày mở vùng tính từ ngày server mở (1, 4, 12, 47, 114, 226, 335, 444)
//   - Hệ số đồ đỏ (Mythic & Divine) S1–S2: bảng của Guild Horizon
// Sửa dữ liệu ở đây; trang Roadmap tự tính ngày theo server của người xem.

/** Độ khó, theo thứ tự trong mảng p của phó bản. */
export const DIFFS = [
  { vi: 'Thường', en: 'Normal' },
  { vi: 'Khó', en: 'Hard' },
  { vi: 'Ác Mộng', en: 'Nightmare' },
  { vi: 'Luyện Ngục', en: 'Purgatory' },
  { vi: 'Vực Thẳm', en: 'Abyss' },
];

/** Loại mốc: màu và nhãn. */
export const TYPES = {
  region: { color: '#c9a45c', vi: 'Mở vùng', en: 'New kingdom' },
  dungeon: { color: '#e0706d', vi: 'Phó bản', en: 'Daily Dungeon' },
  job: { color: '#b9a3f5', vi: 'Thăng chức', en: 'Class Ascension' },
  map: { color: '#62c08f', vi: 'Bản đồ mùa', en: 'Season map' },
  gacha: { color: '#6aa3ff', vi: 'Gacha cổ vật', en: 'Aeonic Gacha' },
  pet: { color: '#f0a35e', vi: 'Fantomon', en: 'Fantomon' },
  feature: { color: '#7fd1d8', vi: 'Mở tính năng', en: 'Feature' },
};

// p: Power cần cho [Thường, Khó, Ác Mộng, Luyện Ngục, Vực Thẳm]; 0 = không cần Power, null = không có độ khó này.
// x: hệ số rơi đồ Vàng (Mythic) & Đỏ (Divine). lv: level nhân vật cần. vi: tên tiếng Việt (nếu có).
const R = (d, n, extra) => ({ d, t: 'dungeon', n, ...extra });

/**
 * Các vùng theo thứ tự. day = ngày mở tính từ ngày server mở (theo EOG, đã gồm độ dài người chơi báo cáo).
 * len = số ngày vùng kéo dài: game = theo danh sách của game, real = người chơi báo cáo.
 */
export const KINGDOMS = [
  {
    id: 'verdantglade', name: 'Verdantglade', season: 0, day: 1, len: { game: 3, real: '3' }, rank: 'Apprentice',
    unlock: { vi: 'Chìa x3, Thuốc x5, Khoan x3', en: 'Keys x3, Potions x5, Drills x3' },
    events: [
      R(1, 'Auroradrasil', { vi: 'Cây Thế Giới', p: [0, 36e3], x: 1 }),
    ],
  },
  {
    id: 'cinder-ridge', name: 'Cinder Ridge', season: 0, day: 4, len: { game: 8, real: '8' }, rank: 'Elite',
    unlock: { vi: 'Chìa x4, Thuốc x3, Khoan x5, Mỏ biển x3', en: 'Keys x4, Potions x3, Drills x5, Sea Mines x3' },
    events: [
      R(1, 'Mecha Summit', { p: [0, 180e3], x: 1 }),
      { d: 1, t: 'job', n: 'Class II', tier: 2, lv: 44, req: { vi: 'Tổng Class Lv.20 + Class I Lv.18 + qua Cinder Ridge V', en: 'Total Class Lv.20 + Class I Lv.18 + past Cinder Ridge V' } },
    ],
  },
  {
    id: 'aqualis', name: 'Aqualis', season: 1, sname: 'Witching Hours', seasonLv: 100, day: 12, len: { game: 35, real: '33–35' }, rank: 'Expert',
    unlock: { vi: 'Chìa x5, Thuốc x2, Khoan x3, Mỏ biển x6', en: 'Keys x5, Potions x2, Drills x3, Sea Mines x6' },
    merge: '01+02 | 03+04 | 05+06 | 07+08 | 09+10 | 11+12 | 13+14 | 15+16',
    events: [
      R(1, 'Ocean Palace Ruins', { vi: 'Phế Tích Thủy Cung', p: [0, 580e3], x: 1 }),
      { d: 1, t: 'job', n: 'Class III', tier: 3, lv: 82, req: { vi: 'Tổng Class Lv.48 + Class II Lv.16 + qua Aqualis IX', en: 'Total Class Lv.48 + Class II Lv.16 + past Aqualis IX' } },
      R(13, 'Aquorigin Shrine', { vi: 'Đền Thủy Nguyên', lv: 100, p: [930e3, 1.45e6, 2.05e6], x: 1.6 }),
      { d: 13, t: 'feature', n: 'Season Power · Change Class', lv: 100, note: { vi: 'Lv.100 mở Sức Mạnh Mùa Giải và đổi class không mất gì', en: 'Lv.100 unlocks Season Power and lossless class change' } },
      { d: 15, t: 'map', n: 'Whaleback', vi: 'Đảo Cá Voi', note: { vi: 'Khu cuối mở ngày 33', en: 'Last zone opens on Day 33' } },
      R(22, 'Hellhold', { vi: 'Âm Trì Địa Ngục', p: [2.25e6, 2.75e6, 3.9e6, 6.2e6], x: 2, note: { vi: 'Kéo dài ~2 tuần tới khi sang Loong Haven', en: 'Lasts ~2 weeks until Loong Haven' } }),
    ],
  },
  {
    id: 'loong-haven', name: 'Loong Haven', season: 2, sname: 'Crossed Paths', seasonLv: 130, day: 47, len: { game: 67, real: '~67' }, rank: 'Champion',
    unlock: { vi: 'Chìa x5, Thuốc x1, Khoan x1, Mỏ biển x2, Chìa mây x7', en: 'Keys x5, Potions x1, Drills x1, Sea Mines x2, Cloud Keys x7' },
    merge: '01+02+03+04 | 05+06+07+08 | 09+10+11+12 | 13+14+15+16',
    events: [
      R(1, 'Demonseal Gorge', { vi: 'Hẻm Phong Ma', p: [0, 2.35e6], x: 1 }),
      { d: 1, t: 'job', n: 'Class IV', tier: 4, lv: 106, req: { vi: 'Tổng Class Lv.89 + Class III Lv.19 + qua Loong Haven V', en: 'Total Class Lv.89 + Class III Lv.19 + past Loong Haven V' } },
      { d: 1, t: 'feature', n: 'Evolve Fantomon', lv: 108, note: { vi: 'Fantomon trưởng thành (Adult), sau cốt truyện Loong Haven VI', en: 'Fantomon Adult form, after the Loong Haven VI story' } },
      { d: 1, t: 'feature', n: 'Demonbind Tower', vi: 'Tháp Trói Quỷ', lv: 116, note: { vi: 'Tháp Ngọc: thu hoạch Gem mỗi ngày', en: 'The gem tower: harvest gems daily' } },
      R(14, "Warlord's Rest", { lv: 130, p: [3.55e6, 5e6, 6e6], x: 1.5, note: { vi: 'Lv.130 mở Sức Mạnh Mùa Giải', en: 'Lv.130 unlocks Season Power' } }),
      { d: 15, t: 'map', n: 'Acme Nexus', note: { vi: 'Khu cuối mở ngày 59', en: 'Last zone opens on Day 59' } },
      R(27, 'Cloudcrest Temple', { vi: 'Đền Đỉnh Vân', p: [6.2e6, 7.7e6, 9.8e6], x: 1.8 }),
      { d: 32, t: 'gacha', n: 'Ethereal Oracle', note: { vi: 'Bể Thánh Vật Cổ Đại II của Loong Haven', en: 'Loong Haven Relic Pool II' } },
      R(40, 'Bladeshire', { vi: 'Thành Cổ Kiếm', p: [10e6, 12.5e6, 15.8e6], x: 2 }),
      { d: 46, t: 'pet', n: 'Advent of Pandarial', note: { vi: 'Fantomon Mythic hỗ trợ (Gấu Trúc)', en: 'Mythic Support Fantomon (Panda)' } },
      R(53, 'Celestship', { vi: 'Thiên Vân Thuyền', p: [16.5e6, 20e6, 24.5e6, 40e6], x: 2, note: { vi: 'Kéo dài ~3 tuần tới khi sang Aethyris', en: 'Lasts ~3 weeks until Aethyris' } }),
    ],
  },
  {
    id: 'aethyris', name: 'Aethyris', season: 3, sname: 'Finale of Chaos', seasonLv: 160, day: 114, len: { game: 101, real: '~112' }, rank: 'Master',
    unlock: { vi: 'Chìa x5, Khoan x2, Mỏ biển x2, Chìa mây x2, Búa x5', en: 'Keys x5, Drills x2, Sea Mines x2, Cloud Keys x2, Hammers x5' },
    merge: '01→08 | 09→16',
    events: [
      R(1, 'Crystal Spiral Tree', { p: [0, 9e6] }),
      { d: 1, t: 'job', n: 'Class V', tier: 5, lv: 136, req: { vi: 'Tổng Class Lv.180 + Class IV Lv.40 + qua Aethyris V', en: 'Total Class Lv.180 + Class IV Lv.40 + past Aethyris V' } },
      R(14, 'Eternal Garden', { lv: 160, p: [12.5e6, 15e6, 18e6, 28.5e6], note: { vi: 'Lv.160 mở Sức Mạnh Mùa Giải', en: 'Lv.160 unlocks Season Power' } }),
      { d: 15, t: 'map', n: 'Cosmic Voyage', note: { vi: 'Khu cuối mở ngày 94', en: 'Last zone opens on Day 94' } },
      R(28, 'Riftwatch Fortress', { p: [20e6, 26e6, 30e6, 46e6] }),
      { d: 31, t: 'gacha', n: 'Starfall Covenant', note: { vi: 'Bể cổ vật II', en: 'Relic pool II' } },
      R(42, 'Court of Purification', { p: [32.5e6, 43e6, 50.5e6, 75e6] }),
      { d: 46, t: 'pet', n: 'Prismora', note: { vi: 'Fantomon Mythic hỗ trợ (Cáo)', en: 'Mythic Support Fantomon (Fox)' } },
      R(56, 'Temple of Order', { p: [55e6, 65e6, 82e6, 115e6] }),
      { d: 61, t: 'gacha', n: 'Gloomlit Tenet', note: { vi: 'Bể cổ vật III', en: 'Relic pool III' } },
      R(70, 'Sunspire', { p: [84.5e6, 100e6, 120e6, 180e6] }),
      R(84, 'Regal Lair', { p: [125e6, 145e6, 180e6, 250e6] }),
      R(91, 'Regal Lair: Abyss', { p: [null, null, null, null, 350e6], note: { vi: 'Bức tường Power cuối Season 3', en: 'Season 3 final Power wall' } }),
    ],
  },
  {
    id: 'harpadia', name: 'Harpadia', season: 4, sname: 'Bizarre Spectacle', seasonLv: 190, day: 226, len: { game: 101, real: '~109' }, rank: 'Paragon',
    unlock: { vi: 'Chìa x5, Khoan x2, Mỏ biển x2, Khối lắp ráp x5', en: 'Keys x5, Drills x2, Sea Mines x2, Building Blocks x5' },
    merge: '01→16',
    events: [
      R(1, 'Clockwork Spire', { p: [0, 27e6] }),
      { d: 1, t: 'job', n: 'Class VI', tier: 6, lv: 172, req: { vi: 'Tổng Class Lv.280 + Class V Lv.50 + qua Harpadia IX', en: 'Total Class Lv.280 + Class V Lv.50 + past Harpadia IX' } },
      { d: 1, t: 'feature', n: 'Fantomon Synchro', lv: 180, note: { vi: 'Sau cốt truyện, hoặc khám phá 100% Harpadia XIV', en: 'After its story, or Harpadia XIV explored 100%' } },
      { d: 1, t: 'feature', n: 'Dora', lv: 186, note: { vi: 'Mở đồng hành Dora', en: 'Companion Dora unlocks' } },
      R(14, "Pirate's Plunder", { lv: 190, p: [35e6, 48e6, 57e6, 84e6], note: { vi: 'Lv.190 mở Sức Mạnh Mùa Giải', en: 'Lv.190 unlocks Season Power' } }),
      { d: 15, t: 'map', n: 'Whimsy World', note: { vi: 'Khu cuối mở ngày 76', en: 'Last zone opens on Day 76' } },
      R(28, 'Thalasson Abyss', { p: [62e6, 72e6, 87e6, 130e6] }),
      { d: 31, t: 'gacha', n: 'Absurd Comedy', note: { vi: 'Bể cổ vật II', en: 'Relic pool II' } },
      R(42, 'Clockwork Fortress', { p: [91e6, 110e6, 135e6, 190e6] }),
      { d: 46, t: 'pet', n: 'Hexitty', note: { vi: 'Fantomon Mythic DPS (dự kiến)', en: 'Mythic DPS Fantomon (expected)' } },
      R(56, 'Observatory', { p: [145e6, 175e6, 210e6, 305e6] }),
      { d: 61, t: 'gacha', n: 'Wondrous Musing', note: { vi: 'Bể cổ vật III', en: 'Relic pool III' } },
      R(70, "Titan's Balloon", { p: [220e6, 256e6, 300e6, 460e6] }),
      R(84, 'Starfall City', { p: [315e6, 365e6, 435e6, 630e6] }),
      R(91, 'Starfall City: Abyss', { p: [null, null, null, null, 880e6], note: { vi: 'Bức tường Power cuối Season 4', en: 'Season 4 final Power wall' } }),
    ],
  },
  {
    id: 'ignis', name: 'Ignis', season: 5, sname: 'Frostfire Anthem', seasonLv: 220, day: 335, len: { game: 101, real: '~109' }, rank: 'Saint',
    unlock: { vi: 'Chìa x5, Búa băng x3, Búa lửa x3', en: 'Keys x5, Ice Hammers x3, Flame Hammers x3' },
    events: [
      R(1, 'Frostprism Spire', { p: [0, 82e6] }),
      { d: 1, t: 'job', n: 'Class VII', tier: 7, lv: 198, req: { vi: 'Tổng Class Lv.380 + Class VI Lv.55 + qua Ignis VI', en: 'Total Class Lv.380 + Class VI Lv.55 + past Ignis VI' } },
      R(14, 'Blackrock Ruins', { lv: 220, p: [110e6, 130e6, 156e6, 230e6], note: { vi: 'Lv.220 mở Sức Mạnh Mùa Giải', en: 'Lv.220 unlocks Season Power' } }),
      { d: 15, t: 'map', n: 'Frostflame Expedition', note: { vi: 'Khu cuối mở ngày 75', en: 'Last zone opens on Day 75' } },
      R(28, 'Everfrost Sanctum', { p: [166e6, 192e6, 230e6, 350e6] }),
      { d: 31, t: 'gacha', n: 'Frostfire Rhapsody', note: { vi: 'Bể cổ vật II', en: 'Relic pool II' } },
      R(42, 'Infernal Throne', { p: [240e6, 280e6, 340e6, 500e6] }),
      R(56, 'Lunar Palace', { p: [358e6, 415e6, 500e6, 750e6] }),
      { d: 61, t: 'gacha', n: 'Equilibrium Axiom', note: { vi: 'Bể cổ vật III', en: 'Relic pool III' } },
      R(70, 'Scarlet Wedge', { p: [514e6, 588e6, 720e6, 1.08e9] }),
      R(84, 'Gate of Genesis', { p: [680e6, 780e6, 950e6, 1.36e9] }),
      R(91, 'Gate of Genesis: Abyss', { p: [null, null, null, null, 1.8e9], note: { vi: 'Bức tường Power cuối Season 5', en: 'Season 5 final Power wall' } }),
    ],
  },
  {
    id: 'aeperis', name: 'Aeperis', season: 6, sname: 'Everglow Promise', seasonLv: 250, day: 444, len: { game: 101, real: '~115' }, rank: 'Ethereal I',
    future: true,
    events: [
      R(1, 'Tempest Spire', { p: [0, 220e6] }),
      { d: 1, t: 'job', n: 'Class VIII', tier: 8, req: { vi: 'Tổng Class Lv.480 + Class VII Lv.55 (level nhân vật chưa công bố)', en: 'Total Class Lv.480 + Class VII Lv.55 (character level not known yet)' } },
      R(14, 'Tidal Shrine', { lv: 250, p: [290e6, 350e6, 420e6, 620e6], note: { vi: 'Lv.250 mở Sức Mạnh Mùa Giải', en: 'Lv.250 unlocks Season Power' } }),
      { d: 15, t: 'map', n: 'Echo Realm', note: { vi: 'Khu cuối mở ngày 76', en: 'Last zone opens on Day 76' } },
      R(28, 'Ember Citadel', { p: [420e6, 510e6, 610e6, 900e6] }),
      { d: 31, t: 'gacha', n: 'Everlasting Covenant', note: { vi: 'Bể cổ vật II', en: 'Relic pool II' } },
      R(42, 'Terra Colosseum', { p: [660e6, 820e6, 970e6, 1.4e9] }),
      R(56, 'Dawn Sanctum', { p: [1e9, 1.2e9, 1.45e9, 2.15e9] }),
      { d: 61, t: 'gacha', n: 'Hallowed Verses', note: { vi: 'Bể cổ vật III', en: 'Relic pool III' } },
      R(70, 'Eclipsed Hollow', { p: [1.5e9, 1.8e9, 2.17e9, 3.22e9] }),
      R(84, 'Meteorfall Fortress', { p: [2.2e9, 2.5e9, 3.1e9, 4.4e9] }),
      R(91, 'Meteorfall Fortress: Abyss', { p: [null, null, null, null, 6e9], note: { vi: 'Bức tường Power cuối Season 6', en: 'Season 6 final Power wall' } }),
    ],
  },
];

/** Ngày ra mắt bản SEA (server Setting Off), dùng làm ngày server bắt đầu mặc định. */
export const SEA_LAUNCH = '2026-11-04';

/** Vùng cuối chưa có vùng sau để biết ngày kết thúc: dùng số ngày người chơi báo cho các vùng gần đây. */
export const LAST_KINGDOM_DAYS = 115;
