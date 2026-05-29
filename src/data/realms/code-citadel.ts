import type { Realm } from '../types';

const V = '2026-05-28';

export const codeCitadel: Realm = {
  id: 'code-citadel',
  order: 3,
  name: 'Code Citadel',
  emoji: '🏰',
  tagline: 'Claude with its hands on the keyboard — reading, editing, running, shipping.',
  blurb:
    'The fortress of real software work. Claude Code lives in your terminal, IDE, and the web. It can explore a codebase, make edits, run commands and tests, and keep going — including long, unattended runs that take a task all the way to green.',
  surfaceLabel: 'Claude Code (CLI / IDE / web)',
  difficulty: 2,
  position: { x: 52, y: 70 },
  recommendedLevel: 3,
  prereqRealmId: 'ultraplan',
  missions: [
    {
      id: 'code-what-is',
      realmId: 'code-citadel',
      title: 'Meet the Agent in Your Terminal',
      tier: 'discover',
      what: 'Claude Code is an agentic coding tool that runs where your code lives. It reads files, edits them, runs commands, and iterates on the results.',
      why: 'Unlike chat, it acts on the real project: it can run the tests it wrote and fix what fails, closing the loop without you copy-pasting.',
      when: 'Any real coding task — fixing a bug, adding a feature, understanding an unfamiliar repo, wiring up tooling.',
      how: [
        'Install Claude Code, or open Claude Code on the web at claude.ai/code.',
        'Point it at a repository and ask it to explain how one feature works.',
        'Let it read the files itself — don’t paste code in.',
      ],
      prompt:
        'Explore this repository and explain how a request flows from the entry point to the database. Name the key files and draw the path as a simple list.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'code-tests-loop',
      realmId: 'code-citadel',
      title: 'Close the Loop with Tests',
      tier: 'practice',
      what: 'Claude can write a test, run it, watch it fail, fix the code, and re-run until it passes — the core agentic coding loop.',
      why: 'Tests give the agent an objective signal. With a way to check itself, it self-corrects instead of guessing.',
      when: 'For any change where “did it actually work?” matters — which is nearly always.',
      how: [
        'Describe the desired behavior and ask for a test first.',
        'Have Claude run the test, then implement until it passes.',
        'Ask it to show the final test output as proof.',
      ],
      prompt:
        'Add input validation to the signup function. Write a failing test first, then implement until it passes, and paste the final test run output.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'code-web-parallel',
      realmId: 'code-citadel',
      title: 'Dispatch Work from the Web',
      tier: 'mastery',
      what: 'Claude Code on the web runs tasks in isolated cloud sandboxes, so you can kick off (and parallelize) jobs from a browser or phone.',
      why: 'You’re no longer tied to one terminal. Start a task, walk away, and review the diff/PR when it’s done.',
      when: 'When you want to delegate a self-contained task, run several at once, or work from a device that isn’t your dev machine.',
      how: [
        'Open claude.ai/code and connect a repository.',
        'Describe a self-contained task and start it in a sandbox.',
        'Review the resulting branch/PR; iterate with follow-up instructions.',
      ],
      prompt:
        'In a sandbox, upgrade our linter to the latest major version, fix every new violation, and open a PR with a summary of the changes and anything you couldn’t auto-fix.',
      surface: 'code-web',
      link: 'https://code.claude.com/docs/en/claude-code-on-the-web',
      lastVerified: V,
      xp: 100,
      difficulty: 2,
    },
    {
      id: 'code-longest-run',
      realmId: 'code-citadel',
      title: 'The Longest Unattended Run',
      tier: 'limit',
      what: 'Given a clear goal and a way to verify success (tests, a build, a checklist), Claude Code can work autonomously for a long stretch, fixing its own breakages.',
      why: 'This is the frontier of delegation: hand off a real, multi-step job and get back a finished, verified result.',
      when: 'For well-scoped but lengthy work: a migration, a dependency upgrade, broad refactors — anything with an objective “done”.',
      how: [
        'Write a crisp goal and an unambiguous success check it can run itself.',
        'Give it the tools/permissions to build and test without you in the loop.',
        'Let it run to completion; review the diff and the green checks at the end.',
      ],
      prompt:
        'Goal: migrate this service from the old HTTP client to the new one across the whole codebase. Success = the full test suite passes and the app builds. Work autonomously: make the changes, run the tests, fix anything that breaks, and don’t stop until everything is green. Then summarize what changed.',
      surface: 'claude-code',
      link: 'https://code.claude.com/docs',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Take a real, multi-step coding task all the way to green with no hand-holding.',
        pushTheLimit:
          'Maximize how long Claude works unattended while still landing a correct, verified result. The win condition isn’t raw minutes — it’s “I walked away and came back to passing tests.”',
        metricLabel: 'Minutes unattended to green',
        tips: [
          'A machine-checkable success condition (tests/build) is what lets it run long safely.',
          'Scope tightly: one clear goal beats a vague mega-task that drifts.',
          'Use a sandbox or a branch so a long run can’t hurt anything important.',
          '⚠️ Field note: review the final diff yourself — long autonomy still needs a human sign-off.',
        ],
      },
    },
  ],
};
