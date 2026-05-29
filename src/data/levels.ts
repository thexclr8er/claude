// XP thresholds, level titles, and badge definitions.
// Levels/badges are SCORE ONLY — they never gate access to any realm.

export interface Level {
  level: number;
  title: string;
  /** Minimum cumulative XP to reach this level. */
  minXp: number;
}

// 8-level suggested progression: from settling in to building an internal tool.
export const LEVELS: Level[] = [
  { level: 1, title: 'Settler', minXp: 0 },
  { level: 2, title: 'Trailhead Scout', minXp: 250 },
  { level: 3, title: 'Pathfinder', minXp: 600 },
  { level: 4, title: 'Ranger', minXp: 1100 },
  { level: 5, title: 'Expedition Lead', minXp: 1800 },
  { level: 6, title: 'Wayfarer', minXp: 2700 },
  { level: 7, title: 'Vanguard', minXp: 3800 },
  { level: 8, title: 'Frontier Cartographer', minXp: 5000 },
];

export function levelForXp(xp: number): Level {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) current = lvl;
    else break;
  }
  return current;
}

/** The next level above the current one, or null at max level. */
export function nextLevel(xp: number): Level | null {
  const current = levelForXp(xp);
  const idx = LEVELS.findIndex((l) => l.level === current.level);
  return LEVELS[idx + 1] ?? null;
}

/** Progress (0–1) from the current level's threshold toward the next. 1 at max level. */
export function levelProgress(xp: number): number {
  const current = levelForXp(xp);
  const next = nextLevel(xp);
  if (!next) return 1;
  const span = next.minXp - current.minXp;
  return span <= 0 ? 1 : Math.min(1, (xp - current.minXp) / span);
}

import type { Tier } from './types';

// Base XP awarded for completing a mission of each tier.
export const TIER_XP: Record<Tier, number> = {
  discover: 50,
  practice: 75,
  mastery: 100,
  limit: 150,
};

// Bonus XP the first time a personal best is logged on a Limit-Push challenge.
export const PERSONAL_BEST_BONUS_XP = 75;

export interface Badge {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export const BADGES: Badge[] = [
  {
    id: 'first-steps',
    emoji: '🥾',
    title: 'First Steps',
    description: 'Complete your first mission.',
  },
  {
    id: 'realm-cleared',
    emoji: '🏴',
    title: 'Realm Cleared',
    description: 'Complete every mission in a single realm.',
  },
  {
    id: 'limit-breaker',
    emoji: '🔥',
    title: 'Limit Breaker',
    description: 'Log a personal best on every Limit-Push challenge.',
  },
  {
    id: 'cartographer',
    emoji: '🗺️',
    title: 'Frontier Cartographer',
    description: 'Complete every mission in the whole world.',
  },
];
