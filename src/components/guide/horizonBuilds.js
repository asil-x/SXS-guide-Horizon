// Bộ skill do Guild Horizon tự build (đọc từ ảnh build của guild).
const PA = 'Piercing Assault', TA = 'Tactical Adaptation', IE = 'Insightful Eye', SB = 'Soul Breaker', IW = 'Indomitable Will';
const BJ = 'Blade of Judgment', CM = 'Crit Mastery';

// T4 Conqueror: lối Lửa / Bóng tối
export const CONQUEROR_FIRE = [
  { name: 'PvE', sets: [
    { label: '1 Boss', techniques: ['Flash Fire', 'Darkness Descends', 'Flickering Blade', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, SB] },
    { label: '2 Bosses', techniques: ['Flash Fire', 'Doom Blade', 'Flickering Blade', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, SB] },
    { label: 'AoE', techniques: ['Doom Blade', 'Soul Piercer', 'Dreadful Shadow', 'Blade Storm'], charms: [PA, TA, 'Frame of Battles', IW] },
    { label: { vi: 'Phó bản', en: 'Dungeon' }, techniques: ['Flash Fire', 'Flame Aura', 'Flickering Blade', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, SB] },
    { label: { vi: 'Rồng', en: 'Dragon' }, techniques: ['Flash Fire', 'Flame Aura', 'Blade Storm', 'Flickering Blade'], charms: [PA, TA, IE, 'Blazing Clash'], alt: [IE, CM] },
  ] },
  { name: 'PvP', sets: [
    { label: 'PvP', techniques: ['Flash Fire', 'Darkness Descends', 'Flickering Blade', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, SB] },
  ] },
];

// T4 Conqueror: lối vật lý (Eclipse Slash, Sunset Sword, Blade of Judgment)
export const CONQUEROR_PHYS = [
  { name: 'PvE', sets: [
    { label: '1 Boss', techniques: ['Eclipse Slash', 'Flickering Blade', 'Sunset Sword', 'Blade Storm'], charms: [PA, BJ, IE, IW], alt: [IE, TA] },
    { label: '2 Bosses', techniques: ['Eclipse Slash', 'Flickering Blade', 'Sunset Sword', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, CM] },
    { label: 'AoE', techniques: ['Whirlwind Slash', "Hunter's Judgment", 'Sunset Sword', 'Blade Storm'], charms: [BJ, 'Blazing Momentum', 'Blade Siphon', IW], alt: ['Blazing Momentum', IE] },
    { label: { vi: 'Phó bản', en: 'Dungeon' }, techniques: ['Doom Blade', 'Eclipse Slash', 'Sunset Sword', 'Blade Storm'], charms: [BJ, 'Blazing Momentum', 'Blade Siphon', IW] },
    { label: { vi: 'Rồng', en: 'Dragon' }, techniques: ['Flame Aura', 'Eclipse Slash', 'Blade Storm', 'Flickering Blade'], charms: [PA, BJ, IE, 'Blazing Clash'], alt: [IE, TA] },
  ] },
  { name: 'PvP', sets: [
    { label: 'PvP', techniques: ['Doom Blade', 'Eclipse Slash', 'Flickering Blade', 'Blade Storm'], charms: [PA, TA, IE, IW], alt: [IE, SB] },
  ] },
];

const VS = 'Valor Surge', LS = 'Luminous Shield', DP = 'Desperate Protection', LT = 'Lunarwater Threads', HC = 'Heart of Challenge', HS = 'Hamper Strike';
const SS = 'Star Shattering Slash', LSA = 'Light Sword Array', SWB = 'Swirling Blade';
const IWL = 'Iron Will', HA = 'Holy Aegis', BM = 'Block Mastery', BA = 'Block Awareness', SP = 'Soul Protection', OV = 'Oath of Vigil', DA = 'Defensive Assault';

