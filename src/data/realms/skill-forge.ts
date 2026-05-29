import type { Realm } from '../types';

const V = '2026-05-28';

export const skillForge: Realm = {
  id: 'skill-forge',
  order: 6,
  name: 'Skill Forge',
  emoji: '🛠️',
  tagline: 'Teach Claude a trick once. It remembers it forever.',
  blurb:
    'The forge where you craft Skills — reusable folders of instructions (and optional scripts) that teach Claude a specialized procedure. Claude loads the right Skill automatically when a task calls for it.',
  surfaceLabel: 'Agent Skills · github.com/anthropics/skills',
  difficulty: 3,
  position: { x: 78, y: 62 },
  recommendedLevel: 5,
  prereqRealmId: 'cowork-guild',
  missions: [
    {
      id: 'skill-what-is',
      realmId: 'skill-forge',
      title: 'What a Skill Really Is',
      tier: 'discover',
      what: 'A Skill is a named folder with a SKILL.md describing when and how to do something — plus any helper files or scripts. Claude pulls it in only when relevant.',
      why: 'It packages expertise. Instead of re-explaining your process each time, you hand Claude a reusable “how we do X here.”',
      when: 'For any repeatable, opinionated procedure: your report format, a deploy checklist, a house style for diagrams.',
      how: [
        'Browse the open Skills repo to see real examples of structure.',
        'Read a SKILL.md and notice the “when to use this” description at the top.',
        'Identify one task you explain to Claude repeatedly — that’s a Skill candidate.',
      ],
      prompt:
        'Explain how an Agent Skill is structured and how Claude decides when to use one. Then suggest 3 Skills I should create based on tasks I repeat often.',
      surface: 'everywhere',
      link: 'https://github.com/anthropics/skills',
      lastVerified: V,
      xp: 50,
      difficulty: 2,
    },
    {
      id: 'skill-author',
      realmId: 'skill-forge',
      title: 'Forge Your First Skill',
      tier: 'practice',
      what: 'Write a SKILL.md with a crisp trigger description and clear, ordered instructions for one procedure.',
      why: 'A good trigger line is what makes Claude reach for the Skill at the right moment; clear steps make it reliable.',
      when: 'As soon as you catch yourself pasting the same instructions twice.',
      how: [
        'Create a folder with a SKILL.md.',
        'Write a one-line “use this when…” trigger, then numbered steps.',
        'Test it on a real task and tighten any step that Claude misreads.',
      ],
      prompt:
        'Help me write a SKILL.md for turning meeting notes into action items. Draft the trigger description and the step-by-step instructions, then show me how it’d behave on a sample note.',
      surface: 'everywhere',
      link: 'https://github.com/anthropics/skills',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'skill-scripts',
      realmId: 'skill-forge',
      title: 'Add Tools & Scripts',
      tier: 'mastery',
      what: 'Skills can bundle scripts and resources Claude runs as part of the procedure — turning instructions into reliable, repeatable automation.',
      why: 'Some steps shouldn’t be improvised. A bundled script does the deterministic part exactly the same way every time.',
      when: 'When a procedure has a step that must be exact: data formatting, validation, a fixed transformation.',
      how: [
        'Add a script to the Skill folder and reference it from SKILL.md.',
        'Tell Claude when to run the script versus reason on its own.',
        'Verify the script runs and the Skill calls it at the right step.',
      ],
      prompt:
        'Extend my Skill so that one step runs a small script to validate the output format before finishing. Show the updated SKILL.md and the script, and explain when Claude should call it.',
      surface: 'everywhere',
      link: 'https://github.com/anthropics/skills',
      lastVerified: V,
      xp: 100,
      difficulty: 3,
    },
    {
      id: 'skill-library-limit',
      realmId: 'skill-forge',
      title: 'Build a Skill Library',
      tier: 'limit',
      what: 'A coherent set of Skills that compose — each one focused, well-triggered, and reliable enough that Claude reaches for the right one unprompted.',
      why: 'A real library encodes how you (or your team) work. It compounds: every Skill you add makes Claude more capable on your turf.',
      when: 'When you’re ready to turn personal tricks into shared, durable capability — for yourself or a whole team.',
      how: [
        'Inventory your repeated procedures and turn each into a focused Skill.',
        'Write triggers carefully so they don’t overlap or misfire.',
        'Stress-test: throw varied tasks at Claude and confirm it picks the right Skill every time.',
      ],
      prompt:
        'I’ll describe 5 procedures my team repeats. Help me author a coherent library of Skills for them, with non-overlapping trigger descriptions, and then design a test set of prompts that proves Claude selects the correct Skill each time.',
      surface: 'everywhere',
      link: 'https://github.com/anthropics/skills',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Build the largest reliable Skill library you can, where Claude always reaches for the right one.',
        pushTheLimit:
          'Maximize the number of distinct Skills that all trigger correctly without collisions. The hard part isn’t writing them — it’s keeping triggers crisp enough that the right one fires.',
        metricLabel: 'Skills that trigger correctly',
        tips: [
          'Keep each Skill narrow; broad Skills steal each other’s triggers.',
          'Write a test prompt per Skill and re-run the whole set after each addition.',
          'Version your library so you can roll back a Skill that starts misfiring.',
        ],
      },
    },
  ],
};
