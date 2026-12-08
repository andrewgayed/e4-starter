export type EnemyKind = "drone" | "dart" | "turret" | "lancer";

export type Formation = "line" | "vee" | "column" | "pincer";

export interface Wave {
  time: number;
  kind: EnemyKind;
  count: number;
  position: number;
  formation: Formation;
}

export interface Sector {
  name: string;
  subtitle: string;
  length: number;
  waves: Wave[];
}

function wave(
  time: number,
  kind: EnemyKind,
  count: number,
  position: number,
  formation: Formation,
): Wave {
  return { time, kind, count, position, formation };
}

export const SECTORS: Sector[] = [
  {
    name: "Outer Drift",
    subtitle: "Scouts ahead",
    length: 1560,
    waves: [
      wave(60, "drone", 4, 240, "line"),
      wave(360, "drone", 5, 168, "vee"),
      wave(660, "drone", 5, 312, "vee"),
      wave(960, "drone", 6, 240, "line"),
      wave(1200, "drone", 4, 120, "column"),
      wave(1260, "drone", 4, 360, "column"),
    ],
  },
  {
    name: "Shatter Belt",
    subtitle: "Divers incoming",
    length: 1800,
    waves: [
      wave(60, "drone", 6, 240, "vee"),
      wave(300, "dart", 4, 240, "line"),
      wave(600, "dart", 5, 144, "column"),
      wave(720, "dart", 5, 336, "column"),
      wave(1020, "drone", 7, 240, "line"),
      wave(1140, "dart", 5, 240, "vee"),
      wave(1440, "dart", 6, 240, "line"),
    ],
  },
  {
    name: "Gun Lanes",
    subtitle: "Turrets online",
    length: 1920,
    waves: [
      wave(60, "turret", 1, 240, "line"),
      wave(240, "drone", 6, 240, "vee"),
      wave(540, "turret", 2, 240, "line"),
      wave(840, "dart", 6, 240, "column"),
      wave(1080, "turret", 2, 240, "line"),
      wave(1140, "drone", 6, 240, "line"),
      wave(1500, "turret", 3, 240, "line"),
    ],
  },
  {
    name: "Lancer Gate",
    subtitle: "Crossfire",
    length: 1920,
    waves: [
      wave(60, "lancer", 4, 240, "pincer"),
      wave(360, "dart", 6, 240, "vee"),
      wave(600, "lancer", 6, 240, "pincer"),
      wave(780, "turret", 2, 240, "line"),
      wave(1140, "lancer", 6, 240, "pincer"),
      wave(1260, "drone", 8, 240, "vee"),
      wave(1560, "dart", 8, 240, "line"),
    ],
  },
  {
    name: "Last Approach",
    subtitle: "Everything they have",
    length: 2040,
    waves: [
      wave(60, "turret", 3, 240, "line"),
      wave(180, "lancer", 6, 240, "pincer"),
      wave(540, "dart", 6, 120, "column"),
      wave(540, "dart", 6, 360, "column"),
      wave(900, "drone", 9, 240, "vee"),
      wave(1020, "turret", 2, 240, "line"),
      wave(1320, "lancer", 8, 240, "pincer"),
      wave(1560, "dart", 8, 240, "vee"),
    ],
  },
];

export const BOSS_NAME = "The Warden";

export const SECTOR_GRACE_TICKS = 240;

export const ENEMY_STATS = {
  drone: {
    hp: 2,
    score: 100,
    radius: 13,
    dropChance: 0.015,
    canShoot: true,
  },
  dart: {
    hp: 1,
    score: 150,
    radius: 12,
    dropChance: 0.015,
    canShoot: false,
  },
  turret: {
    hp: 12,
    score: 400,
    radius: 19,
    dropChance: 0.3,
    canShoot: true,
  },
  lancer: {
    hp: 4,
    score: 250,
    radius: 15,
    dropChance: 0.06,
    canShoot: true,
  },
};
