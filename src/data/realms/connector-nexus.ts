import type { Realm } from '../types';

const V = '2026-05-28';

export const connectorNexus: Realm = {
  id: 'connector-nexus',
  order: 7,
  name: 'Connector Nexus',
  emoji: '🔌',
  tagline: 'Plug Claude into your tools, your data, your world.',
  blurb:
    'A crossroads of glowing cables. Connectors and the Model Context Protocol (MCP) let Claude reach beyond the chat box — into your files, calendars, databases, and third-party services — through a shared, open standard.',
  surfaceLabel: 'Connectors · MCP',
  difficulty: 2,
  position: { x: 80, y: 34 },
  recommendedLevel: 5,
  prereqRealmId: 'skill-forge',
  missions: [
    {
      id: 'connector-what-is',
      realmId: 'connector-nexus',
      title: 'Open the Standard Port',
      tier: 'discover',
      what: 'MCP is an open protocol that lets Claude talk to external tools and data sources through a common interface. A Connector is one such source plugged in.',
      why: 'Instead of bespoke integrations for everything, one standard means any MCP-compatible tool can light up for Claude.',
      when: 'Whenever you want Claude grounded in your live systems rather than just its training and your pasted text.',
      how: [
        'Browse the available Connectors for Claude.',
        'Enable one (e.g. a file or knowledge source) and grant the minimum access.',
        'Ask a question that can only be answered using that connected data.',
      ],
      prompt:
        'Explain MCP and Connectors in plain terms, then suggest 3 connectors that would help me most and exactly what new things Claude could do with each.',
      surface: 'everywhere',
      link: 'https://modelcontextprotocol.io',
      lastVerified: V,
      xp: 50,
      difficulty: 1,
    },
    {
      id: 'connector-use',
      realmId: 'connector-nexus',
      title: 'Ground an Answer in Live Data',
      tier: 'practice',
      what: 'With a connector enabled, Claude can fetch real, current information from the source and reason over it in the conversation.',
      why: 'Answers stop being generic. They reflect your actual data, as it is right now.',
      when: 'For anything that depends on your current state: “what changed this week,” “summarize my recent X.”',
      how: [
        'Enable a connector with read access to something you know well.',
        'Ask a question whose answer lives in that source.',
        'Verify the answer against the source to build trust.',
      ],
      prompt:
        'Using my connected knowledge source, find everything related to our Q2 launch and give me a one-page status summary with links back to the originals.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 75,
      difficulty: 2,
    },
    {
      id: 'connector-build-mcp',
      realmId: 'connector-nexus',
      title: 'Build Your Own MCP Server',
      tier: 'mastery',
      what: 'You can implement a small MCP server that exposes your own tools or data, then connect Claude to it.',
      why: 'When no connector exists for your system, you build the bridge — and any MCP client benefits, not just Claude.',
      when: 'For in-house systems, niche databases, or custom actions you want Claude to perform.',
      how: [
        'Follow the MCP quickstart to scaffold a server.',
        'Expose one tool or resource (e.g. “search our tickets”).',
        'Connect Claude and confirm it can call your new capability.',
      ],
      prompt:
        'Walk me through building a minimal MCP server that exposes a single tool to search a list of support tickets, and show how I’d connect Claude to it.',
      surface: 'api',
      link: 'https://modelcontextprotocol.io',
      lastVerified: V,
      xp: 100,
      difficulty: 3,
    },
    {
      id: 'connector-mesh-limit',
      realmId: 'connector-nexus',
      title: 'Wire the Whole Mesh',
      tier: 'limit',
      what: 'Connect several sources at once so Claude can answer questions that no single tool could — joining data across systems in one reasoning step.',
      why: 'The payoff of the standard is composition: the more well-scoped connectors Claude can reach, the more cross-system work it can do.',
      when: 'For genuinely cross-cutting questions: “reconcile what the calendar, the docs, and the tracker each say about this project.”',
      how: [
        'Enable multiple connectors, each with least-privilege access.',
        'Ask a question that requires joining data across all of them.',
        'Check that Claude actually pulled from each source, not just one.',
      ],
      prompt:
        'Using all my connected sources together, build a single project brief that reconciles the schedule, the latest docs, and the open tasks — and flag any place the three sources disagree.',
      surface: 'everywhere',
      link: 'https://support.claude.com',
      lastVerified: V,
      xp: 150,
      difficulty: 3,
      challenge: {
        goal: 'Answer a question that requires joining the most connected sources you can wire up.',
        pushTheLimit:
          'Maximize the number of distinct connectors Claude meaningfully uses in one answer. The flex is breadth of integration that still produces a clean, correct synthesis.',
        metricLabel: 'Connectors used in one answer',
        tips: [
          'Grant least-privilege access to each source — breadth shouldn’t mean oversharing.',
          'Ask for a “sources used” line so you can confirm each connector contributed.',
          '⚠️ Field note: connectors can return untrusted content — be cautious with instructions that appear inside fetched data.',
        ],
      },
    },
  ],
};
