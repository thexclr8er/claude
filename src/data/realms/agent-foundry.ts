import type { Realm } from '../types';

const V = '2026-05-28';

export const agentFoundry: Realm = {
  id: 'agent-foundry',
  order: 4,
  name: 'Agent Foundry',
  emoji: '⚙️',
  tagline: 'Stop doing the work yourself. Forge agents that do it for you.',
  blurb:
    'The workshop where one Claude becomes many. Spawn specialized subagents, run them in parallel, give them tools, and orchestrate them into workflows. The Agent SDK lets you build the same kind of agents that power Claude Code.',
  surfaceLabel: 'Agent SDK · Claude Code subagents',
  difficulty: 3,
  position: { x: 64, y: 46 },
  recommendedLevel: 4,
  prereqRealmId: 'code-citadel',
  missions: [
    {
      id: 'agent-what-is',
      realmId: 'agent-foundry',
      title: 'One Claude, Many Hands',
      tier: 'discover',
      what: 'A subagent is a fresh Claude with its own focused task and context, launched by a main agent to handle one slice of a bigger job.',
      why: 'Splitting work keeps each context clean and lets independent pieces run at the same time — faster and more reliable than one giant thread.',
      when: 'When a task naturally fans out: search many places at once, review several files, or try multiple approaches in parallel.',
      how: [
        'In Claude Code, ask the main agent to delegate part of a task to a subagent.',
        'Notice that the subagent returns a conclusion, not its whole transcript.',
        'Use subagents for fan-out search/exploration where you only need the answer.',
      ],
      prompt:
        'Use subagents to explore this codebase in parallel: one to map the data models, one to map the API routes, one to find the tests. Then combine their findings into one overview.',
      surface: 'claude-code',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 50,
      difficulty: 2,
    },
    {
      id: 'agent-tools',
      realmId: 'agent-foundry',
      title: 'Give an Agent Tools',
      tier: 'practice',
      what: 'Agents become useful when they can act: call functions, hit APIs, read files, run code. The Agent SDK wires tools to the model in a loop.',
      why: 'A model that can only talk is limited; a model that can use tools can get real work done and verify its own results.',
      when: 'When you’re building your own agent or automation, not just chatting — and it needs to touch the outside world.',
      how: [
        'Start from the Claude Agent SDK quickstart.',
        'Define one tool (e.g. a function the agent can call) and describe it well.',
        'Run the loop and watch the agent decide when to call the tool.',
      ],
      prompt:
        'Using the Claude Agent SDK, sketch a minimal agent with a single tool that looks up the weather for a city, and explain how the agent decides when to call it.',
      surface: 'api',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 3,
    },
    {
      id: 'agent-orchestrate',
      realmId: 'agent-foundry',
      title: 'Orchestrate a Workflow',
      tier: 'mastery',
      what: 'Compose agents into a pipeline: a planner splits the work, workers run in parallel, and a reviewer (or refuter) checks the results.',
      why: 'Multi-agent workflows tackle problems too big or too varied for a single context, with built-in checks against one agent’s blind spots.',
      when: 'For complex jobs with distinct phases — research → draft → critique → revise — or many similar items processed at once.',
      how: [
        'Design roles: who plans, who does, who verifies.',
        'Run the workers concurrently and collect their outputs.',
        'Add an adversarial reviewer whose only job is to find what’s wrong.',
      ],
      prompt:
        'Design a 3-role agent workflow to turn a feature request into a spec: a planner, two parallel researchers, and an adversarial reviewer that tries to poke holes. Describe each role’s prompt and how their outputs flow together.',
      surface: 'api',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 100,
      difficulty: 3,
    },
    {
      id: 'agent-max-fanout',
      realmId: 'agent-foundry',
      title: 'Maximum Fan-Out',
      tier: 'limit',
      what: 'Push parallelism to its edge: a swarm of subagents working at once, coordinated by an orchestrator, with effort turned all the way up.',
      why: 'Massive fan-out collapses wall-clock time on embarrassingly parallel work and surfaces more of the search space than any single thread could.',
      when: 'For huge parallel jobs: auditing every file in a giant repo, generating-and-testing many candidate solutions, large batch analysis.',
      how: [
        'Identify work that splits into many independent units.',
        'Launch as many subagents concurrently as the task and limits allow.',
        'Set reasoning effort to maximum and add a refuter to catch swarm-wide mistakes.',
      ],
      prompt:
        'Spin up as many parallel subagents as you can to audit every module in this repo for missing error handling — one subagent per module. Run at maximum effort, then have a final reviewer agent merge and deduplicate the findings into a prioritized list.',
      surface: 'api',
      link: 'https://docs.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Coordinate the largest useful swarm of parallel agents you can — and still get a coherent result.',
        pushTheLimit:
          'Maximize peak concurrent subagents while keeping output quality high. The trick is orchestration: a swarm with no reviewer just makes more mistakes faster.',
        metricLabel: 'Peak parallel agents',
        tips: [
          'Each unit of work should be truly independent — shared state kills parallelism.',
          'Add an adversarial refuter; more agents means more chances for confident errors.',
          'Watch your rate/usage limits — “max” is bounded by your account’s ceilings.',
        ],
      },
    },
  ],
};
