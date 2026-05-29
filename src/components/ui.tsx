import { SURFACE_META, TIER_META, type Surface, type Tier } from '../data/types';

export function Stars({ n }: { n: 1 | 2 | 3 }) {
  return (
    <span title={`Difficulty ${n}/3`} className="text-ember-400">
      {'★'.repeat(n)}
      <span className="text-frontier-700">{'★'.repeat(3 - n)}</span>
    </span>
  );
}

export function RecommendedLevel({ n }: { n: number }) {
  return (
    <span className="rounded-full border border-frontier-700 bg-frontier-900/60 px-2 py-0.5 text-[11px] font-medium text-frontier-300">
      Recommended level {n}
    </span>
  );
}

const TIER_CLASS: Record<Tier, string> = {
  discover: 'bg-frontier-700/40 text-frontier-100 border-frontier-600',
  practice: 'bg-frontier-600/30 text-frontier-100 border-frontier-500',
  mastery: 'bg-ember-600/25 text-ember-400 border-ember-600/60',
  limit: 'bg-ember-500/20 text-ember-400 border-ember-500',
};

export function TierBadge({ tier }: { tier: Tier }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${TIER_CLASS[tier]}`}
    >
      {TIER_META[tier].label}
    </span>
  );
}

export function SurfaceTag({ surface }: { surface: Surface }) {
  return (
    <span className="rounded-md bg-frontier-900/70 px-2 py-0.5 text-[11px] text-frontier-300">
      {SURFACE_META[surface].label}
    </span>
  );
}
