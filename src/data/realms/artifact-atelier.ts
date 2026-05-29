import type { Realm } from '../types';

const V = '2026-05-28';

export const artifactAtelier: Realm = {
  id: 'artifact-atelier',
  order: 8,
  name: 'Artifact Atelier',
  emoji: '🎨',
  tagline: 'Describe an app. Use it in the next breath.',
  blurb:
    'A bright studio where words become working software. Artifacts are live documents, tools, and mini-apps Claude builds right in the conversation — and the most advanced ones can call Claude from inside themselves.',
  surfaceLabel: 'Artifacts (claude.ai)',
  difficulty: 2,
  position: { x: 56, y: 18 },
  recommendedLevel: 6,
  prereqRealmId: 'connector-nexus',
  missions: [
    {
      id: 'artifact-what-is',
      realmId: 'artifact-atelier',
      title: 'Words Into Working Apps',
      tier: 'discover',
      what: 'An Artifact is a self-contained piece of content — a document, diagram, or interactive app — that Claude generates in a side panel you can use and iterate on.',
      why: 'You get something usable immediately, and you can refine it conversationally instead of editing code by hand.',
      when: 'When you want a tangible deliverable: a calculator, a landing page, a chart, a small game, a formatted doc.',
      how: [
        'Ask Claude to build a small interactive tool.',
        'Use it live in the Artifact panel.',
        'Refine by describing the change you want; watch it update.',
      ],
      prompt:
        'Build me an interactive tip calculator with a slider for tip percentage and a field to split the bill between people. Make it look clean.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'artifact-iterate',
      realmId: 'artifact-atelier',
      title: 'Iterate by Conversation',
      tier: 'practice',
      what: 'You shape an Artifact through dialogue — add features, change the design, fix bugs — without touching the code yourself.',
      why: 'The feedback loop is seconds long. You explore many versions cheaply until one is right.',
      when: 'Any time the first version is close but not perfect, which is most of the time.',
      how: [
        'Start with a minimal version that works.',
        'Request one focused change at a time and check the result.',
        'Ask for a feature you’re unsure about — it’s cheap to try and revert.',
      ],
      prompt:
        'Take the calculator and add: a dark mode toggle, a currency selector, and a “round up” option. Then make it mobile-friendly.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'artifact-share',
      realmId: 'artifact-atelier',
      title: 'Ship Something Real',
      tier: 'mastery',
      what: 'Build an Artifact substantial enough to actually use or share — a small tool that solves a real problem for you or others.',
      why: 'The leap from “toy” to “tool” is where Artifacts earn their keep. People can use what you made without seeing any code.',
      when: 'When you have a genuine little need and no time to stand up a real project for it.',
      how: [
        'Pick a real, narrow problem with a clear “done”.',
        'Build it, test it with real inputs, and harden the rough edges.',
        'Share it and gather feedback for the next iteration.',
      ],
      prompt:
        'Build a habit tracker I can actually use: add/remove habits, mark them done per day, and show a 7-day streak view. Save state so it persists while I use it.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 100,
      difficulty: 2,
    },
    {
      id: 'artifact-ai-powered-limit',
      realmId: 'artifact-atelier',
      title: 'An App That Thinks',
      tier: 'limit',
      what: 'The most advanced Artifacts call Claude from inside themselves — so the app you built can reason, generate, and respond on its own.',
      why: 'This closes the loop: you use Claude to build software that then uses Claude. A real AI-powered app, made by describing it.',
      when: 'When the tool’s core feature is intelligence — a quizzer, a writing coach, an idea generator, a smart classifier.',
      how: [
        'Design an app whose key feature requires reasoning, not just logic.',
        'Have the Artifact call Claude for that feature.',
        'Test it end to end as a real user would.',
      ],
      prompt:
        'Build a flashcard study app where I paste in any text and the app uses Claude to generate quiz questions from it, checks my typed answers for meaning (not exact match), and gives feedback. Make the AI features work inside the app itself.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Ship the most capable AI-powered Artifact you can — one that calls Claude to do real work for its users.',
        pushTheLimit:
          'Maximize how much of the app’s value comes from in-app intelligence working reliably. The ceiling is a genuinely useful tool a stranger could pick up and benefit from.',
        metricLabel: 'AI-powered features that work',
        tips: [
          'Lean on Claude for the parts that need judgment; use plain code for the deterministic parts.',
          'Handle empty/weird inputs gracefully — real users will break it.',
          'Test the whole flow as a first-time user before declaring victory.',
        ],
      },
    },
  ],
};
