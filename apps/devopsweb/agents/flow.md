# Feature Development Flow

> **Purpose:** Follow a simple development process using three feature documents: `contract.md`, `plan.md`, and `README.md`.

Coding conventions belong to [rules.md](rules.md), feature structure to [feature.md](feature.md), testing commands to [testing.md](testing.md), and Git operations to [git_workflow.md](git_workflow.md). This file defines planning and tracking. Follow the user's current instructions when they override these defaults.

## 1. Inspect before planning

1. Carefully read `AGENTS.md` and follow its referenced files in the required order.
2. Check Git status, current branch, and recent history. Preserve existing and unrelated work.
3. Inspect the target feature's existing documents, source, and tests. For a new feature, inspect the todos reference and relevant shared code.
4. Read relevant installed Next.js documentation before framework implementation.
5. Identify existing behavior to preserve and any pending work. Read only task-relevant context, not every Markdown file in the project.

## 2. Ask what to plan, then prepare the documents

Ask the user: **What feature or change should we plan, and what should it do?** Wait for their answer before choosing scope or creating the active plan. If the current request already supplies that information, use it as the answer; ask only for missing decisions. Do not repeatedly ask the same question.

Create these three files at the start of feature work:

```text
src/features/<feature>/ai-context/
  contract.md
  plan.md
  README.md
```

- `contract.md`: the agreed behavior, scope, state ownership, validation, persistence, and acceptance requirements. Include a concise record of added or changed requirements.
- `plan.md`: the active phased checklist, checkpoint status, work record, verification results, and next action. Link to the contract instead of duplicating it.
- `README.md`: feature purpose, route, important source files, and an explanation of the implemented read/write flow. At the start, clearly label planned behavior; update it as implementation becomes available.

Use the **Copyable phased contract and plan** templates below. Keep one active plan per feature. A separate GUIDE is unnecessary; the README explains how the feature works. A feature-root README may simply point to `ai-context/README.md`.

For existing features with differently named documents, locate and reuse their current content. Consolidate into these three files when documentation migration is part of the task; otherwise link existing equivalents without creating competing contracts or plans. Do not discard requirements, completed work, or verification history.

A planning-only request ends after preparing the documents. For an implementation request, continue through the planned checkpoints within the authorized scope.

## 3. Implement the phases and record intermediate tasks

1. Establish the feature structure from `feature.md`, using the names in `rules.md`. Create folders only when their implementation files are needed.
2. Implement types/schema/defaults, immutable store actions, service methods, hook subscriptions, prop-driven UI, entry, and route in dependency order.
3. Work on one checkpoint at a time. Record implementation completion separately from final verification.
4. If an intermediate task is requested, update the feature's `contract.md` before implementing it: record the request, changed behavior, and scope. For internal cleanup, record that behavior is unchanged rather than inventing requirements.
5. Add or adjust the corresponding checkpoints in `plan.md`. Put new implementation tasks before the final verification phase. Preserve completed history; mark affected verification as pending again if later edits invalidate it.
6. Update README explanations when the implemented flow changes. Add a brief linked entry to `context/progress-tracker.md` after meaningful changes, as required by `AGENTS.md`.

Do not expand scope beyond the user's request. Record unresolved decisions and ask when they prevent implementation.

## 4. Finish with verification and testing

**Verification and testing must be the last phase of every feature plan.** The contract lists what must be verified and links to that final phase; it does not maintain a second implementation checklist. If a contract contains phases, its final phase must also be verification and testing.

Keep all planned acceptance tests and verification in this final phase. Earlier checkpoints may be marked implemented, but the feature remains unverified until the final phase is complete. Fix obvious implementation errors as they arise; do not knowingly build on a broken prerequisite.

Follow `testing.md` for applicable feature tests, TypeScript, ESLint, formatting, diff checks, and build checks. Include browser checks for relevant user interactions, keyboard/focus, layout, native validation, navigation, and reload behavior. Record actual commands, results, and limitations; unavailable checks remain pending or blocked. Do not claim historical results verify later changes.

Use statuses `Planned`, `In progress`, `Ready for verification`, `Done`, and `Blocked`. Mark the feature Done only after required acceptance checks pass. Record inapplicable checks as N/A with a reason. End with the exact next action or a completion report. Commit/push only according to the user's authorization and Git workflow.

## Copyable phased contract and plan

