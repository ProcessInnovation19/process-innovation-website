---
name: analyze-task
description: Break down tasks by identifying goal, affected areas, risks, and docs. Use when starting a new task or planning work.
---

# Analyze Task

For significant software work, including resuming or revising it, the supervisor follows `pi-design` automatically. Use `pi-clarify` to establish the requirements and `pi-analyze` to check the active plan before assigning implementation. Add findings to that plan. An assigned worker returns findings and evidence to the supervisor.

**Checklist:**

1. Identify goal
2. Identify affected areas
3. Identify risks
4. Identify docs to read/update
5. Propose smallest safe path
6. For unfamiliar APIs or libraries, use `research-before-code` when installed. Otherwise check the official documentation for the version in use before coding.
7. For significant work, map requirements to increments and checks in the active plan in `PROGRESS.md`. For a small edit, record the intended result and its check.
8. Prefer Ponytail ladder: reuse / stdlib / existing deps before new code
