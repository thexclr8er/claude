import { useNavigate } from 'react-router-dom';
import { REALMS } from '../data';
import { useProgress } from '../state/ProgressContext';
import { Stars } from './ui';
import type { Realm } from '../data/types';

// Build the suggested-route segments from prereqRealmId (advisory, non-binding).
function routeSegments(): Array<{ from: Realm; to: Realm }> {
  const byId = new Map(REALMS.map((r) => [r.id, r]));
  const segs: Array<{ from: Realm; to: Realm }> = [];
  for (const r of REALMS) {
    if (r.prereqRealmId) {
      const from = byId.get(r.prereqRealmId);
      if (from) segs.push({ from, to: r });
    }
  }
  return segs;
}

export function WorldMap() {
  const navigate = useNavigate();
  const { realmProgress } = useProgress();
  const segments = routeSegments();

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-5">
        <h1 className="font-display text-2xl font-bold text-frontier-50">The Open World</h1>
        <p className="mt-1 max-w-2xl text-sm text-frontier-300">
          Every region is a Claude capability. The dotted trail is a <em>suggested</em> route from
          Chat Village out to the frontier — but the whole map is open. Wander anywhere, anytime. XP
          and levels are your score, never a gate.
        </p>
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl border border-frontier-800 bg-frontier-950/60 shadow-2xl">
        {/* Aspect-ratio box keeps node placement stable across widths. */}
        <div className="relative w-full" style={{ paddingBottom: '62%' }}>
          {/* Suggested-route lines */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {segments.map(({ from, to }) => (
              <line
                key={`${from.id}-${to.id}`}
                x1={from.position.x}
                y1={from.position.y}
                x2={to.position.x}
                y2={to.position.y}
                stroke="rgba(145,176,216,0.35)"
                strokeWidth={0.4}
                strokeDasharray="1.4 1.4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Realm nodes */}
          {REALMS.map((realm) => {
            const prog = realmProgress(realm.id);
            const pct = Math.round(prog.ratio * 100);
            return (
              <button
                key={realm.id}
                onClick={() => navigate(`/realm/${realm.id}`)}
                style={{ left: `${realm.position.x}%`, top: `${realm.position.y}%` }}
                className="group absolute z-10 flex w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-center focus:outline-none"
              >
                {/* Completion ring around the emoji */}
                <span className="relative grid h-16 w-16 place-items-center">
                  <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="rgba(13,22,38,0.85)"
                      stroke="rgba(36,63,109,0.9)"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      stroke={pct === 100 ? 'var(--color-moss-400)' : 'var(--color-ember-500)'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={`${(pct / 100) * 2 * Math.PI * 16} ${2 * Math.PI * 16}`}
                    />
                  </svg>
                  <span className="text-2xl transition-transform group-hover:scale-110">
                    {realm.emoji}
                  </span>
                  {pct === 100 && (
                    <span className="absolute -right-1 -top-1 rounded-full bg-moss-500 px-1 text-[10px] font-bold text-frontier-950">
                      ✓
                    </span>
                  )}
                </span>

                <span className="font-display text-sm font-semibold leading-tight text-frontier-50 group-hover:text-white">
                  {realm.name}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-frontier-400">
                  <Stars n={realm.difficulty} />
                  <span>· lv {realm.recommendedLevel}</span>
                </span>
                <span className="text-[10px] text-frontier-500">
                  {prog.completed}/{prog.total} done
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-frontier-500">
        Difficulty stars and “recommended level” are advice, not locks. Click any realm to enter.
      </p>
    </main>
  );
}
