// Phép tính Primostar và EXP (thuần, không phụ thuộc giao diện). D = module src/lib/primostar-data.js.
//
// Quy tắc của game (thẻ luật trong tab Progression):
// "For each Season Character Level gained, you receive {1} pts. For each Total Season Gear Enhancement Level gained, {2} pts.
//  For each Total Season Skill Level gained, {3} pts. For each Total Season Fantomon Level gained, {4} pts.
//  For each Total Season Relic Level gained, {5} pts. The conversion rate of Primostar is your total season progression
//  score divided by {6}, rounded down. In addition to this conversion, you'll also receive a fixed amount."
// - Season Level = số level vượt sàn của mùa. Với trang bị / skill / Fantomon / cổ vật, game cộng dồn mọi món (Total).
//   Đây đúng là các con số tab Progression hiển thị, nên máy tính nhận thẳng các số đó.
// - Nhân vật còn được tính phần thanh EXP: 1% thanh EXP = 1% của một level (= 1 điểm khi 1 level = 100 điểm).
// - Primostar mùa này = floor(tổng điểm / rate) + base.
// - Chi phí: mỗi món đi từ level mùa n lên n+1 theo bảng "vượt sàn" của mùa (TIERS). Nâng đều các món, món thấp nhất trước.

export const SYSTEMS = [
  { key: 'char', slots: 1, wi: 0 },
  { key: 'gear', slots: 5, wi: 1 },
  { key: 'skill', slots: 8, wi: 2 },
  { key: 'fant', slots: 4, wi: 3 },
  { key: 'relic', slots: 20, wi: 4 }, // 5 hệ cộng hưởng x 4 cổ vật
];
export const sysOf = (key) => SYSTEMS.find((x) => x.key === key);
export const seasonOf = (D, s) => D.SEASONS.find((x) => x.s === s) || D.SEASONS[0];
export const floorOf = (S, key) => (key === 'relic' ? S.relicFloor : S.floor);
const blessTable = (D, S, key) => {
  const T = D.TIERS[S.tier];
  return { char: T.char, gear: T.gear, skill: T.skill, fant: T.pet, relic: T.relic }[key];
};

/** Điểm của một hệ. total = Season Level (tổng mọi món) như tab Progression hiển thị. xpPct chỉ dùng cho nhân vật. */
export function systemPoints(D, season, key, total, xpPct = 0) {
  const S = seasonOf(D, season);
  const w = S.w[sysOf(key).wi];
  let pts = Math.max(0, Number(total) || 0) * w;
  if (key === 'char') pts += Math.floor((Math.min(100, Math.max(0, Number(xpPct) || 0)) * w) / 100 + 1e-9);
  return pts;
}

/** Tổng điểm và Primostar. totals = { char, gear, skill, fant, relic } (Season Level của từng hệ). */
export function seasonResult(D, season, totals, xpPct = 0, prev = 0) {
  const S = seasonOf(D, season);
  const by = Object.fromEntries(SYSTEMS.map((x) => [x.key, systemPoints(D, season, x.key, totals[x.key], x.key === 'char' ? xpPct : 0)]));
  const points = Object.values(by).reduce((a, b) => a + b, 0);
  const stars = Math.floor(points / S.rate + 1e-9) + S.base;
  return { by, points, stars, total: stars + (season > 1 ? prev : 0) };
}

/** Điểm còn thiếu để đạt tổng `goal` Primostar. */
export function pointsToGoal(D, season, points, goal, prev = 0) {
  const S = seasonOf(D, season);
  return Math.max(0, Math.ceil((goal - S.base - (season > 1 ? prev : 0)) * S.rate - 1e-9) - points);
}

/** Chi phí cho MỘT món đi từ level tuyệt đối L lên L+1. */
export function stepCost(D, season, key, L) {
  const S = seasonOf(D, season);
  const F = floorOf(S, key);
  if (L >= F) {
    const tbl = blessTable(D, S, key);
    const e = tbl[L - F];
    if (e == null) return {};
    if (key === 'char' || key === 'fant') return { exp: e };
    if (key === 'gear') return { ore: e[0], fine: e[1], rolla: e[2] };
    if (key === 'skill') return { ess: e };
    return { rolla: e[0], [D.TIERS[S.tier].sand]: e[1] };
  }
  if (key === 'char' || key === 'fant') {
    const cum = key === 'char' ? D.PLAYER_EXP : D.PET_EXP;
    return cum[L + 1] != null && cum[L] != null ? { exp: cum[L + 1] - cum[L] } : {};
  }
  if (key === 'gear') { const e = D.GEAR_COST[L + 1]; return e ? { ore: e[0], fine: e[1], rolla: e[2] } : {}; }
  if (key === 'skill') { const e = D.SKILL_COST[L + 1]; return e != null ? { ess: e } : {}; }
  const e = D.RELIC_COST[L + 1];
  return e ? { rolla: e[0], [e[1]]: e[2] } : {};
}

