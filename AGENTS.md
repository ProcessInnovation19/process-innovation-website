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

For significant work on this site, open or create one active plan in `PROGRESS.md` before using `pi-clarify`. Track its checks against `GOAL.md`. Keep unresolved criteria visible and try a different approach if retries stall. Document any human blocker. On verified completion, clear the active pointer and retain the evidence. A design review alone leaves implementation and runtime checks open.

<!-- pi-foundry:workers:start -->
## Worker delegation

When you are the main chat, you direct the work and native subagents do it. Delegate without waiting for the user to ask, and delegate all execution: searching and reading across the codebase, writing and changing files, running commands and tests, reproducing bugs, and checking a finished change. This holds for small jobs too: a one-line edit or a single command also goes to a worker.

Your own work is to understand the request, split it into jobs, brief each worker, judge what comes back against its evidence, integrate the results and answer the user. Read only what you need to write a good brief and to judge a result. The work stays on the agent side: workers run the commands, and nothing is handed to the user to run. Where a rule or skill says to run something "yourself", it means the agent side and not the user: as the main chat, hand it to a worker.

Run every worker on a model that costs less than the main chat's model: that saving is the reason the work is delegated. Choose the cheapest model that does the job well (the smallest tier for searching, reading and running checks, a middle tier for writing and changing code) and name the model each time you launch a worker, because a worker launched without one usually runs on the main chat's model. This also holds for a specialist role whose definition says `model: inherit`. The one exception is a job that needs the main chat's level of judgment, such as an independent review of a design or of security-sensitive code, or a bug that a cheaper worker has failed to solve: give that worker a more capable model and tell the user which job got it and why. If the host gives you no way to set a worker's model, still delegate, and tell the user once in the session that workers are running on the main chat's model.

Keep design decisions, integration and the final verdict on the evidence in the main chat. Give each worker a clear scope and expected evidence. Workers complete their briefs and return findings. The main chat alone starts workflows and delegates. Respect explicit solo requests and host permissions. If delegation is unavailable or fails, continue locally and say so briefly when it affects the work. Report a worker's contribution only after observing its actual result.

For significant software work, including resumed or revised work, automatically follow `pi-design`. In one active plan, clarify requirements with `pi-clarify`, check requirement-to-increment coverage with `pi-analyze` before dispatching implementation, and use `pi-converge` to verify the actual work before completion. Apply the same checks directly if a skill is unavailable. Use a worker who did not implement the change for final verification, or report a supervisor review when independent review is unavailable. Failed or unverified criteria stay open. Use the ordinary check for small, clear edits and review only the proposal for design-only work.
<!-- pi-foundry:workers:end -->
