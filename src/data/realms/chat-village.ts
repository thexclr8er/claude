import type { Realm } from '../types';

const V = '2026-05-28';

export const chatVillage: Realm = {
  id: 'chat-village',
  order: 1,
  name: 'Chat Village',
  emoji: '🏡',
  tagline: 'Where every journey begins — and where most travelers stay forever.',
  blurb:
    'The cozy starting town: a text box and a blinking cursor. It feels small, but the Village hides Projects, file uploads, Styles, and full agentic Research. Learn to talk to Claude well here and every other realm gets easier.',
  surfaceLabel: 'claude.ai',
  difficulty: 1,
  position: { x: 15, y: 80 },
  recommendedLevel: 1,
  missions: [
    {
      id: 'chat-first-prompt',
      realmId: 'chat-village',
      title: 'Your First Prompt',
      tier: 'discover',
      what: 'A conversation with Claude is just plain language — no special syntax, no commands. You type, Claude responds, you refine.',
      why: 'Prompt quality is the single biggest lever on output quality. Context, a clear goal, and a stated format beat clever tricks every time.',
      when: 'Any time you have a question, a draft to improve, or a thing to figure out and you want a fast, conversational answer.',
      how: [
        'Open claude.ai and start a new chat.',
        'State the goal, give context, and say what good output looks like (length, format, audience).',
        'Read the reply, then steer with a follow-up instead of starting over.',
      ],
      prompt:
        'I want to learn to write great prompts. Ask me 3 questions about a task I have today, then write an excellent prompt for it and explain why each part is there.',
      surface: 'chat',
      link: 'https://claude.ai',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'chat-attachments',
      realmId: 'chat-village',
      title: 'Feed It Files & Images',
      tier: 'practice',
      what: 'Claude can read documents, spreadsheets, PDFs, code, and images you attach to a message and reason over their contents.',
      why: 'Grounding Claude in your actual material removes guesswork — it answers from your data, not from generic knowledge.',
      when: 'When the answer depends on a specific document, screenshot, dataset, or photo you already have.',
      how: [
        'Click the attachment (paperclip) control in the chat composer.',
        'Add a PDF, image, CSV, or code file.',
        'Ask a question that requires reading it — summarize, extract, critique, or convert.',
      ],
      prompt:
        'Here is a document. Summarize it in 5 bullet points, then list the 3 things a careful reader should be skeptical about.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 1,
    },
    {
      id: 'chat-projects-styles',
      realmId: 'chat-village',
      title: 'Projects & Styles',
      tier: 'practice',
      what: 'Projects bundle a set of chats with shared knowledge and custom instructions. Styles tune Claude’s tone and format to match how you want it to write.',
      why: 'You stop repeating context in every chat. A Project remembers the background; a Style remembers your voice.',
      when: 'When you return to the same topic repeatedly (a class, a codebase, a client) or need a consistent voice across many outputs.',
      how: [
        'Create a Project and add reference docs + custom instructions describing the goal and constraints.',
        'Start chats inside the Project so they inherit that knowledge.',
        'Pick or create a Style to lock in tone, formatting, and reading level.',
      ],
      prompt:
        'Using this Project’s knowledge, draft an onboarding note for a new teammate. Match the Style I’ve selected and flag anything the knowledge base doesn’t cover.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'chat-research-limit',
      realmId: 'chat-village',
      title: 'Send a Research Expedition',
      tier: 'limit',
      what: 'Research mode turns a single question into an agentic, multi-source web investigation that gathers, cross-checks, and synthesizes findings with citations.',
      why: 'It is the difference between “a quick answer” and “a sourced briefing.” The agent keeps searching until it has enough to answer well.',
      when: 'For decisions or reports that need breadth, freshness, and citations — comparisons, market scans, literature reviews.',
      how: [
        'Turn on Research (and extended thinking) in a new chat.',
        'Ask a genuinely broad, multi-part question that forces many sources.',
        'Inspect the citations and push back on weak ones to make it dig deeper.',
      ],
      prompt:
        'Research the current state of home battery storage for a mild climate: leading options in 2026, rough costs, payback period, and the biggest risks. Cite sources and end with a recommendation table.',
      surface: 'chat',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 2,
      challenge: {
        goal: 'Run the deepest, most-cited Research report you can on a question you actually care about.',
        pushTheLimit:
          'Pick a question broad enough that a single search can’t answer it. Aim to make the agent consult many distinct, high-quality sources and reconcile conflicts — count the citations it ends with.',
        metricLabel: 'Distinct sources cited',
        tips: [
          'Stack several sub-questions into one ask so the agent must branch.',
          'Demand a comparison table or timeline — structure forces broader gathering.',
          'Challenge a citation you doubt; a good report gets stronger when pushed.',
        ],
      },
    },
  ],
};
