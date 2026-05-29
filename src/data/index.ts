import type { Mission, Realm } from './types';
import { chatVillage } from './realms/chat-village';
import { ultraplan } from './realms/ultraplan';
import { codeCitadel } from './realms/code-citadel';
import { agentFoundry } from './realms/agent-foundry';
import { coworkGuild } from './realms/cowork-guild';
import { skillForge } from './realms/skill-forge';
import { connectorNexus } from './realms/connector-nexus';
import { artifactAtelier } from './realms/artifact-atelier';
import { memoryVaults } from './realms/memory-vaults';
import { hiddenGrottoes } from './realms/hidden-grottoes';

// Suggested-route order. The map line follows prereqRealmId; this is the canonical sequence.
export const REALMS: Realm[] = [
  chatVillage,
  ultraplan,
  codeCitadel,
  agentFoundry,
  coworkGuild,
  skillForge,
  connectorNexus,
  artifactAtelier,
  memoryVaults,
  hiddenGrottoes,
].sort((a, b) => a.order - b.order);

export const ALL_MISSIONS: Mission[] = REALMS.flatMap((r) => r.missions);

export function getRealm(id: string): Realm | undefined {
  return REALMS.find((r) => r.id === id);
}

export function getMission(id: string): Mission | undefined {
  return ALL_MISSIONS.find((m) => m.id === id);
}

/** Limit-Push missions across the whole world (used for the Limit Breaker badge). */
export const LIMIT_MISSIONS: Mission[] = ALL_MISSIONS.filter((m) => m.tier === 'limit');

/**
 * Throws on any structural problem in the content. Run in dev (and by tests) so authoring
 * mistakes surface immediately rather than as confusing UI bugs.
 */
export function assertContentIntegrity(realms: Realm[] = REALMS): void {
  const ids = new Set<string>();
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;

  for (const realm of realms) {
    if (!realm.recommendedLevel || realm.recommendedLevel < 1) {
      throw new Error(`Realm "${realm.id}" is missing a valid recommendedLevel`);
    }
    if (realm.prereqRealmId && !realms.some((r) => r.id === realm.prereqRealmId)) {
      throw new Error(`Realm "${realm.id}" references unknown prereq "${realm.prereqRealmId}"`);
    }
    for (const m of realm.missions) {
      if (ids.has(m.id)) throw new Error(`Duplicate mission id: ${m.id}`);
      ids.add(m.id);

      if (m.realmId !== realm.id) {
        throw new Error(`Mission "${m.id}" has realmId "${m.realmId}" but lives in "${realm.id}"`);
      }
      for (const field of ['what', 'why', 'when', 'prompt', 'link'] as const) {
        if (!m[field] || !String(m[field]).trim()) {
          throw new Error(`Mission "${m.id}" is missing required field "${field}"`);
        }
      }
      if (!m.how.length) throw new Error(`Mission "${m.id}" has no "how" steps`);
      if (!isoDate.test(m.lastVerified)) {
        throw new Error(`Mission "${m.id}" has invalid lastVerified "${m.lastVerified}" (want YYYY-MM-DD)`);
      }
      const isLimit = m.tier === 'limit';
      if (isLimit !== Boolean(m.challenge)) {
        throw new Error(`Mission "${m.id}": challenge must be present iff tier === 'limit'`);
      }
    }
  }
}

if (import.meta.env?.DEV) {
  assertContentIntegrity();
}
