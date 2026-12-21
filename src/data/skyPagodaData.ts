import { EnemyArchetype, Rarity, SkillElement, StageDef } from '../types/game';

export const SKY_PAGODA_TOTAL_TIERS = 100;

export type SkyPagodaOrbKind =
  | 'gold'
  | 'shards'
  | 'dust'
  | 'dew'
  | 'seals'
  | 'gear';

export interface SkyPagodaDisplayOrb {
  kind: SkyPagodaOrbKind;
  count: number;
  label: string;
  rarityHint: Rarity;
}

export interface SkyPagodaWingPalette {
  skyTop: string;
  skyMid: string;
  archDark: string;
  cloudTint: string;
  eaveColor: string;
  pillarColor: string;
  lanternGlow: string;
}

export interface SkyPagodaWingDef {
  wingIndex: number;
  name: string;
  subtitle: string;
  tierMin: number;
  tierMax: number;
  element: SkillElement | 'Chaos';
  regularName: string;
  eliteName: string;
  bossName: string;
  regularArchetype: EnemyArchetype;
  bossArchetype: EnemyArchetype;
  accentHex: string;
  palette: SkyPagodaWingPalette;
}

export const SKY_PAGODA_WINGS: SkyPagodaWingDef[] = [
  {
    wingIndex: 1,
    name: 'Zephyr Gatehouse',
    subtitle: 'Tiers 1 – 10',
    tierMin: 1,
    tierMax: 10,
    element: 'Air',
    regularName: 'Cloud-Skiff Scout',
    eliteName: 'Gale-Lance Captain',
    bossName: 'Gale-Corsair Warden',
    regularArchetype: 'corsair',
    bossArchetype: 'general',
    accentHex: '#7DD3FC',
    palette: {
      skyTop: '#0C2B47',
      skyMid: '#12466E',
      archDark: '#0A1A2B',
      cloudTint: '#BAE6FD',
      eaveColor: '#0284C7',
      pillarColor: '#1E3A5F',
      lanternGlow: '#FDE047',
    },
  },
  {
    wingIndex: 2,
    name: 'Updraft Cloister',
    subtitle: 'Tiers 11 – 20',
    tierMin: 11,
    tierMax: 20,
    element: 'Air',
    regularName: 'Mist-Feather Harpy',
    eliteName: 'Wind-Chime Cantor',
    bossName: 'Sky-Harpy Queen',
    regularArchetype: 'acolyte',
    bossArchetype: 'cantor',
    accentHex: '#67E8F9',
    palette: {
      skyTop: '#083344',
      skyMid: '#0E556B',
      archDark: '#071F28',
      cloudTint: '#A5F3FC',
      eaveColor: '#0891B2',
      pillarColor: '#164E63',
      lanternGlow: '#67E8F9',
    },
  },
  {
    wingIndex: 3,
    name: 'Drift-Ring Terrace',
    subtitle: 'Tiers 21 – 30',
    tierMin: 21,
    tierMax: 30,
    element: 'Light',
    regularName: 'Prism Sentinel',
    eliteName: 'Halcyon Lancer',
    bossName: 'Drift-Ring Arbitrator',
    regularArchetype: 'sentinel',
    bossArchetype: 'pontiff',
    accentHex: '#38BDF8',
    palette: {
      skyTop: '#0F2A56',
      skyMid: '#1E4A82',
      archDark: '#0B1830',
      cloudTint: '#E0F2FE',
      eaveColor: '#2563EB',
      pillarColor: '#1E3A8A',
      lanternGlow: '#FEF08A',
    },
  },
  {
    wingIndex: 4,
    name: 'Bronze Astrolabe Hall',
    subtitle: 'Tiers 31 – 40',
    tierMin: 31,
    tierMax: 40,
    element: 'Air',
    regularName: 'Orrery Construct',
    eliteName: 'Aether Chronomancer',
    bossName: 'Astrolabe Regent',
    regularArchetype: 'golem',
    bossArchetype: 'geomancer',
    accentHex: '#60A5FA',
    palette: {
      skyTop: '#1E2547',
      skyMid: '#2D3A69',
      archDark: '#121528',
      cloudTint: '#CBD5E1',
      eaveColor: '#B45309',
      pillarColor: '#334155',
      lanternGlow: '#FBBF24',
    },
  },
  {
    wingIndex: 5,
    name: 'Stormtalon Belfry',
    subtitle: 'Tiers 41 – 50',
    tierMin: 41,
    tierMax: 50,
    element: 'Chaos',
    regularName: 'Raider Sky-Reaver',
    eliteName: 'Squall-Talon Knight',
    bossName: 'Stormtalon Commodore',
    regularArchetype: 'corsair',
    bossArchetype: 'overlord',
    accentHex: '#C084FC',
    palette: {
      skyTop: '#24143D',
      skyMid: '#3B2063',
      archDark: '#140B24',
      cloudTint: '#DDD6FE',
      eaveColor: '#7C3AED',
      pillarColor: '#2E1065',
      lanternGlow: '#E879F9',
    },
  },
  {
    wingIndex: 6,
    name: 'Fallen Anchor Gallery',
    subtitle: 'Tiers 51 – 60',
    tierMin: 51,
    tierMax: 60,
    element: 'Void',
    regularName: 'Sunken Chain-Wraith',
    eliteName: 'Anchor-Bound Duelist',
    bossName: 'Warden of the Fallen Crown',
    regularArchetype: 'cenotaph',
    bossArchetype: 'siege',
    accentHex: '#94A3B8',
    palette: {
      skyTop: '#111827',
      skyMid: '#1F2937',
      archDark: '#080C12',
      cloudTint: '#94A3B8',
      eaveColor: '#475569',
      pillarColor: '#1E293B',
      lanternGlow: '#38BDF8',
    },
  },
  {
    wingIndex: 7,
    name: 'Sunwind Spire',
    subtitle: 'Tiers 61 – 70',
    tierMin: 61,
    tierMax: 70,
    element: 'Fire',
    regularName: 'Solaris Fledgling',
    eliteName: 'Sunflare Valkyrie',
    bossName: 'Solaris Roc Sovereign',
    regularArchetype: 'beast',
    bossArchetype: 'chaos_juggernaut',
    accentHex: '#FB923C',
    palette: {
      skyTop: '#3B180A',
      skyMid: '#6E2B0E',
      archDark: '#1F0C05',
      cloudTint: '#FED7AA',
      eaveColor: '#EA580C',
      pillarColor: '#431407',
      lanternGlow: '#FDE047',
    },
  },
  {
    wingIndex: 8,
    name: 'Halcyon Sanctum',
    subtitle: 'Tiers 71 – 80',
    tierMin: 71,
    tierMax: 80,
    element: 'Light',
    regularName: 'Alabaster Seraph',
    eliteName: 'Radiant Choir-Master',
    bossName: 'Halcyon High Archon',
    regularArchetype: 'cantor',
    bossArchetype: 'pontiff',
    accentHex: '#FDE047',
    palette: {
      skyTop: '#2A2510',
      skyMid: '#4A3F16',
      archDark: '#171408',
      cloudTint: '#FEF08A',
      eaveColor: '#CA8A04',
      pillarColor: '#422006',
      lanternGlow: '#FEF9C3',
    },
  },
  {
    wingIndex: 9,
    name: 'Tempest Eyrie Apex',
    subtitle: 'Tiers 81 – 90',
    tierMin: 81,
    tierMax: 90,
    element: 'Air',
    regularName: 'Lightning-Core Drake',
    eliteName: 'Cyclone Inquisitor',
    bossName: 'Tempest Storm-Seraph',
    regularArchetype: 'rime',
    bossArchetype: 'chaos_mage',
    accentHex: '#818CF8',
    palette: {
      skyTop: '#161B45',
      skyMid: '#26306E',
      archDark: '#0C0F29',
      cloudTint: '#C7D2FE',
      eaveColor: '#4F46E5',
      pillarColor: '#1E1B4B',
      lanternGlow: '#67E8F9',
    },
  },
  {
    wingIndex: 10,
    name: 'Crown of Zephyria',
    subtitle: 'Tiers 91 – 100',
    tierMin: 91,
    tierMax: 100,
    element: 'Chaos',
    regularName: 'Zephyria Vanguard',
    eliteName: 'Crimson Gale Herald',
    bossName: 'Zephyria · Sovereign of the Gale',
    regularArchetype: 'chaos_hound',
    bossArchetype: 'harbinger',
    accentHex: '#F43F5E',
    palette: {
      skyTop: '#2E0F1D',
      skyMid: '#52182D',
      archDark: '#17070D',
      cloudTint: '#FECDD3',
      eaveColor: '#E11D48',
      pillarColor: '#4C0519',
      lanternGlow: '#FBBF24',
    },
  },
];

