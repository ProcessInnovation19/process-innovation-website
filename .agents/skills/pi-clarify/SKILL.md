---
name: pi-clarify
description: Clarify requirements automatically when starting or revising significant software work. Use with pi-design to resolve material ambiguity and define observable acceptance criteria in the active plan.
---

# Clarify requirements

Start from the user's current request and the project's approved requirements and decisions. Open the active plan if one exists. Link to the authoritative sources from the plan and inspect the affected behavior, tests, and supplied material for answers already available. Keep current behavior, assumptions, and proposals distinct from approved requirements.

1. Capture the requested outcomes, explicit deliverables and exclusions, and constraints that affect delivery. Include compatibility and failure cases where they change the expected behavior.
2. Read the requirements for missing conditions, unclear terms, contradictory instructions, and outcomes that cannot be checked. For each outcome, describe the starting conditions, action, and observable result or artifact. Separate the acceptance criterion from the method used to verify it. Use a short example when it resolves a plausible difference in interpretation.
3. Ask the user only when the available evidence leaves a choice that materially changes behavior, scope, compatibility, or acceptance. State the decision and the trade-off in concrete terms. Record the answer and its source. For routine reversible choices, proceed with a stated assumption. Continue work that is independent of an unanswered blocking decision.
4. Update the same plan when the user changes a requirement. Record what changed, revisit the affected criteria and increments, and mark their previous verification for recheck where the new requirement makes it stale.

Use the normal short workflow for a typo or similarly small, well-defined change. When the request is design only, use the criteria to assess the proposal and keep implementation pending.
