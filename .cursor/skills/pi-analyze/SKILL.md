---
name: pi-analyze
description: Check the active plan automatically before dispatching implementation workers for significant software work, and recheck affected work after requirements or the plan change.
---

# Check plan coverage

Use the user's current request, approved requirements and decisions, and the active plan. This is a read-only checkpoint. Report findings with source references and leave plan changes to the supervisor.

1. Read from requirements to increments. Find the planned increment or increments that cover each requested outcome, deliverable, and applicable constraint. Confirm the plan specifies an observable acceptance criterion and a feasible verification method for each. Check dependency ordering and surface a missing decision or prerequisite that would prevent a worker from completing an increment.
2. Read from increments to requirements. Trace each increment to an approved requirement or a necessary dependency. For a dependency, identify the requested outcome it enables and why the work is needed. Flag increments that expand scope without that justification.
3. Look for lost requests, conflicting requirements or increments, and criteria the proposed checks would miss. Compare with the actual entry points and tests where needed to judge whether a verification method can observe the behavior.
4. Summarize coverage with one row per requirement or a reference to its existing plan entry. Include the increment and planned check, identify uncovered requirements and unjustified tasks, and recommend the smallest correction. Identify which worker assignments can proceed. The supervisor updates the active plan, resolves blocking findings before assigning affected implementation work, and repeats this checkpoint for changed coverage.

Coverage at this checkpoint means the plan accounts for the requirements and describes how to verify them. Record actual verification results only when the work is checked. For a typo or similarly small, well-defined change, a brief review of the request and its check is enough. For design-only requests, assess the plan without dispatching implementation workers.