export interface SkyPagodaGoalDef {
  tier: number;
  title: string;
  gold: number;
  shards: number;
  spiritDew: number;
  relicDust: number;
  specialSeals: number;
  /** Towers do NOT reward Ancient (Act III top rarity); caps at Mythic. */
  gearRarity?: Rarity;
}

export const SKY_PAGODA_GOALS: SkyPagodaGoalDef[] = [
  { tier: 10, title: 'Clear Zephyr Gatehouse', gold: 4500, shards: 35, spiritDew: 10, relicDust: 55, specialSeals: 1 },
  { tier: 20, title: 'Clear Updraft Cloister', gold: 6500, shards: 45, spiritDew: 12, relicDust: 75, specialSeals: 1 },
  { tier: 30, title: 'Clear Drift-Ring Terrace', gold: 9000, shards: 55, spiritDew: 14, relicDust: 95, specialSeals: 2, gearRarity: 'epic' },
  { tier: 40, title: 'Clear Astrolabe Hall', gold: 12000, shards: 70, spiritDew: 16, relicDust: 120, specialSeals: 2 },
  { tier: 50, title: 'Conquer Stormtalon Belfry', gold: 16000, shards: 90, spiritDew: 20, relicDust: 150, specialSeals: 3, gearRarity: 'legendary' },
  { tier: 60, title: 'Clear Fallen Anchor Gallery', gold: 21000, shards: 110, spiritDew: 22, relicDust: 185, specialSeals: 3 },
  { tier: 70, title: 'Ascend Sunwind Spire', gold: 27000, shards: 135, spiritDew: 25, relicDust: 220, specialSeals: 4, gearRarity: 'legendary' },
  { tier: 80, title: 'Master Halcyon Sanctum', gold: 34000, shards: 165, spiritDew: 28, relicDust: 260, specialSeals: 4 },
  { tier: 90, title: 'Breach Tempest Eyrie Apex', gold: 42000, shards: 200, spiritDew: 32, relicDust: 320, specialSeals: 5 },
  { tier: 100, title: 'Crown of Zephyria', gold: 60000, shards: 280, spiritDew: 45, relicDust: 450, specialSeals: 8, gearRarity: 'mythic' },
];

