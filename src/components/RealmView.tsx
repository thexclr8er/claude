import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRealm } from '../data';
import { TIER_META, type Tier } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { RecommendedLevel, Stars, SurfaceTag, TierBadge } from './ui';

const TIER_ORDER: Tier[] = ['discover', 'practice', 'mastery', 'limit'];

export function RealmView() {
  const { realmId } = useParams();
  const navigate = useNavigate();
  const realm = realmId ? getRealm(realmId) : undefined;
  const { isComplete, realmProgress } = useProgress();

  if (!realm) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 text-center">
        <p className="text-frontier-300">That realm doesn’t exist.</p>
        <Link to="/" className="mt-3 inline-block text-ember-400 hover:underline">
          ← Back to the map
        </Link>
      </main>
    );
  }

  const prog = realmProgress(realm.id);

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <Link to="/" className="text-sm text-frontier-400 hover:text-frontier-100">
        ← The Open World
      </Link>

      <header className="mt-3 rounded-2xl border border-frontier-800 bg-frontier-950/60 p-5">
        <div className="flex items-start gap-4">
          <span className="text-4xl">{realm.emoji}</span>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold text-frontier-50">{realm.name}</h1>
            <p className="mt-0.5 text-sm italic text-frontier-300">{realm.tagline}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <Stars n={realm.difficulty} />
              <RecommendedLevel n={realm.recommendedLevel} />
              <span className="rounded-md bg-frontier-900/70 px-2 py-0.5 text-frontier-300">
                {realm.surfaceLabel}
              </span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-frontier-200">{realm.blurb}</p>

        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-frontier-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-ember-500 to-moss-400 transition-[width]"
              style={{ width: `${Math.round(prog.ratio * 100)}%` }}
            />
          </div>
          <div className="mt-1 text-xs text-frontier-400">
            {prog.completed} of {prog.total} missions complete
          </div>
        </div>
      </header>

      <div className="mt-6 space-y-6">
        {TIER_ORDER.map((tier) => {
          const missions = realm.missions.filter((m) => m.tier === tier);
          if (!missions.length) return null;
          return (
            <section key={tier}>
              <div className="mb-2 flex items-baseline gap-3">
                <h2 className="font-display text-lg font-semibold text-frontier-100">
                  {TIER_META[tier].label}
                </h2>
                <p className="text-xs text-frontier-400">{TIER_META[tier].blurb}</p>
              </div>
              <ul className="space-y-2">
                {missions.map((m) => {
                  const done = isComplete(m.id);
                  return (
                    <li key={m.id}>
                      <button
                        onClick={() => navigate(`/realm/${realm.id}/${m.id}`)}
                        className="flex w-full items-center gap-3 rounded-xl border border-frontier-800 bg-frontier-950/40 p-3 text-left transition hover:border-frontier-600 hover:bg-frontier-900/50"
                      >
                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${
                            done
                              ? 'border-moss-500 bg-moss-500 text-frontier-950'
                              : 'border-frontier-600 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                        <span className="flex-1">
                          <span className="block font-medium text-frontier-50">{m.title}</span>
                          <span className="mt-1 flex flex-wrap items-center gap-2">
                            <TierBadge tier={m.tier} />
                            <SurfaceTag surface={m.surface} />
                            <Stars n={m.difficulty} />
                            <span className="text-[11px] text-frontier-500">+{m.xp} XP</span>
                          </span>
                        </span>
                        <span className="text-frontier-500">→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