// T4 Guardian
export const GUARDIAN = [
  { name: { vi: 'Phó bản', en: 'Dungeon' }, sets: [
    { label: 'F2P', techniques: [LS, DP, LT, HC], charms: [IWL, HA, BM, BA] },
    { label: 'P2W', techniques: [VS, DP, LT, HC], charms: [IWL, HA, SP, OV] },
    { label: 'F2P Double Taunt', techniques: [LS, DP, HC, HS], charms: [IWL, HA, BM, BA] },
    { label: 'Double Taunt', techniques: [VS, LT, HS, HC], charms: [IWL, 'Iron Fortress', SP, OV] },
  ] },
  { name: { vi: 'Boss guild', en: 'Guild boss' }, sets: [
    { label: { vi: 'Thánh thú (support)', en: 'Sacred Beast (support)' }, techniques: [VS, 'Leap Attack', LT, 'Seismic Tide'], charms: ['Frigid Aura', 'Frigid Glint'] },
    { label: 'Main tank', techniques: [VS, DP, HC, HS], charms: [IWL, HA, BM, 'Source of Vitality'] },
    { label: 'DPS support', techniques: [SWB, LT, 'Seismic Tide', 'Holy Purification'], charms: ['Frigid Aura', 'Frigid Glint', 'Ripple Impact', OV] },
    { label: 'CC support', techniques: [VS, 'Leap Attack', 'Stunning Strike', 'Ricocheting Shield'], charms: ['Source of Vitality', 'Frigid Aura', OV, 'Pursuit of Victory'] },
  ] },
  { name: { vi: 'Map & Tháp', en: 'Map & Tower' }, sets: [
    { label: { vi: 'Tập trung vô boss', en: 'Boss focus' }, techniques: [DP, SWB, SS, 'Phantom Blade'], charms: [DA, HA, BM, BA] },
    { label: { vi: 'Phản DMG', en: 'Reflect DMG' }, techniques: [VS, DP, LSA, SS], charms: ['Rebound', HA, SP, BA] },
    { label: { vi: 'Nạp ít', en: 'Low spender' }, techniques: ['Guardian Ring', DP, 'Forceful Charge', SS], charms: [DA, HA, 'Eye for an Eye', BA] },
    { label: 'Double Taunt Shield', techniques: [DP, HC, HS, SS], charms: [IWL, DA, HA, BA] },
    { label: 'Double Taunt DPS', techniques: [LSA, SS, HC, HS], charms: [IWL, BM, SP, BA] },
    { label: 'Soul Protection + Solo', techniques: [VS, LSA, DP, SS], charms: [DA, HA, SP, BA] },
  ] },
  { name: 'Tournament', sets: [
    { label: 'F2P', techniques: [VS, LS, LT, HC], charms: [IWL, BM, OV, BA] },
    { label: 'P2W', techniques: [VS, DP, LT, HC], charms: [IWL, HA, OV, 'Feline Dance'] },
    { label: 'F2P + Double Taunt', techniques: [LS, LT, HC, HS], charms: [IWL, BM, OV, BA] },
    { label: 'P2W + Double Taunt', techniques: [VS, LT, HC, HS], charms: [IWL, OV, BA, 'Feline Dance'] },
  ] },
  { name: 'Arena', sets: [
    { label: 'Counter Warrior', techniques: [VS, LSA, SWB, SS], charms: [DA, SP, BM, BA] },
    { label: 'Counter Mage', techniques: [VS, LSA, 'Leap Attack', SS], charms: ['Rebound', 'Reflective Armor', SP, HA] },
    { label: 'Counter Sage', techniques: [LS, 'Leap Attack', SWB, SS], charms: [DA, BM, 'Reflective Armor', SP] },
  ] },
];

const SE = 'Shadow Erosion', LM = 'Linked Misfortune', SV = 'Shadow Vengeance', MB = 'Mantra of Blessings', NB = "Night's Blessing";

// T4 Dominator
export const DOMINATOR = [
  { name: 'PvP', sets: [
    { label: 'Decoy Clone', techniques: ['Decoy Clone', 'Mana Blast', 'Dark Bullet', 'Shadow Impact'], charms: [MB, SE, LM, SV] },
    { label: 'Soul Pact', techniques: ['Frenzy Totem', 'Dark Bullet', 'Dark Starburst', 'Shadow of Termination'], charms: ['Soul Pact Resonance', SE, LM, SV] },
  ] },
  { name: 'PvE', sets: [
    { label: 'Semi', techniques: ['Void Blessing', 'Rejuvenating Rain', 'Mana Blast', 'Shadow Impact'], charms: [LM, SE, MB, 'Healing Mastery'] },
    { label: 'Solo', techniques: ['Dark Bullet', 'Dark Starburst', 'Mana Blast', 'Shadow of Termination'], charms: [NB, LM, SE, SV] },
    { label: 'AoE', techniques: ['Weakening Hex', 'Abyssal Hand', 'Mana Blast', 'Shadow Impact'], charms: [NB, LM, SE, 'Mana Surge'] },
  ] },
];