Replace placeholders and generic tasks with concrete feature behavior. Adapt the number of implementation phases to the work, but always keep verification and testing last. Future checklist items start unchecked.

### contract.md

```markdown
# <Feature> Contract

Updated: <YYYY-MM-DD HH:mm IST>
Plan: [plan.md](plan.md)
Working guide: [README.md](README.md)

## Agreed behavior

- Goal and route: <user outcome and route>
- In scope: <requested interactions>
- Out of scope: <exclusions>
- Existing behavior to preserve: <compatibility>
- State and actions: <owners, shape, stable IDs, action inputs/results>
- Defaults and empty states: <initial/fallback behavior>
- Validation and errors: <constraints and feedback>
- Confirmation: <destructive action and cancellation behavior, if applicable>
- Persistence/lifecycle: <navigation, reload, save, local state lifetime>
- Accessibility/layout: <labels, keyboard, focus, responsive behavior>
- Decisions/dependencies: <agreed choices, prerequisites, unresolved questions>

## Acceptance requirements

- <observable success case>
- <invalid input or cancellation case>
- <state preservation and lifecycle case>

Verify these in the final Verification and testing phase of plan.md.

## Intermediate requests and contract changes

| Date IST | Task ID       | Request/change    | Behavior impact                 |
| -------- | ------------- | ----------------- | ------------------------------- |
| <date>   | <FEATURE-002> | <additional task> | <changed behavior or unchanged> |
```

### plan.md

```markdown
# <Feature> Active Plan

Contract: [contract.md](contract.md)
Status: Planned
Updated: <YYYY-MM-DD HH:mm IST>
Current checkpoint: 1.1
Next action: <specific next action>

## Phase 1 — Foundation

Goal: <foundation outcome>

### Checkpoint 1.1 — Structure and contracts

- [ ] Establish required structure and filenames.
- [ ] Define types, schemas where needed, defaults, and action contracts.

Expected result: <specific implementation outcome>

## Phase 2 — State and action flow

Goal: <required actions implemented through the feature layers>

### Checkpoint 2.1 — Store, service, and hook

- [ ] Implement immutable store actions.
- [ ] Add service validation and coordination.
- [ ] Expose actions and reactive subscriptions through the hook.

Expected result: <named actions connected; final verification pending>

## Phase 3 — UI and integration

Goal: <requested user experience connected>

### Checkpoint 3.1 — Components, entry, and route

- [ ] Build prop-driven components with local temporary state.
- [ ] Connect callbacks and data through the feature entry.
- [ ] Mount the feature through a thin route.
- [ ] Update README to describe actual usage and code flow.

Expected result: <implemented interactions; final verification pending>

## Phase 4 — Verification and testing (always last)

### Checkpoint 4.1 — Acceptance and quality checks

- [ ] Test contract success, validation, failure/cancellation, and state preservation cases.
- [ ] Run relevant tests, TypeScript, ESLint, formatting, and diff checks.
- [ ] Run a production build where applicable.
- [ ] Check applicable browser interactions, keyboard/focus, responsive layout, and reload/navigation behavior.
- [ ] Review the diff and confirm contract/README accuracy.
- [ ] Record results, pending limitations, and the final handoff.

Acceptance: All required contract behavior is verified. Pending checks remain explicit.

| Check   | Command/manual steps              | Result  | Date/time IST |
| ------- | --------------------------------- | ------- | ------------- |
| <check> | <actual command or browser steps> | Not run | —             |

## Work record

| Date IST | Checkpoint/task | Implementation/change | Verification status        |
| -------- | --------------- | --------------------- | -------------------------- |
| <date>   | <ID>            | <work completed>      | <pending or actual result> |

## Next action / blocker

- Next action: <exact checkpoint and step>
- Blocker: <none or reason and resume condition>
```

### README.md

```markdown
# <Feature>

Purpose: <what the feature does>
Route: <route>
Implementation status: <planned or implemented behavior>
Limitations: <persistence/backend constraints>

## How it works

Read: UI -> hook -> store selector -> reactive UI.
Write: UI -> hook-exposed service -> store action/API.
Local state: <temporary component state and lifetime>.

## Important files

- <source path>: <responsibility>

## Development documents

- [Contract](contract.md): agreed behavior and intermediate requests.
- [Active plan](plan.md): phases, checkpoints, work record, and final verification.
```
