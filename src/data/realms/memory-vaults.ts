import type { Realm } from '../types';

const V = '2026-05-28';

export const memoryVaults: Realm = {
  id: 'memory-vaults',
  order: 9,
  name: 'Memory Vaults',
  emoji: '🗄️',
  tagline: 'Stop reintroducing yourself. Claude can remember.',
  blurb:
    'Deep stone vaults that hold what should persist: your preferences, ongoing projects, and hard-won context. Memory and project knowledge let Claude carry the right facts forward — and let you control exactly what it keeps.',
  surfaceLabel: 'Memory · Project knowledge',
  difficulty: 2,
  position: { x: 32, y: 14 },
  recommendedLevel: 6,
  prereqRealmId: 'artifact-atelier',
  missions: [
    {
      id: 'memory-what-is',
      realmId: 'memory-vaults',
      title: 'What Claude Keeps',
      tier: 'discover',
      what: 'Memory lets Claude retain useful facts about you and your work across conversations, so you don’t restate them every time. You can see and edit what it holds.',
      why: 'Context that persists makes every future chat sharper and shorter — Claude already knows the setup.',
      when: 'For preferences and stable facts you’d otherwise repeat: your role, tools, audience, recurring goals.',
      how: [
        'Tell Claude something durable about how you work and ask it to remember.',
        'Open the memory controls to see what’s stored.',
        'Edit or remove anything that’s wrong or stale.',
      ],
      prompt:
        'Remember that I prefer concise answers, work mostly in TypeScript, and write for a non-technical audience. From now on, default to that unless I say otherwise.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'memory-curate',
      realmId: 'memory-vaults',
      title: 'Curate the Vault',
      tier: 'practice',
      what: 'Good memory is curated, not hoarded. You decide what’s worth keeping and prune the rest so the signal stays high.',
      why: 'Stale or wrong memories quietly degrade answers. A tidy vault is more valuable than a full one.',
      when: 'Periodically, and whenever your situation changes — new project, new role, new preferences.',
      how: [
        'Review stored memories and delete anything outdated.',
        'Add the few facts that would most improve future answers.',
        'Keep memories specific and true rather than broad and vague.',
      ],
      prompt:
        'Show me what you currently remember about me. Suggest which entries to keep, update, or delete, and propose 3 new memories that would most improve your help.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'memory-projects',
      realmId: 'memory-vaults',
      title: 'Project Knowledge vs. Memory',
      tier: 'mastery',
      what: 'Project knowledge scopes context to one workspace; memory follows you everywhere. Using each for the right thing keeps both clean.',
      why: 'Mixing them up leaks one project’s details into unrelated chats. Scoping context correctly is a real skill.',
      when: 'When you juggle multiple projects and want each to have its own background without polluting the others.',
      how: [
        'Put project-specific facts in that Project’s knowledge.',
        'Reserve global memory for cross-cutting preferences only.',
        'Audit occasionally to make sure nothing crossed over.',
      ],
      prompt:
        'Help me decide what belongs in global memory versus this Project’s knowledge for my side business. Give me two lists and explain the rule you used to split them.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 100,
      difficulty: 2,
    },
    {
      id: 'memory-continuity-limit',
      realmId: 'memory-vaults',
      title: 'The Long Continuity',
      tier: 'limit',
      what: 'Run a real project across many sessions where memory and project knowledge do the heavy lifting — picking up exactly where you left off, every time.',
      why: 'This is the dream of an assistant with continuity: no re-briefing, no lost thread, just steady progress over weeks.',
      when: 'For a long-running effort — writing a book, building a product, studying a subject — that spans many sittings.',
      how: [
        'Set up the project with crisp knowledge and the right global memories.',
        'Work across multiple sessions, each time relying on what’s remembered.',
        'Tune what’s stored whenever a session needed context you had to re-explain.',
      ],
      prompt:
        'We’re starting a long project together. First, set up what you should remember globally and what belongs in this project. Then, at the end of each session, propose updates to that memory so the next session needs zero re-briefing.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Carry a single project across the most sessions you can with zero re-briefing each time.',
        pushTheLimit:
          'Maximize consecutive sessions where you start cold and Claude already has everything it needs. The measure is continuity, not any one answer.',
        metricLabel: 'Sessions with zero re-briefing',
        tips: [
          'End each session by updating memory with what changed — that’s what makes the next one seamless.',
          'Keep memories specific; vague memories don’t reliably resurface.',
          'If a session needed re-explaining, that gap is exactly what to store next.',
        ],
      },
    },
  ],
};
