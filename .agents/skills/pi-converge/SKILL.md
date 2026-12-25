---
name: pi-converge
description: Verify significant software work automatically before calling it complete. Review the actual change and verification evidence against the user's request and approved requirements.
---

# Verify delivered work

Have the supervisor assign a read-only review to a native worker who did not implement the change. Give the worker the user's current request, approved requirements and decisions, active plan, and the revision or working diff to review. If an independent worker is unavailable, the supervisor performs the same review and states that limitation when reporting the result.

1. Start with the requested outcomes and acceptance criteria, including any omitted from the plan. A completed task list alone proves no outcome. Inspect the actual code or deliverable and trace the relevant entry points, behavior, and tests. Compare the delivered scope with the request, allowing the minimum dependencies needed to deliver it. Treat the plan and implementation summary as references. Check the underlying work and evidence directly.
2. For each criterion, report a pass, failure, or unverified result. Cite an inspected path for a static requirement and a test run or observed output for runtime behavior. Run feasible checks on the reviewed code where evidence is missing or stale. A planned test, a check that could not run, or a passing check that does not exercise the criterion leaves it unverified.
3. Return a compact requirement-by-requirement report with criterion, status, evidence on the reviewed revision, and the smallest follow-up needed. Flag missing outcomes even if every planned task is marked complete. The supervisor alone updates the existing plan with findings, results, and remaining work. Assign focused fixes within the authorized scope, then review the affected criteria and any related checks again.
4. Close the plan when the authorized work meets its acceptance criteria with evidence. Stop and record the outstanding gap if verification is blocked, the next fix needs a scope decision, or retries stop making progress and no new evidence supports a different fix. Report what remains and why.

Use the ordinary check for a typo or similarly small, well-defined change. For design-only requests, review the proposal and its evidence against the requested design outcomes, leaving implementation and runtime verification pending.
