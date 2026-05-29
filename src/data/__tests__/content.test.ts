import { describe, expect, it } from 'vitest';
import { ALL_MISSIONS, LIMIT_MISSIONS, REALMS, assertContentIntegrity } from '../index';
import { LEVELS, levelForXp, levelProgress, nextLevel } from '../levels';
import { TIER_META } from '../types';

const STALE_DAYS = 90;

describe('content integrity', () => {
  it('passes the structural integrity assertion', () => {
    expect(() => assertContentIntegrity()).not.toThrow();
  });

  it('has all 10 realms in contiguous order with recommended levels', () => {
    expect(REALMS).toHaveLength(10);
    REALMS.forEach((r, i) => {
      expect(r.order).toBe(i + 1);
      expect(r.recommendedLevel).toBeGreaterThanOrEqual(1);
    });
    expect(REALMS[0].id).toBe('chat-village');
  });

  it('has unique mission ids', () => {
    const ids = ALL_MISSIONS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every mission has the required teaching fields', () => {
    for (const m of ALL_MISSIONS) {
      expect(m.what.trim(), `${m.id}.what`).toBeTruthy();
      expect(m.why.trim(), `${m.id}.why`).toBeTruthy();
      expect(m.when.trim(), `${m.id}.when`).toBeTruthy();
      expect(m.how.length, `${m.id}.how`).toBeGreaterThan(0);
      expect(m.prompt.trim(), `${m.id}.prompt`).toBeTruthy();
      expect(m.link.startsWith('http'), `${m.id}.link`).toBe(true);
    }
  });

  it('has a challenge iff the tier is limit', () => {
    for (const m of ALL_MISSIONS) {
      expect(Boolean(m.challenge), `${m.id}`).toBe(m.tier === 'limit');
    }
  });

  it('gives every realm a Discover and a Limit-Push mission', () => {
    for (const r of REALMS) {
      const tiers = new Set(r.missions.map((m) => m.tier));
      expect(tiers.has('discover'), `${r.id} discover`).toBe(true);
      expect(tiers.has('limit'), `${r.id} limit`).toBe(true);
    }
  });

  it('every limit challenge defines a metric label and tips', () => {
    for (const m of LIMIT_MISSIONS) {
      expect(m.challenge?.metricLabel.trim()).toBeTruthy();
      expect(m.challenge?.tips.length).toBeGreaterThan(0);
    }
  });
});

describe('lastVerified freshness', () => {
  it('every mission has a parseable lastVerified date', () => {
    for (const m of ALL_MISSIONS) {
      expect(/^\d{4}-\d{2}-\d{2}$/.test(m.lastVerified), `${m.id}`).toBe(true);
      expect(Number.isNaN(Date.parse(m.lastVerified)), `${m.id}`).toBe(false);
    }
  });

  // Soft warning: flags stale preview-feature content for re-checking. Does not fail the suite.
  it('warns (does not fail) on missions older than ~90 days', () => {
    const cutoff = Date.now() - STALE_DAYS * 24 * 60 * 60 * 1000;
    const stale = ALL_MISSIONS.filter((m) => Date.parse(m.lastVerified) < cutoff);
    if (stale.length) {
      console.warn(
        `[stale content] ${stale.length} mission(s) not verified in ${STALE_DAYS}+ days: ${stale
          .map((m) => m.id)
          .join(', ')}`,
      );
    }
    expect(true).toBe(true);
  });
});

describe('leveling', () => {
  it('thresholds are strictly increasing', () => {
    for (let i = 1; i < LEVELS.length; i++) {
      expect(LEVELS[i].minXp).toBeGreaterThan(LEVELS[i - 1].minXp);
    }
  });

  it('levelForXp is monotonic across the XP range', () => {
    let last = 0;
    for (let xp = 0; xp <= 6000; xp += 50) {
      const lvl = levelForXp(xp).level;
      expect(lvl).toBeGreaterThanOrEqual(last);
      last = lvl;
    }
  });

  it('maps boundaries correctly and tops out', () => {
    expect(levelForXp(0).level).toBe(1);
    expect(levelForXp(250).title).toBe('Trailhead Scout');
    expect(levelForXp(999999).title).toBe('Frontier Cartographer');
    expect(nextLevel(999999)).toBeNull();
    expect(levelProgress(999999)).toBe(1);
  });

  it('level progress stays within 0..1', () => {
    for (let xp = 0; xp <= 6000; xp += 25) {
      const p = levelProgress(xp);
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(1);
    }
  });
});

describe('tier metadata', () => {
  it('covers every tier used by missions', () => {
    for (const m of ALL_MISSIONS) {
      expect(TIER_META[m.tier]).toBeDefined();
    }
  });
});
