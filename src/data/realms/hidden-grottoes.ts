import type { Realm } from '../types';

const V = '2026-05-28';

export const hiddenGrottoes: Realm = {
  id: 'hidden-grottoes',
  order: 10,
  name: 'Hidden Grottoes',
  emoji: '💎',
  tagline: 'The power-user caves most travelers walk right past.',
  blurb:
    'Tucked-away caverns full of small switches with big effects: the reasoning-effort dial, Fast mode, slash commands, hooks, and the keyboard shortcuts that make Claude feel like an instrument you play rather than a box you type into.',
  surfaceLabel: 'Settings · Claude Code power tools',
  difficulty: 1,
  position: { x: 30, y: 88 },
  recommendedLevel: 7,
  prereqRealmId: 'memory-vaults',
  missions: [
    {
      id: 'grotto-effort-fast',
      realmId: 'hidden-grottoes',
      title: 'The Effort Dial & Fast Mode',
      tier: 'discover',
      what: 'Reasoning effort trades speed for depth; Fast mode (on Opus 4.6/4.7/4.8) keeps the top model but streams output faster. You choose the tradeoff per task.',
      why: 'Most people leave these at default and either wait too long for trivial asks or rush hard problems. Matching the dial to the task is free speed and free quality.',
      when: 'Crank effort up for hard reasoning; turn Fast mode on for quick, low-stakes back-and-forth where latency matters most.',
      how: [
        'Find the effort/Fast controls in your settings or `/fast` in Claude Code.',
        'Run the same easy prompt with Fast on, then a hard prompt at high effort.',
        'Notice how the right setting changes the feel of each.',
      ],
      prompt:
        'Explain when I should raise reasoning effort versus turn on Fast mode, and give me 3 concrete example tasks for each so I build the right instinct.',
      surface: 'everywhere',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'grotto-slash-commands',
      realmId: 'hidden-grottoes',
      title: 'Slash Commands & Shortcuts',
      tier: 'practice',
      what: 'Slash commands trigger packaged actions, and keyboard shortcuts move you through Claude Code without reaching for the mouse.',
      why: 'They collapse multi-step rituals into one keystroke. Fluency here is the difference between poking and playing.',
      when: 'Constantly — the moment you notice yourself repeating the same setup by hand.',
      how: [
        'List the available slash commands and try a few.',
        'Learn the handful of keyboard shortcuts you’d use most.',
        'Replace one repeated manual sequence with a command.',
      ],
      prompt:
        'Show me the most useful slash commands and keyboard shortcuts in Claude Code for someone who lives in the terminal, and tell me which 5 to memorize first and why.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 75,
      difficulty: 1,
    },
    {
      id: 'grotto-hooks',
      realmId: 'hidden-grottoes',
      title: 'Automate with Hooks',
      tier: 'mastery',
      what: 'Hooks run your own commands automatically at defined moments — before a tool runs, after a change, when a session starts — so policies and checks happen without you asking.',
      why: 'Hooks turn “remember to do X every time” into “X just happens.” They’re how you bake your standards into the workflow itself.',
      when: 'When you want a guaranteed behavior — run the linter after every edit, block a risky command, log every action.',
      how: [
        'Read the hooks docs and pick one trigger point.',
        'Configure a hook that runs a check or formatter automatically.',
        'Trigger it and confirm it fired without prompting.',
      ],
      prompt:
        'Help me set up a Claude Code hook that automatically runs my formatter and tests after any file edit, and explain how to make it block the change if tests fail.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 100,
      difficulty: 3,
    },
    {
      id: 'grotto-custom-rig-limit',
      realmId: 'hidden-grottoes',
      title: 'Build Your Custom Rig',
      tier: 'limit',
      what: 'Combine every hidden lever — effort defaults, custom slash commands, hooks, output styles, shortcuts — into one tuned setup that fits exactly how you work.',
      why: 'A fully personalized rig is where casual users become power users: Claude bends to your workflow instead of the other way around.',
      when: 'Once you know your patterns well enough to encode them — and want every session to start already optimized.',
      how: [
        'Inventory your repeated frictions and the levers that remove each.',
        'Author custom slash commands and hooks for your top workflows.',
        'Set sensible effort/Fast defaults and a house output style; then live in it.',
      ],
      prompt:
        'Audit how I use Claude Code from this session and design my ideal personalized setup: custom slash commands, hooks, default effort/Fast settings, and an output style. Give me the configuration and explain what each piece optimizes.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 150,
      difficulty: 2,
      challenge: {
        goal: 'Assemble the most complete, genuinely-used personal power setup you can.',
        pushTheLimit:
          'Maximize the number of distinct power features you’ve configured and actually rely on daily — commands, hooks, styles, defaults, shortcuts. The flex is a rig you’d miss if it vanished.',
        metricLabel: 'Power features configured & used',
        tips: [
          'Only count what you actually use — an unused hook is decoration, not power.',
          'Encode your standards as hooks so they’re automatic, not remembered.',
          'Revisit the rig monthly; your workflow drifts and the setup should follow.',
        ],
      },
    },
  ],
};
