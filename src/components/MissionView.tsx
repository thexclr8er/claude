import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getMission, getRealm } from '../data';
import { SURFACE_META } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { RecommendedLevel, Stars, SurfaceTag, TierBadge } from './ui';

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wide text-ember-400">{label}</h3>
      <p className="mt-1 text-sm leading-relaxed text-frontier-200">{children}</p>
    </div>
  );
}

export function MissionView() {
  const { realmId, missionId } = useParams();
  const navigate = useNavigate();
  const mission = missionId ? getMission(missionId) : undefined;
  const realm = realmId ? getRealm(realmId) : undefined;

  const { isComplete, completeMission, uncompleteMission, logBest, getBest } = useProgress();
  const [copied, setCopied] = useState(false);

  if (!mission || !realm) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 text-center">
        <p className="text-frontier-300">That mission doesn’t exist.</p>
        <Link to="/" className="mt-3 inline-block text-ember-400 hover:underline">
          ← Back to the map
        </Link>
      </main>
    );
  }

  const done = isComplete(mission.id);
  const best = getBest(mission.id);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(mission.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <Link
        to={`/realm/${realm.id}`}
        className="text-sm text-frontier-400 hover:text-frontier-100"
      >
        ← {realm.emoji} {realm.name}
      </Link>

      <header className="mt-3">
        <div className="flex flex-wrap items-center gap-2">
          <TierBadge tier={mission.tier} />
          <SurfaceTag surface={mission.surface} />
          <Stars n={mission.difficulty} />
          <RecommendedLevel n={realm.recommendedLevel} />
          <span className="text-[11px] text-frontier-500">+{mission.xp} XP</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-frontier-50">{mission.title}</h1>
        <p className="mt-1 text-[11px] text-frontier-500">
          Last verified {mission.lastVerified}
        </p>
      </header>

      <div className="mt-5 grid gap-4 rounded-2xl border border-frontier-800 bg-frontier-950/50 p-5">
        <Section label="What it is">{mission.what}</Section>
        <Section label="Why it matters">{mission.why}</Section>
        <Section label="When to use it">{mission.when}</Section>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-ember-400">How to do it</h3>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-frontier-200">
            {mission.how.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* The 🎯 prompt */}
      <div className="mt-5 rounded-2xl border border-ember-600/40 bg-ember-600/10 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-semibold text-ember-400">🎯 Your prompt</h3>
          <button
            onClick={copyPrompt}
            className="rounded-md border border-ember-500 bg-ember-500/20 px-3 py-1 text-xs font-medium text-ember-400 transition hover:bg-ember-500/30"
          >
            {copied ? 'Copied!' : 'Copy prompt'}
          </button>
        </div>
        <p className="whitespace-pre-wrap rounded-lg bg-frontier-950/70 p-3 font-mono text-sm leading-relaxed text-frontier-100">
          {mission.prompt}
        </p>
        <a
          href={mission.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-frontier-100 underline decoration-ember-500/60 underline-offset-2 hover:text-white"
        >
          Open {SURFACE_META[mission.surface].label} ↗
        </a>
      </div>

      {/* Limit-Push challenge guide + personal-best tracker */}
      {mission.challenge && (
        <ChallengePanel
          missionId={mission.id}
          metricLabel={mission.challenge.metricLabel}
          goal={mission.challenge.goal}
          pushTheLimit={mission.challenge.pushTheLimit}
          tips={mission.challenge.tips}
          best={best}
          onLog={(value, note) => logBest(mission.id, value, note)}
        />
      )}

      {/* Completion control */}
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => {
            if (done) {
              uncompleteMission(mission.id);
            } else {
              completeMission(mission.id);
              // Send the player back to the realm to watch the progress bar tick up.
              navigate(`/realm/${realm.id}`);
            }
          }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            done
              ? 'border border-frontier-700 text-frontier-300 hover:border-frontier-500'
              : 'bg-moss-500 text-frontier-950 hover:bg-moss-400'
          }`}
        >
          {done ? '✓ Completed — undo' : 'Mark complete'}
        </button>
        {!done && (
          <span className="text-xs text-frontier-500">
            Do it on the real surface first, then claim your {mission.xp} XP.
          </span>
        )}
      </div>
    </main>
  );
}

function ChallengePanel({
  metricLabel,
  goal,
  pushTheLimit,
  tips,
  best,
  onLog,
}: {
  missionId: string;
  metricLabel: string;
  goal: string;
  pushTheLimit: string;
  tips: string[];
  best?: { value: number; note?: string; at: string };
  onLog: (value: number, note?: string) => void;
}) {
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');

  const submit = () => {
    const num = Number(value);
    if (!Number.isFinite(num)) return;
    onLog(num, note.trim() || undefined);
    setValue('');
    setNote('');
  };

  return (
    <div className="mt-5 rounded-2xl border border-ember-500/50 bg-frontier-950/60 p-5">
      <h3 className="flex items-center gap-2 font-display text-base font-bold text-ember-400">
        🔥 Limit-Push Challenge
      </h3>
      <p className="mt-2 text-sm font-medium text-frontier-100">{goal}</p>
      <p className="mt-1 text-sm leading-relaxed text-frontier-300">{pushTheLimit}</p>

      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-frontier-300">
        {tips.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

      <div className="mt-4 rounded-xl border border-frontier-800 bg-frontier-900/40 p-3">
        <div className="text-xs font-semibold uppercase tracking-wide text-frontier-300">
          Personal best
        </div>
        {best ? (
          <p className="mt-1 text-sm text-moss-400">
            🏆 {metricLabel}: <span className="font-bold">{best.value}</span>
            {best.note ? <span className="text-frontier-300"> — {best.note}</span> : null}
          </p>
        ) : (
          <p className="mt-1 text-sm text-frontier-500">No record yet. Push the limit, then log it.</p>
        )}

        <div className="mt-3 flex flex-wrap items-end gap-2">
          <label className="text-xs text-frontier-300">
            <span className="block">{metricLabel}</span>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="mt-1 w-32 rounded-md border border-frontier-700 bg-frontier-950 px-2 py-1 text-sm text-frontier-100 focus:border-ember-500 focus:outline-none"
              placeholder="0"
            />
          </label>
          <label className="flex-1 text-xs text-frontier-300">
            <span className="block">Note (optional)</span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1 w-full rounded-md border border-frontier-700 bg-frontier-950 px-2 py-1 text-sm text-frontier-100 focus:border-ember-500 focus:outline-none"
              placeholder="How you did it"
            />
          </label>
          <button
            onClick={submit}
            disabled={value === ''}
            className="rounded-md bg-ember-500 px-3 py-1.5 text-sm font-semibold text-frontier-950 transition hover:bg-ember-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {best ? 'Update best' : 'Log best'}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-frontier-500">
          Self-reported — the game can’t watch your terminal. First log earns bonus XP.
        </p>
      </div>
    </div>
  );
}
