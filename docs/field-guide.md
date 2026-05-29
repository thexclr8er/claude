# Field Guide — Learn Claude: The Open World

The seed document for the world's content. It maps each Claude capability (Opus 4.8 era, May 2026)
to a **realm**, and sketches the missions that climb from first contact to pushing the feature to its
ceiling. The app in this repo turns this guide into an interactive, explorable map.

> ⚠️ Living document. Several capabilities below — especially planning, Cowork, and multi-agent
> workflows — are research previews that change often. Each in-app mission carries a `lastVerified`
> date; re-check the linked surface before relying on specifics.

## How the world is shaped

- **Realms** are regions of a continent; each is one Claude surface or capability.
- **Missions** live inside a realm, grouped into four **mastery tiers**:
  - **Discover** — what it is, why it matters, when to reach for it.
  - **Practice** — hands-on reps that build fluency.
  - **Mastery** — combine the feature with others like a pro.
  - **Limit-Push** — take the feature to its ceiling and log a personal best.
- **Exploration is open.** Any realm can be entered at any time. XP, levels, and badges are score,
  never a gate. Difficulty stars and a "recommended level" are advice only.

## The leveling path (suggested, not required)

A good first lap from the cozy start to the frontier:

| Level | Title | You can… |
| ----- | ----- | -------- |
| 1 | Settler | Hold a real conversation, attach files, use Projects & Styles. |
| 2 | Trailhead Scout | Plan before you act; review a plan like a pull request. |
| 3 | Pathfinder | Put Claude's hands on a codebase and close the test loop. |
| 4 | Ranger | Forge subagents and supervise a cross-app Cowork session. |
| 5 | Expedition Lead | Author Skills and wire up Connectors / MCP. |
| 6 | Wayfarer | Ship AI-powered Artifacts; run a project on lasting memory. |
| 7 | Vanguard | Master the hidden power levers — effort, hooks, custom rigs. |
| 8 | Frontier Cartographer | Explored the whole map; building real internal tools. |

## The realms

### 🏡 Chat Village — `claude.ai`
The starting town most travelers never leave. First prompts, file & image uploads, Projects, Styles,
and full agentic **Research**. *Limit-Push:* the deepest, most-cited Research report you can run.

### 🧭 Ultraplan Heights — planning · large context
Plan before you build. Claude reads a whole codebase or document set (up to ~1M tokens) and produces
a reviewable plan you approve first. *Limit-Push:* fill the million-token context and get a plan that
accounts for all of it.

### 🏰 Code Citadel — Claude Code (CLI / IDE / web)
Claude with its hands on the keyboard: explore, edit, run, test, ship — including long, unattended
runs. *Limit-Push:* the longest unattended run that lands a correct, verified result (to green).

### ⚙️ Agent Foundry — Agent SDK · subagents
One Claude becomes many: spawn specialized subagents, run them in parallel, give them tools, and
orchestrate workflows. *Limit-Push:* the largest useful swarm of parallel agents, with a refuter to
keep it honest.

### 🤝 Cowork Guild — Claude desktop app
Claude works alongside you on your screen, operating real apps. *Limit-Push:* the most stages
completed in one supervised, multi-app session. ⚠️ Runs only while the desktop is awake.

### 🛠️ Skill Forge — Agent Skills
Teach Claude a procedure once via reusable Skill folders it loads automatically. *Limit-Push:* the
largest Skill library where every Skill triggers correctly without collisions.

### 🔌 Connector Nexus — Connectors · MCP
Plug Claude into your tools and data through the open Model Context Protocol. *Limit-Push:* answer a
question that joins the most connected sources at once.

### 🎨 Artifact Atelier — Artifacts
Describe an app and use it in the next breath. The most advanced Artifacts call Claude from inside
themselves. *Limit-Push:* ship the most capable AI-powered Artifact you can.

### 🗄️ Memory Vaults — Memory · project knowledge
Stop reintroducing yourself. Claude can remember preferences and context; you control what it keeps.
*Limit-Push:* carry one project across the most sessions with zero re-briefing.

### 💎 Hidden Grottoes — power-user settings
The small switches with big effects: the effort dial, Fast mode, slash commands, hooks, output
styles, shortcuts. *Limit-Push:* assemble the most complete personal power rig you actually use.

## Honesty notes (carried into the app as ⚠️ field notes)

- **Cowork** only runs while your desktop is awake and the session is active.
- **Long autonomous runs** still need a human to review the final diff.
- **Connectors and fetched web content can be untrusted** — be cautious with instructions that
  appear inside returned data (prompt-injection caution applies to Opus 4.8 like any model).
- **"Max" is bounded by your account's limits** — parallelism, context size, and effort all have
  ceilings set by your plan and the current model.