export interface SkyPagodaTierDef {
  tier: number;
  wing: SkyPagodaWingDef;
  isBoss: boolean;
  isElite: boolean;
  enemyName: string;
  bossName: string;
  enemyLevel: number;
  recommendedCp: number;
  goldReward: number;
  shardReward: number;
  dustReward: number;
  dewReward: number;
  /** Towers never drop Ancient gear (Act III's top rarity); capped at Mythic. */
  dropRarity: Rarity;
  aheadPercent: number;
  displayOrbs: SkyPagodaDisplayOrb[];
}

export function getSkyPagodaWing(tier: number): SkyPagodaWingDef {
  const clamped = Math.max(1, Math.min(SKY_PAGODA_TOTAL_TIERS, Math.floor(tier)));
  return (
    SKY_PAGODA_WINGS.find((w) => clamped >= w.tierMin && clamped <= w.tierMax) ??
    SKY_PAGODA_WINGS[0]
  );
}

/**
 * Sky Pagoda recommended power scales smoothly from 1,500,000 (Tier 1)
 * to exactly 7,500,000 MAX (Tier 100) — never spiking above 7.5M.
 */
export function getSkyPagodaTierDef(tier: number): SkyPagodaTierDef {
  const t = Math.max(1, Math.min(SKY_PAGODA_TOTAL_TIERS, Math.floor(tier)));
  const wing = getSkyPagodaWing(t);
  const isBoss = t % 10 === 0;
  const isElite = !isBoss && t % 5 === 0;
  const progress = (t - 1) / (SKY_PAGODA_TOTAL_TIERS - 1); // 0 -> 1
  const baseCp = 1500000 + Math.round(6000000 * Math.pow(progress, 1.15));
  const recommendedCp = Math.min(
    7500000,
    isBoss
      ? Math.round(baseCp * 1.0)
      : isElite
      ? Math.round(baseCp * 0.96)
      : Math.round(baseCp * 0.92)
  );
  // Strictly no Ancient gear in Towers (matching Cathedral & Mines)
  const dropRarity: Rarity = t >= 70 ? 'mythic' : t >= 25 ? 'legendary' : 'epic';
  const goldReward = Math.round(1100 + t * 55 + (isBoss ? 800 : 0));
  const shardReward = Math.round(8 + Math.floor(t / 12) + (isBoss ? 10 : 0));
  const dustReward = Math.round(4 + Math.floor(t / 15) + (isBoss ? 8 : 0));
  const dewReward = isBoss ? 5 : isElite ? 2 : 1;
  const aheadPercent = Math.min(99.9, Number((12 + Math.pow(progress, 0.72) * 87.6).toFixed(1)));

  const displayOrbs: SkyPagodaDisplayOrb[] = isBoss
    ? [
        { kind: 'gear', count: 1, label: `T3 ${dropRarity} Gear`, rarityHint: dropRarity },
        { kind: 'dust', count: dustReward, label: 'Relic Dust', rarityHint: 'legendary' },
        { kind: 'seals', count: Math.max(1, Math.floor(t / 25)), label: 'Special Seals', rarityHint: 'mythic' },
      ]
    : [
        { kind: 'dust', count: dustReward, label: 'Relic Dust', rarityHint: 'legendary' },
        { kind: 'shards', count: shardReward, label: 'Star Shards', rarityHint: 'epic' },
        { kind: 'dew', count: dewReward, label: 'Spirit Dew', rarityHint: 'rare' },
      ];

  return {
    tier: t,
    wing,
    isBoss,
    isElite,
    enemyName: isBoss ? wing.bossName : isElite ? wing.eliteName : wing.regularName,
    bossName: wing.bossName,
    enemyLevel: 93 + Math.round(progress * 27), // Lv.93 -> Lv.120
    recommendedCp,
    goldReward,
    shardReward,
    dustReward,
    dewReward,
    dropRarity,
    aheadPercent,
    displayOrbs,
  };
}

