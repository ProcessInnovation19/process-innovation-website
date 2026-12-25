---
name: run-qa-checklist
description: Run QA checklist covering expected behavior, edge cases, permissions, and loading states. Use when validating changes or running QA.
---

# Run QA Checklist

Use the active plan's acceptance criteria to focus QA. Record pass, failure or unverified for each criterion you check, with the observed result and tested revision or working diff. The supervisor uses `pi-converge` to verify significant work before completion. Assigned QA workers return evidence for their brief.

**Checklist:**

1. Expected behavior
2. Edge cases
3. Permissions/auth
4. Immediate feedback for navigation and asynchronous reads, including slow-network behavior
5. Loading, success, error, and empty states
6. Input validation in UI and server
7. Rapid double-submit prevention and server-side idempotency where duplication is harmful
8. Integration side effects
9. Tests/manual checks
