// Content model for "Learn Claude — The Open World".
// Realms are regions on the map; each holds Missions grouped by Tier.

export type Surface =
  | 'chat' // claude.ai chat
  | 'code-web' // claude.ai/code (Claude Code on the web)
  | 'claude-code' // Claude Code CLI / IDE
  | 'desktop' // Claude desktop app
  | 'mobile' // Claude mobile app
  | 'api' // Anthropic API / Agent SDK
  | 'everywhere'; // surface-agnostic concept

// The mastery ladder inside every realm.
export type Tier = 'discover' | 'practice' | 'mastery' | 'limit';

export interface Challenge {
  /** The headline objective, e.g. "Take an unattended coding run all the way to green". */
  goal: string;
  /** What "max" looks like + the relevant ceiling (1M context, effort Max, N parallel agents). */
  pushTheLimit: string;
  /** Label for the personal-best input, e.g. "Minutes unattended" or "Parallel agents". */
  metricLabel: string;
  /** Concrete tips for pushing the limit safely and far. */
  tips: string[];
}

export interface Mission {
  /** Unique, kebab-case, e.g. "code-longest-run". */
  id: string;
  realmId: string;
  title: string;
  tier: Tier;
  /** What the feature is. */
  what: string;
  /** Why it matters. */
  why: string;
  /** When to reach for it. */
  when: string;
  /** How to do it — concrete, ordered steps. */
  how: string[];
  /** The 🎯 copy-paste prompt that triggers hands-on learning on the real surface. */
  prompt: string;
  surface: Surface;
  /** Real external URL (docs / the surface itself). */
  link: string;
  /** ISO date (YYYY-MM-DD) the content + link were last checked. Surfaced in the UI; tests flag staleness. */
  lastVerified: string;
  xp: number;
  difficulty: 1 | 2 | 3;
  /** Present iff tier === 'limit'. */
  challenge?: Challenge;
}

export interface Realm {
  id: string;
  /** Display + suggested-route order. */
  order: number;
  name: string;
  emoji: string;
  tagline: string;
  blurb: string;
  /** Human label for the primary surface, e.g. "claude.ai/code". */
  surfaceLabel: string;
  difficulty: 1 | 2 | 3;
  /** Percent coordinates (0–100) for placement on the map. */
  position: { x: number; y: number };
  /** ADVISORY only — drives the "Recommended level N" badge. Never gates access. */
  recommendedLevel: number;
  /** ADVISORY only — draws the non-binding suggested-route line on the map. */
  prereqRealmId?: string;
  missions: Mission[];
}

export const TIER_META: Record<Tier, { label: string; blurb: string; order: number }> = {
  discover: { label: 'Discover', blurb: 'What it is, why it matters, when to reach for it.', order: 0 },
  practice: { label: 'Practice', blurb: 'Hands-on reps that build real fluency.', order: 1 },
  mastery: { label: 'Mastery', blurb: 'Combine the feature with others like a pro.', order: 2 },
  limit: { label: 'Limit-Push', blurb: 'Take the feature to its ceiling. Log your personal best.', order: 3 },
};

export const SURFACE_META: Record<Surface, { label: string }> = {
  chat: { label: 'claude.ai' },
  'code-web': { label: 'claude.ai/code' },
  'claude-code': { label: 'Claude Code (CLI/IDE)' },
  desktop: { label: 'Claude desktop app' },
  mobile: { label: 'Claude mobile app' },
  api: { label: 'Anthropic API / Agent SDK' },
  everywhere: { label: 'Everywhere' },
};
