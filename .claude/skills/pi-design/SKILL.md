---
name: pi-design
description: Design a software product, feature or substantial change before implementation. Use for product discovery, technical design, revising a proposal, or resuming a design across coding assistants.
---

# PI Foundry design workflow

Keep the model the user chose in the main chat responsible for understanding the problem, making technical recommendations, and checking the final plan. Reply in the user's language. For a small, well-defined change, a few lines describing the expected behavior and its check are enough.

## Start from the right evidence

- **New product:** identify the user, the problem they experience today, a concrete example, and the smallest outcome worth delivering. In the Foundry monorepo, create or resume the YAML intake and use the documented validate, route and next-questions commands. Present one CLI-selected block at a time (at most 12 questions), record raw and normalized answers and revalidate. Use the evaluation, blueprint and readiness commands when the intake reaches those stages.
- **Existing product:** read the project's instructions and accepted decisions, then trace one affected user journey through its entry point, implementation and tests. Cite the relevant paths and current behavior. When the repository is unavailable, record what still needs inspection and offer a provisional design using the user's facts. Identify compatibility obligations to existing users and data. Reuse the project's planning and decision records.
- **Resume:** open the active plan for this change and compare its branch, last verified revision and any working-tree changes with Git. Recheck affected claims, then continue at the first unresolved decision or unverified step.

## Make the design testable

1. Work through one realistic scenario with the user, including the starting conditions, their action and the observable result. Establish the initial scope, explicit exclusions and constraints. Label evidence, assumptions, recommendations, approved decisions and open questions separately.
2. Resolve what the repository or supplied material can answer yourself. Ask only about choices that would change the design. For a genuine trade-off, explain the simplest viable option, a credible alternative, what each would cost or constrain, and your recommendation. Record who decided and why. Keep a proposal provisional until the person with authority decides.
3. Trace the solution end to end. Specify the interfaces, data changes and ownership that matter. For a user interface, sketch the principal flow and its loading, empty, error and recovery states as applicable. For a migration or integration, cover existing data, partial failure, retries and recovery where relevant. Use visual references only when they help decide a concrete interaction.
4. Try to break the proposal with an example. Look for a missing actor, a contradictory requirement or a failure the proposed tests would miss. Follow the project's worker delegation rule throughout design. As soon as there is an independent question worth checking, launch a native worker to research it, reproduce behavior or challenge the assumption. Give it the inputs, scope and expected evidence. The main chat checks the result and makes the design decision.
5. Split delivery into the smallest useful increments. Pair each with an observable acceptance check and its verification method. Identify dependencies and any open question that actually blocks the next increment. If the user requested design only, deliver the plan. If implementation is authorized, proceed with the increments supported by the decisions already made.

## Leave a design another chat can resume

For work spanning sessions, update the existing issue or plan in place. If the project has no plan location, use `docs/plans/<change>.md` and link it from the existing project entry point or session note. Keep separate links for concurrent changes. A compact plan can use these headings:

| Section | What the next engineer needs |
| --- | --- |
| Outcome and scope | User, scenario, acceptance example, exclusions |
| Evidence and decisions | Source paths, approved choices and reasons, assumptions, pending decisions |
| Proposed change | Current and intended behavior, affected boundaries, alternatives that matter |
| Delivery and checks | Increment, dependency, verification method, actual result or pending status |
| Resume here | Branch/revision, uncommitted work, next step and blocker if any |

Link to canonical requirements and decisions rather than maintaining copies. After implementation, link the verified change and tests, mark the plan completed or superseded, and clear its active pointer. If requirements change, revisit the affected decisions and checks.
