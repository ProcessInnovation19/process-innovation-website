---
name: implement-feature
description: Implement features with scope confirmation, minimal changes, compatibility checks, and commit-ready state. Use when implementing new features or user stories.
---

# Implement Feature

For significant work, the supervisor confirms `pi-clarify` and `pi-analyze` have covered the assigned increment in the active `pi-design` plan. A worker implements its brief and returns evidence. Send scope changes or coverage gaps to the supervisor for rechecking before continuing the affected work.

**Checklist:**

1. Confirm authorized scope and acceptance criteria
2. Inspect current implementation
3. Prefer `tdd-workflow` when logic-bearing tests are feasible
4. Change only relevant files (Ponytail / minimal diff)
5. Preserve compatibility
6. Verify behavior (typecheck/tests/build as appropriate); use `build-fix` if verify fails
7. Update docs if needed (`update-project-docs` / CHANGELOG_AI)
8. For significant work, the supervisor runs `pi-converge` on the actual change before declaring completion
9. Prepare commit-ready state
10. Report CHECKPOINT ONLY if any required criterion failed or remains unverified. Otherwise report COMMIT READY or COMMIT + PUSH READY as applicable.
