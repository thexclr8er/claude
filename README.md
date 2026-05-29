# 🗺️ Learn Claude — The Open World

A gamified learning experience that teaches players **everything Claude can do** (Opus 4.8 era, May 2026) by turning the feature landscape into an explorable open world.

## The premise

You've been handed a continent and told "explore." Most people pitch a tent in the Chat Village and never leave. This game gets players out to the frontier — Ultraplan, Agents, Cowork, Code, and the hidden valleys most users never find.

## Audience

**14 years and older.** Approachable for curious teens, useful for adults. No assumed prior expertise; examples scale from "first prompt" to "build an AI-powered tool."

## Core design

- **Realms** — each major Claude surface/capability is a region of the map (Chat Village, Ultraplan, Agent Foundry, Cowork Guild, Code Citadel, Skill Forge, Connector Nexus, Artifact Atelier, Memory Vaults, Hidden Grottoes).
- **Missions** — grouped by mastery tier (Discover → Practice → Mastery → Limit-Push). Each teaches **What / Why / When / How** and hands you a copy-paste 🎯 prompt that triggers real learning on the actual surface. Every realm ends in a **Limit-Push challenge** that pushes the feature to its ceiling — longest unattended coding run, max parallel agents, 1M-token context — with a personal-best tracker.
- **Open world** — exploration is open by default. Every realm is enterable at any time; you can wander into an advanced realm, look around, and leave with no penalty. XP, levels, and badges are **score, not keys** — they reward what you complete, they never gate where you go.
- **Suggested route** — a dotted trail and an 8-level progression hint at a good order from settling in to building an internal tool, but it is advice, not a requirement.
- **Difficulty stars & recommended level** — ⭐ to ⭐⭐⭐ and a "recommended level" per realm so you can judge what's over your head and self-pace.

## Reference material

See [`docs/field-guide.md`](docs/field-guide.md) for the original field-guide draft that seeds the world's content.

## Run it

A static, browser-only app (Vite + React + TypeScript + Tailwind v4). No backend; progress is saved in your browser's `localStorage`.

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
npm run test       # content-integrity, leveling, and render tests
```

The app uses hash-based routing (`/#/realm/...`), so it deploys to GitHub Pages or any static host with zero server configuration.

## Status

Playable. Ten realms, four mastery tiers, Limit-Push challenges with a personal-best tracker, XP/levels/badges, and persistent progress.