const FB = 'Formation Breaker', SLB = 'Starlight Burst', DW = 'Divine Wrath', TJ = 'Thunder of Judgment', LMy = 'Lightning Mystery', RS = 'Radiant Sear', RC = 'Rapid Cast', MS = 'Mana Surge';

// T4 Destroyer
// Early game: bộ Horizon trước đó.
const WIND_T = [FB, 'Howling Hurricane', 'Wind Blade Spiral', "Wind's Delight"];
export const DESTROYER_EARLY = [
  { name: 'PvE', sets: [
    { label: { vi: 'Map & Tháp', en: 'Map & Tower' }, techniques: [FB, SLB, DW, 'Lightning Chain'], charms: [LMy, RS, 'Overload Protection', MS] },
    { label: { vi: 'Phó bản', en: 'Dungeon' }, techniques: [FB, SLB, TJ, DW], charms: [LMy, RS, RC, MS] },
    { label: 'Gem Tower', techniques: [FB, 'Fiery Star Trail', 'Meteoric Flames', SLB], charms: ['Fiery Burst', 'Fiery Rejuvenation', RC, MS] },
    { label: { vi: 'Thánh thú', en: 'Sacred Beast' }, techniques: [FB, 'Meteoric Flames', TJ, DW], charms: [LMy, RS, RC, MS] },
  ] },
  { name: 'PvP', sets: [
    { label: { vi: '1v1 Ánh sáng', en: '1v1 Light' }, techniques: [FB, SLB, TJ, DW], charms: [LMy, RS, RC, MS] },
    { label: { vi: '1v1 Gió', en: '1v1 Wind' }, techniques: WIND_T, charms: ['Cyclone Lament', 'Repelling Wind', RC, 'Overload Protection'] },
    { label: { vi: '4v4 Nước', en: '4v4 Water' }, techniques: [FB, 'Aqua Vortex', 'Frosty Nova', 'Flowing Doom'], charms: ['Water to Ice', 'Shattering Ice', RC, MS] },
    { label: { vi: '4v4 Gió', en: '4v4 Wind' }, techniques: WIND_T, charms: ['Cyclone Lament', 'Repelling Wind', RC, RS] },
  ] },
];

// Late game.
const MF = 'Meteoric Flames', VB = 'Void Bubble', OP = 'Overload Protection', IoL = 'Incarnation of Light';
const MAIN_T = [FB, MF, TJ, DW];
const PANDA = { vi: 'Fantomon: Pandarial.', en: 'Fantomon: Pandarial.' };
const NYX = { vi: 'Fantomon: Nyxarchon.', en: 'Fantomon: Nyxarchon.' };
export const DESTROYER = [
  { name: 'PvE', sets: [
    { label: { vi: 'Phó bản (Pandarial)', en: 'Dungeon (Pandarial)' }, techniques: MAIN_T, charms: [RS, VB, LMy, IoL], note: PANDA },
    { label: { vi: 'Phó bản (Nyxarchon)', en: 'Dungeon (Nyxarchon)' }, techniques: MAIN_T, charms: [RS, RC, VB, MS], note: NYX },
    { label: { vi: '15 lượt', en: '15 turns' }, techniques: MAIN_T, charms: [RS, RC, 'Curse Resonance', MS], note: NYX },
    { label: 'Boss', techniques: MAIN_T, charms: [IoL, MS, RS, LMy], note: PANDA },
    { label: 'Gem Tower', techniques: [FB, 'Fiery Star Trail', 'Blazing Fire Ring', MF], charms: [RS, RC, 'Fiery Burst', MS], note: PANDA },
    { label: { vi: 'PvE khó', en: 'Hard PvE' }, techniques: ['Protective Rune', 'Crimson Whirl', 'Fiery Star Trail', MF], charms: [VB, OP, 'Fiery Burst', 'Frost Guard'], note: PANDA },
  ] },
  { name: 'PvP', sets: [
    { label: { vi: 'Thủ (Pandarial)', en: 'Defense (Pandarial)' }, techniques: MAIN_T, charms: [VB, OP, IoL, RS], note: PANDA },
    { label: { vi: 'Thủ (Nyxarchon)', en: 'Defense (Nyxarchon)' }, techniques: MAIN_T, charms: [VB, OP, RC, RS], note: NYX },
    { label: { vi: 'Công', en: 'Attack' }, techniques: MAIN_T, charms: [VB, OP, 'Repelling Wind', RS], note: PANDA },
  ] },
];
