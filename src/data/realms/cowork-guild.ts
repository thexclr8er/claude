import type { Realm } from '../types';

const V = '2026-05-28';

export const coworkGuild: Realm = {
  id: 'cowork-guild',
  order: 5,
  name: 'Cowork Guild',
  emoji: '🤝',
  tagline: 'Claude works alongside you, on your screen, in your apps.',
  blurb:
    'The guild hall where Claude stops being a chat window and becomes a desk partner — clicking, typing, and navigating real applications to carry out multi-step tasks on your behalf while you watch.',
  surfaceLabel: 'Claude desktop app',
  difficulty: 2,
  position: { x: 24, y: 32 },
  recommendedLevel: 4,
  prereqRealmId: 'agent-foundry',
  missions: [
    {
      id: 'cowork-what-is',
      realmId: 'cowork-guild',
      title: 'A Partner at the Desk',
      tier: 'discover',
      what: 'Cowork lets Claude operate apps and the browser directly — moving the cursor, clicking, typing, and reading the screen to complete tasks.',
      why: 'Some work has no API. Cowork bridges that gap by using software the way a person does, so Claude can act anywhere you can.',
      when: 'For multi-step chores across apps that lack automation: filling forms, reorganizing files, pulling data out of a UI.',
      how: [
        'Open the Claude desktop app and start a Cowork session.',
        'Give it a small, observable task and watch each step.',
        'Stay nearby so you can pause or correct it.',
      ],
      prompt:
        'Walk through, step by step, how you would rename and sort the files in a folder by project. Narrate each action before you take it so I can follow along.',
      surface: 'desktop',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'cowork-handoff',
      realmId: 'cowork-guild',
      title: 'Hand Off a Multi-App Chore',
      tier: 'practice',
      what: 'Give Cowork a task that spans more than one app and let it move between them to finish the job.',
      why: 'Real workflows rarely live in one window. The value shows up when Claude carries context from app A into app B.',
      when: 'For repetitive cross-app sequences: copy data from a sheet into a form, gather info from a page into a doc.',
      how: [
        'Describe the end state clearly, including where the result should land.',
        'Let Cowork move between the apps; confirm checkpoints as it goes.',
        'Review the final result before treating it as done.',
      ],
      prompt:
        'Take the list of names in this spreadsheet and, one by one, draft a short personalized thank-you note for each in my email drafts. Show me the first draft before doing the rest.',
      surface: 'desktop',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'cowork-supervise',
      realmId: 'cowork-guild',
      title: 'Supervise Like a Pro',
      tier: 'mastery',
      what: 'Set guardrails: clear stopping points, things never to touch, and checkpoints where Claude pauses for your okay.',
      why: 'Acting on your real screen is powerful and risky. Good supervision keeps the power and removes the footguns.',
      when: 'Any time Cowork touches anything that matters — accounts, money, irreversible actions, shared files.',
      how: [
        'State explicit no-go zones and a hard stop condition up front.',
        'Ask it to checkpoint before anything irreversible.',
        'Keep the session in view; don’t walk away from an active Cowork run.',
      ],
      prompt:
        'Organize my downloads folder into subfolders by type. Rules: never delete anything, never touch files modified today, and pause to show me your plan before moving a single file.',
      surface: 'desktop',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 100,
      difficulty: 2,
    },
    {
      id: 'cowork-marathon',
      realmId: 'cowork-guild',
      title: 'The Cross-App Marathon',
      tier: 'limit',
      what: 'A long, supervised Cowork session that completes a genuinely multi-stage workflow across several applications end to end.',
      why: 'It’s the fullest expression of “Claude as coworker” — a whole chore handed off and carried through many steps.',
      when: 'For that recurring, tedious, multi-app process you keep putting off — done in one sitting with you supervising.',
      how: [
        'Map the full workflow into ordered, checkable stages.',
        'Run it with checkpoints between stages and keep the desktop awake.',
        'Verify each stage’s output before letting it move on.',
      ],
      prompt:
        'Here is a 6-step weekly process I do by hand across my browser, a spreadsheet, and email. I’ll describe each step. Carry it out end to end, pausing at each step’s end to show me the result before continuing.',
      surface: 'desktop',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Complete the most steps you can in one supervised Cowork session across multiple apps.',
        pushTheLimit:
          'Chain as many real workflow stages as you can without an error forcing a restart. Coverage with correctness beats raw length.',
        metricLabel: 'Stages completed in one session',
        tips: [
          'Break the workflow into checkpointed stages so a slip doesn’t sink the whole run.',
          '⚠️ Field note: Cowork only runs while your desktop is awake and the session is active — don’t let the machine sleep.',
          'Keep credentials and irreversible actions behind explicit confirmations.',
        ],
      },
    },
  ],
};
