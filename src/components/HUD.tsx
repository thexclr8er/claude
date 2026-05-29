import { Link } from 'react-router-dom';
import { useProgress } from '../state/ProgressContext';
import { nextLevel, levelProgress, BADGES } from '../data/levels';

export function HUD() {
  const { totalXp, level, completedCount, totalMissions, earnedBadges, resetProgress } =
    useProgress();
  const next = nextLevel(totalXp);
  const progress = levelProgress(totalXp);
  const earnedIds = new Set(earnedBadges.map((b) => b.id));

  return (
    <header className="sticky top-0 z-30 border-b border-frontier-800/70 bg-frontier-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="group flex items-center gap-2 font-display text-lg font-semibold">
          <span className="text-2xl">🗺️</span>
          <span className="text-frontier-50 group-hover:text-white">Learn Claude</span>
          <span className="hidden text-frontier-400 sm:inline">— The Open World</span>
        </Link>

        <div className="flex min-w-[14rem] flex-1 items-center gap-3">
          <div className="text-right">
            <div className="text-xs uppercase tracking-wide text-frontier-400">Level {level.level}</div>
            <div className="font-display text-sm font-semibold text-ember-400">{level.title}</div>
          </div>
          <div className="flex-1">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-frontier-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-ember-500 to-ember-400 transition-[width] duration-500"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[11px] text-frontier-400">
              <span>{totalXp} XP</span>
              <span>{next ? `${next.minXp} XP → ${next.title}` : 'Max level reached'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right text-xs text-frontier-300">
            <div className="font-semibold text-frontier-100">
              {completedCount}/{totalMissions}
            </div>
            <div className="text-frontier-400">missions</div>
          </div>

          <div className="flex items-center gap-1" title="Badges">
            {BADGES.map((b) => (
              <span
                key={b.id}
                title={`${b.title} — ${b.description}`}
                className={
                  earnedIds.has(b.id)
                    ? 'text-lg'
                    : 'text-lg opacity-25 grayscale'
                }
              >
                {b.emoji}
              </span>
            ))}
          </div>

          <button
            onClick={() => {
              if (confirm('Reset all progress? This clears your XP, completions, and personal bests.')) {
                resetProgress();
              }
            }}
            className="rounded-md border border-frontier-700 px-2 py-1 text-xs text-frontier-300 transition hover:border-frontier-500 hover:text-frontier-100"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