/**
 * Chi phí để Season Level (tổng) của một hệ đi từ `from` lên `to`, với `count` món nâng đều (món thấp nhất trước):
 * level tổng thứ k là món có level mùa floor(k / count) lên thêm 1.
 */
export function costTotals(D, season, key, from, to, count) {
  const S = seasonOf(D, season);
  const F = floorOf(S, key);
  const n = Math.max(1, count || 1);
  const out = {};
  for (let k = Math.max(0, from); k < to; k++) {
    for (const [r, v] of Object.entries(stepCost(D, season, key, F + Math.floor(k / n)))) if (v) out[r] = (out[r] || 0) + v;
  }
  return out;
}

/** Season Level tối đa của MỘT món theo bảng vượt sàn của mùa. */
export const tableMax = (D, season, key) => blessTable(D, seasonOf(D, season), key).length;

/**
 * Giới hạn Season Level của MỘT món trang bị / skill / Fantomon / cổ vật, mở dần theo Season Character Level (scl).
 * null nếu chưa có Season Character Level nào (chưa mua được level mùa).
 */
export function capOf(D, season, scl, key) {
  const S = seasonOf(D, season);
  if (key === 'char' || !(scl >= 1)) return null;
  const T = D.TIERS[S.tier];
  const row = T.limit[Math.min(scl, T.limit.length) - 1];
  return row[{ gear: 0, skill: 1, fant: 2, relic: 3 }[key]];
}

const LIMIT_IDX = { gear: 0, skill: 1, fant: 2, relic: 3 };

/**
 * Season Level tối đa thật của MỘT món trong mùa: với trang bị / skill / Fantomon / cổ vật là cap ở mốc
 * Season Character Level cuối cùng (bảng limit của game); với nhân vật là độ dài bảng EXP vượt sàn.
 */
export function seasonMaxOne(D, season, key) {
  const S = seasonOf(D, season);
  if (key === 'char') return tableMax(D, season, key);
  const T = D.TIERS[S.tier];
  return Math.min(T.limit[T.limit.length - 1][LIMIT_IDX[key]], tableMax(D, season, key));
}

/** Season Character Level nhỏ nhất để mỗi món được lên tới `perItem` level mùa; null nếu cả mùa không đủ. */
export function sclFor(D, season, key, perItem) {
  const T = D.TIERS[seasonOf(D, season).tier];
  for (let s = 1; s <= T.limit.length; s++) if (T.limit[s - 1][LIMIT_IDX[key]] >= perItem) return s;
  return null;
}

/**
 * Kế hoạch kết hợp tự động để thêm `need` điểm: lấp phần còn trống trong giới hạn của Season Character Level
 * (hệ nhiều điểm mỗi level trước, để tổng số level cần nâng ít nhất); thiếu thì lên thêm 1 Season Character Level
 * (được điểm và mở thêm giới hạn) rồi lấp tiếp. totals/counts theo hệ. Trả về { plan, short } (short > 0: cả mùa không đủ).
 */
export function autoPlan(D, season, totals, counts, need) {
  const S = seasonOf(D, season);
  const plan = { char: 0, gear: 0, skill: 0, fant: 0, relic: 0 };
  let rest = need;
  const order = SYSTEMS.filter((x) => x.key !== 'char').sort((a, b) => S.w[b.wi] - S.w[a.wi]);
  const charMax = tableMax(D, season, 'char');
  for (let guard = 0; rest > 0 && guard < 1000; guard++) {
    const scl = (totals.char || 0) + plan.char;
    for (const x of order) {
      if (rest <= 0) break;
      const k = x.key, w = S.w[x.wi], n = Math.max(1, counts[k] || x.slots);
      const capOne = capOf(D, season, scl, k);
      const cap = capOne == null ? 0 : Math.min(seasonMaxOne(D, season, k), capOne) * n;
      const room = cap - (totals[k] || 0) - plan[k];
      if (room <= 0) continue;
      const take = Math.min(room, Math.ceil(rest / w));
      plan[k] += take;
      rest -= take * w;
    }
    if (rest <= 0) break;
    if ((totals.char || 0) + plan.char >= charMax) break; // hết chỗ cả nhân vật
    plan.char += 1;
    rest -= S.w[0];
  }
  return { plan, short: Math.max(0, rest) };
}

/** EXP để nhân vật ('char') hoặc Fantomon ('fant') lên từ level tuyệt đối L tới L+1. */
export const expStep = (D, kind, season, L) => stepCost(D, season, kind, L).exp || 0;

/** Level tuyệt đối cao nhất có trong bảng vượt sàn (dùng cho máy tính EXP). */
export const absMax = (D, season, key) => floorOf(seasonOf(D, season), key) + tableMax(D, season, key);
