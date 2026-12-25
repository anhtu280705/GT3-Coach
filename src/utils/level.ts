export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  nextXp: number | null;
  pct: number;
}

const LEVEL_TIERS = [
  { level: 1, min: 0, max: 200, title: 'Khởi động' },
  { level: 2, min: 200, max: 500, title: 'Vững nền tảng' },
  { level: 3, min: 500, max: 1000, title: 'Săn điểm B' },
  { level: 4, min: 1000, max: 1700, title: 'Thành thạo MI1131' },
  { level: 5, min: 1700, max: null, title: 'Sẵn sàng 7.5+' },
];

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, Number.isFinite(xp) ? xp : 0);
  const tier =
    LEVEL_TIERS.find((t) => t.max === null || safeXp < t.max) ??
    LEVEL_TIERS[LEVEL_TIERS.length - 1];

  if (tier.max === null) {
    return {
      level: tier.level,
      title: tier.title,
      currentXp: safeXp,
      nextXp: null,
      pct: 100,
    };
  }

  const span = tier.max - tier.min;
  const pct = Math.min(100, Math.max(0, Math.round(((safeXp - tier.min) / span) * 100)));
  return {
    level: tier.level,
    title: tier.title,
    currentXp: safeXp,
    nextXp: tier.max,
    pct,
  };
}
