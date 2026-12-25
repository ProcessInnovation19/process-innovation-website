---
name: pi-design
description: Coordinate significant software work from requirements through verification. Use automatically for product discovery, substantial changes, and resumed or revised work.
---

# PI Foundry design workflow

Keep the model the user chose in the main chat responsible for understanding the problem, making technical recommendations, and checking the final plan. Reply in the user's language. For a small, well-defined change, a few lines describing the expected behavior and its check are enough.

The supervisor runs this workflow without a separate user command. Find the checkpoint skills by name through the host's available skills. Apply the steps below directly when a skill is unavailable. Workers carry out only their assigned checks or implementation and return evidence. They leave routing, delegation and plan updates to the supervisor.

## Start from the right evidence

- **New product:** identify the user, the problem they experience today, a concrete example, and the smallest outcome worth delivering. In the Foundry monorepo, create or resume the YAML intake and use the documented validate, route and next-questions commands. Present one CLI-selected block at a time (at most 12 questions), record raw and normalized answers and revalidate. Use the evaluation, blueprint and readiness commands when the intake reaches those stages.
- **Existing product:** read the project's instructions and accepted decisions, then trace one affected user journey through its entry point, implementation and tests. Cite the relevant paths and current behavior. When the repository is unavailable, record what still needs inspection and offer a provisional design using the user's facts. Identify compatibility obligations to existing users and data. Reuse the project's planning and decision records.
- **Resume or revise:** open the active plan and compare it with the latest request and approved decisions. Check the recorded branch and last verified revision against Git and inspect the working diff. Reuse applicable evidence, mark affected decisions or checks for review, and resume at the first unresolved decision or unverified step.

## Make the design testable

1. Use `pi-clarify` to establish scope, exclusions, constraints and observable acceptance criteria in the active plan. Start from a realistic scenario with starting conditions, an action and an observable result. Label evidence, assumptions, recommendations, approved decisions and open questions separately.
2. Resolve what the repository or supplied material can answer yourself. Ask only about choices that would change the design. For a genuine trade-off, explain the simplest viable option, a credible alternative, what each would cost or constrain, and your recommendation. Record who decided and why. Keep a proposal provisional until the person with authority decides.
3. Trace the solution end to end. Specify the interfaces, data changes and ownership that matter. For a user interface, sketch the principal flow and its loading, empty, error and recovery states as applicable. For a migration or integration, cover existing data, partial failure, retries and recovery where relevant. Use visual references only when they help decide a concrete interaction.
4. Try to break the proposal with an example. Look for a missing actor, a contradictory requirement or a failure the proposed tests would miss. The project's worker delegation rule applies throughout design: an independent question that needs research, a behavior to reproduce or an assumption to challenge is a job for a native worker. Give it the inputs, scope and expected evidence. The main chat checks the result and makes the design decision.
5. Split delivery into the smallest useful increments. Trace every requirement to its increments and checks. Use `pi-analyze` to check coverage in both directions and confirm verification is feasible before dispatching implementation. Resolve blocking findings for the affected increments and recheck changed coverage. If implementation is authorized, proceed with increments supported by current decisions.

## Verify the outcome

Use `pi-converge` before reporting completion. Give a read-only worker who did not implement the change the current request, active plan and actual revision or diff. Ask for a pass, failure or unverified result with evidence for each acceptance criterion. When an independent worker is unavailable, perform the same review as supervisor and state that limitation. For design-only requests, assess the proposal against the design criteria and leave implementation and runtime verification pending.

Update the active plan with the evidence. Fix in-scope gaps and recheck affected criteria. Stop when the work is verified, a blocker or scope decision prevents further progress, or retries stop producing useful evidence. Keep failed or unverified criteria open and report what remains.

## Leave a design another chat can resume

Keep one active issue or plan for each significant change and update it in place. For work spanning sessions, use the project's plan location or `docs/plans/<change>.md` and link it from the existing project entry point or session note. Keep separate links for concurrent changes. A compact plan can use these headings:

| Section | What the next engineer needs |
| --- | --- |
| Outcome and scope | User, scenario, acceptance example, exclusions |
| Evidence and decisions | Source paths, approved choices and reasons, assumptions, pending decisions |
| Proposed change | Current and intended behavior, affected boundaries, alternatives that matter |
| Delivery and checks | Requirement, increment, dependency, criterion, verification method, result and evidence |
| Resume here | Branch/revision, uncommitted work, next step and blocker if any |

Link to canonical requirements and decisions. On a material change to the request, use `pi-clarify` for the affected criteria, `pi-analyze` for the affected plan coverage and `pi-converge` for the affected delivery evidence. Close the plan and clear its active pointer when the requested deliverable meets its criteria with evidence.
