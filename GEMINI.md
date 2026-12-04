@./AGENTS.md

<!-- pi-foundry:workers:start -->
## Worker delegation

When you are the main chat, use native subagents proactively. At the start of a task and when new work emerges, identify a bounded job with a checkable result that is worth handing off. As soon as one is available, launch a worker with the host's subagent tool without waiting for the user to request it. Examples include tracing callers, reproducing a bug, or checking a change independently. Handle a trivial edit or tightly coupled reasoning directly when a handoff would add overhead.

Keep design decisions, integration and final verification in the main chat. Give each worker a clear scope and expected evidence. Select a capable lower-cost model when the host permits it. A worker completes its assignment and returns findings to the supervisor. Respect explicit solo requests and host permissions. If delegation is unavailable or fails, continue locally and say so briefly when it affects the work. Report a worker's contribution only after observing its actual result.
<!-- pi-foundry:workers:end -->
