import type { Realm } from '../types';

const V = '2026-05-28';

export const ultraplan: Realm = {
  id: 'ultraplan',
  order: 2,
  name: 'Ultraplan Heights',
  emoji: '🧭',
  tagline: 'Think before you build. Survey the whole valley from above.',
  blurb:
    'A high plateau where you plan before you act. Claude can hold enormous context (up to a million tokens), so it can read a whole codebase or document set and produce a reviewable plan you approve before a single change is made.',
  surfaceLabel: 'claude.ai/code · plan mode',
  difficulty: 2,
  position: { x: 38, y: 52 },
  recommendedLevel: 2,
  prereqRealmId: 'chat-village',
  missions: [
    {
      id: 'ultraplan-why-plan',
      realmId: 'ultraplan',
      title: 'Plan Before You Act',
      tier: 'discover',
      what: 'Planning mode has Claude research and write a step-by-step plan first, then wait for your approval before doing the work.',
      why: 'A plan is cheap to change; finished work is not. Reviewing the approach first catches wrong turns before they cost you.',
      when: 'Before any task with more than a couple of steps, ambiguity, or blast radius — refactors, migrations, multi-file features.',
      how: [
        'Describe the outcome you want and ask Claude to plan rather than act.',
        'Read the plan as if reviewing a teammate’s proposal; push on risky steps.',
        'Approve only when the plan is right — then let it execute.',
      ],
      prompt:
        'Before doing anything, write a plan to add dark-mode support to a small web app: the files you’d touch, the order, and the risks. Wait for my approval before making changes.',
      surface: 'code-web',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'ultraplan-review-like-pr',
      realmId: 'ultraplan',
      title: 'Review a Plan Like a Pull Request',
      tier: 'practice',
      what: 'Treat the generated plan as a document you critique line by line — question assumptions, reorder steps, cut scope.',
      why: 'The plan is where you inject judgment cheaply. Tightening it here is worth ten fixes later.',
      when: 'Whenever the first plan is “mostly right” — which is most of the time. Refine, don’t restart.',
      how: [
        'Ask for assumptions and alternatives to be made explicit.',
        'Comment on specific steps: “merge 2 and 3”, “this is risky, add a test first”.',
        'Have Claude revise the plan and show a diff of what changed.',
      ],
      prompt:
        'Here’s your plan. Make every assumption explicit, propose one cheaper alternative for the riskiest step, and re-issue the plan with a short changelog of what you adjusted.',
      surface: 'code-web',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'ultraplan-effort-thinking',
      realmId: 'ultraplan',
      title: 'Dial Up the Thinking',
      tier: 'mastery',
      what: 'Extended thinking and higher reasoning effort give Claude more room to reason before answering — more careful plans, deeper analysis.',
      why: 'Hard planning problems reward more deliberation. Spending “thinking budget” up front yields plans that hold up.',
      when: 'For genuinely hard or high-stakes planning: architecture, tricky tradeoffs, anything where a shallow answer is dangerous.',
      how: [
        'Enable extended thinking / raise the effort setting for the task.',
        'Pose a problem with real tradeoffs and ask for the reasoning, not just the conclusion.',
        'Compare a low-effort vs high-effort answer to feel the difference.',
      ],
      prompt:
        'With maximum reasoning effort, design the data model for a multi-tenant scheduling app. Show the tradeoffs you weighed and why you rejected two alternatives.',
      surface: 'code-web',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 100,
      difficulty: 2,
    },
    {
      id: 'ultraplan-million-context',
      realmId: 'ultraplan',
      title: 'Fill the Million-Token Map',
      tier: 'limit',
      what: 'The large context window lets Claude hold a whole repository or a stack of long documents at once and reason across all of it.',
      why: 'When the model can see everything, its plan accounts for everything — no blind spots from chunking or forgetting.',
      when: 'For repo-wide or corpus-wide work: sweeping refactors, cross-document audits, “find every place that…”.',
      how: [
        'Point Claude at a large codebase or a big set of documents.',
        'Ask a question that genuinely requires seeing all of it at once.',
        'Have it produce a plan that references specific files/sections across the whole context.',
      ],
      prompt:
        'Load this entire repository. Plan a migration that renames our config secrets everywhere and updates every reference, test, and doc. List every file you’d change and the order, and call out anything that can’t be safely automated.',
      surface: 'code-web',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Give Claude the largest body of material you can and get a plan that accounts for all of it.',
        pushTheLimit:
          'Approach the context ceiling (up to ~1M tokens on supported models): a big repo or a tall stack of docs. Verify the plan cites things from the far ends, not just the start.',
        metricLabel: 'Approx. tokens of context loaded',
        tips: [
          'Bigger isn’t automatically better — relevance still matters; remove noise.',
          'Ask it to quote a detail from late in the context to prove it read the whole thing.',
          'Note: research-preview planning features change often — re-check capabilities before relying on them.',
        ],
      },
    },
  ],
};
