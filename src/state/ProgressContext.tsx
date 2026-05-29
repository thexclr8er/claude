import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { ALL_MISSIONS, LIMIT_MISSIONS, REALMS, getMission } from '../data';
import {
  BADGES,
  PERSONAL_BEST_BONUS_XP,
  levelForXp,
  type Badge,
  type Level,
} from '../data/levels';

const STORAGE_KEY = 'lcow:v1';

export interface ChallengeBest {
  value: number;
  note?: string;
  /** ISO timestamp of when it was logged/updated. */
  at: string;
}

interface PersistedState {
  completedMissionIds: string[];
  challengeBests: Record<string, ChallengeBest>;
}

interface State {
  completedMissionIds: Set<string>;
  challengeBests: Record<string, ChallengeBest>;
}

type Action =
  | { type: 'complete'; missionId: string }
  | { type: 'uncomplete'; missionId: string }
  | { type: 'logBest'; missionId: string; value: number; note?: string }
  | { type: 'reset' };

function load(): State {
  if (typeof localStorage === 'undefined') {
    return { completedMissionIds: new Set(), challengeBests: {} };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedMissionIds: new Set(), challengeBests: {} };
    const parsed = JSON.parse(raw) as PersistedState;
    return {
      completedMissionIds: new Set(parsed.completedMissionIds ?? []),
      challengeBests: parsed.challengeBests ?? {},
    };
  } catch {
    return { completedMissionIds: new Set(), challengeBests: {} };
  }
}

function persist(state: State): void {
  if (typeof localStorage === 'undefined') return;
  const data: PersistedState = {
    completedMissionIds: [...state.completedMissionIds],
    challengeBests: state.challengeBests,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage may be full or blocked; progress simply won't persist this session.
  }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'complete': {
      if (state.completedMissionIds.has(action.missionId)) return state;
      const next = new Set(state.completedMissionIds);
      next.add(action.missionId);
      return { ...state, completedMissionIds: next };
    }
    case 'uncomplete': {
      if (!state.completedMissionIds.has(action.missionId)) return state;
      const next = new Set(state.completedMissionIds);
      next.delete(action.missionId);
      return { ...state, completedMissionIds: next };
    }
    case 'logBest': {
      return {
        ...state,
        challengeBests: {
          ...state.challengeBests,
          [action.missionId]: {
            value: action.value,
            note: action.note,
            at: new Date().toISOString(),
          },
        },
      };
    }
    case 'reset':
      return { completedMissionIds: new Set(), challengeBests: {} };
    default:
      return state;
  }
}

export interface RealmProgress {
  completed: number;
  total: number;
  /** 0–1 fraction complete. */
  ratio: number;
}

interface ProgressContextValue {
  isComplete: (missionId: string) => boolean;
  completeMission: (missionId: string) => void;
  uncompleteMission: (missionId: string) => void;
  logBest: (missionId: string, value: number, note?: string) => void;
  getBest: (missionId: string) => ChallengeBest | undefined;
  resetProgress: () => void;
  totalXp: number;
  level: Level;
  completedCount: number;
  totalMissions: number;
  realmProgress: (realmId: string) => RealmProgress;
  earnedBadges: Badge[];
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    persist(state);
  }, [state]);

  const value = useMemo<ProgressContextValue>(() => {
    const completed = state.completedMissionIds;

    // XP from completed missions + first-time personal-best bonuses.
    let totalXp = 0;
    for (const m of ALL_MISSIONS) {
      if (completed.has(m.id)) totalXp += m.xp;
    }
    totalXp += Object.keys(state.challengeBests).length * PERSONAL_BEST_BONUS_XP;

    const realmProgress = (realmId: string): RealmProgress => {
      const realm = REALMS.find((r) => r.id === realmId);
      if (!realm) return { completed: 0, total: 0, ratio: 0 };
      const total = realm.missions.length;
      const done = realm.missions.filter((m) => completed.has(m.id)).length;
      return { completed: done, total, ratio: total ? done / total : 0 };
    };

    // Badges (score only — never gate anything).
    const earnedBadges: Badge[] = [];
    const byId = (id: string) => BADGES.find((b) => b.id === id)!;
    if (completed.size >= 1) earnedBadges.push(byId('first-steps'));
    if (REALMS.some((r) => r.missions.length > 0 && r.missions.every((m) => completed.has(m.id)))) {
      earnedBadges.push(byId('realm-cleared'));
    }
    if (LIMIT_MISSIONS.length > 0 && LIMIT_MISSIONS.every((m) => state.challengeBests[m.id])) {
      earnedBadges.push(byId('limit-breaker'));
    }
    if (ALL_MISSIONS.length > 0 && ALL_MISSIONS.every((m) => completed.has(m.id))) {
      earnedBadges.push(byId('cartographer'));
    }

    return {
      isComplete: (id) => completed.has(id),
      completeMission: (id) => {
        if (getMission(id)) dispatch({ type: 'complete', missionId: id });
      },
      uncompleteMission: (id) => dispatch({ type: 'uncomplete', missionId: id }),
      logBest: (id, value, note) => dispatch({ type: 'logBest', missionId: id, value, note }),
      getBest: (id) => state.challengeBests[id],
      resetProgress: () => dispatch({ type: 'reset' }),
      totalXp,
      level: levelForXp(totalXp),
      completedCount: completed.size,
      totalMissions: ALL_MISSIONS.length,
      realmProgress,
      earnedBadges,
    };
  }, [state]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook colocated with its provider
export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