export function buildSkyPagodaStageDef(tier: number): StageDef {
  const def = getSkyPagodaTierDef(tier);
  const tierFactor = def.isBoss ? 1.35 : def.isElite ? 1.12 : 1.0;
  const enemyHp = Math.round(def.recommendedCp * 1.15 * tierFactor);
  const enemyAtk = Math.round(def.recommendedCp * 0.048 * tierFactor);
  return {
    id: 5000 + def.tier,
    code: `SP-${def.tier}`,
    name: `Sky Pagoda · Tier ${def.tier}`,
    actLabel: 'Act III · Aetheris',
    continentId: 'air',
    biome: 'spire',
    element: def.wing.element,
    enemyName: def.enemyName,
    enemyElement: def.wing.element,
    enemyLevel: def.enemyLevel,
    enemyTier: def.isBoss ? 'boss' : def.isElite ? 'elite' : 'regular',
    bossName: def.isBoss ? def.enemyName : def.wing.bossName,
    bossElement: def.wing.element,
    bossTier: 'boss',
    recommendedCp: def.recommendedCp,
    enemyHp,
    enemyAtk,
    goldReward: def.goldReward,
    expReward: Math.round(1800 + def.tier * 90),
    shardReward: def.shardReward,
    skyPagodaTier: def.tier,
  };
}
