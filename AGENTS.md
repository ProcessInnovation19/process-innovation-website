# Agent guidance

This repo uses **PI Foundry** (`.cursor/` + `docs/ai/`).

**Completion contract:** `GOAL.md` (Definition of Done) + `PROGRESS.md` (persistent checklist).  
Do **not** claim the website task is done until DoD criteria are verified, or only a documented human blocker remains.

## Read order (still authoritative)

Before major implementation or review:

0. `GOAL.md`, `PROGRESS.md`
1. `docs/00_VISION.md` → `docs/09_CURRENT_AP_REFERENCE.md` (numeric order)
2. `docs/99_SOURCES.md`
3. `brand/README.md`
4. Skim `docs/ai/ARCHITECTURE.md` and `docs/ai/PROJECT_RULES.md`

## Priorities

1. communicate A&P as proactive, continuous IT management;
2. preserve factual accuracy of service and partner claims;
3. preserve the futuristic game-HUD interaction language;
4. use official brand colors/assets from `brand/`;
5. favor maintainable, responsive, accessible frontend code;
6. treat `docs/08_OPEN_QUESTIONS.md` as unresolved until explicitly updated;
7. treat `docs/09_CURRENT_AP_REFERENCE.md` as baseline, not publish-as-is copy;
8. work loop: analyze → implement → run → verify → fix → re-run; update `PROGRESS.md`.

Do not infer commercial, legal or security guarantees absent from project documentation.

Useful skills: `/analyze-task`, `/implement-feature`, `/research-before-code`, `/sync-foundation`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- pi-foundry:workers:start -->
## Worker delegation

When you are the main chat, use native subagents proactively. At the start of a task and when new work emerges, identify a bounded job with a checkable result that is worth handing off. As soon as one is available, launch a worker with the host's subagent tool without waiting for the user to request it. Examples include tracing callers, reproducing a bug, or checking a change independently. Handle a trivial edit or tightly coupled reasoning directly when a handoff would add overhead.

Keep design decisions, integration and final verification in the main chat. Give each worker a clear scope and expected evidence. Select a capable lower-cost model when the host permits it. A worker completes its assignment and returns findings to the supervisor. Respect explicit solo requests and host permissions. If delegation is unavailable or fails, continue locally and say so briefly when it affects the work. Report a worker's contribution only after observing its actual result.
<!-- pi-foundry:workers:end -->
