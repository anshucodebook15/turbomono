# Question panel implementation plan

Status: Phases 1–4 implemented. Phase 5 automated verification and documentation complete; final manual browser acceptance remains pending because Arc automation became unreliable.

## Data flow test extension — FB-002

Status: Done (implementation and automated checks). Updated: 2026-11-17 14:26 IST.
Branch: `feature/demo-form-preview`.
Contract: [form-basic contract](form-basic-contract.md).
Scope: a read-only live JSON panel below the builder using existing hook values.
Preserve editor, preview, console logging, and local answer ownership.

### Checkpoint FB-002.1 — Contract and component boundary

- [x] Inspect feature, todos reference, and installed client-boundary guide.
- [x] Record contract; use a prop-driven component and existing data types.
- [x] Render raw settings and questions, including the empty questions array.

### Checkpoint FB-002.2 — Verification and documentation

- [x] Run feature tests, TypeScript, feature lint, formatting, and diff checks.
- [x] Update README, GUIDE, tracker, and verification evidence.

Acceptance: configuration edits and question add/update/delete appear in readable
JSON; preview answers remain local and absent. Long content wraps.
Browser appearance verification is pending until observed.
Evidence (2026-11-17 14:26 IST): direct Node equivalents of feature Vitest (4 files,
14 tests), TypeScript, and feature ESLint passed. Changed-file Prettier and
`git diff --check` passed. Existing vite-tsconfig-paths deprecation notice remains.
Production build: N/A for this isolated read-only panel. Browser appearance and
manual data-flow acceptance have not been verified.
Next action: open `/form-basic` and inspect the panel while editing settings and
adding, editing, and deleting questions; confirm preview typing leaves JSON unchanged.

## Scope and decisions

Extend `form-basic` only. Add a Questions panel below its existing Settings panel and display configured fields in its live Preview. Preserve title, description, and button title behavior.

The request says three types but lists four; this plan includes all four:

| Selector option | Preview control                     |
| --------------- | ----------------------------------- |
| Short Text      | `input type="text"`                 |
| Long Text       | `textarea`                          |
| Phone Number    | `input type="number"`, as requested |
| Email           | `input type="email"`                |

Phone values remain strings in state. A number input has browser limitations for phone formatting and leading zeros; a telephone input would require a later agreed change.

Each question has a stable ID, editable label, editable placeholder, field type, and required boolean. Start with an empty array. Add Field appends a new Short Text question with label `Untitled question`, empty placeholder, and Required off. Adding multiple fields creates independent questions. Deleting requires confirmation and removes only the selected question; cancellation preserves it.

Required applies to the respondent's preview control, not to the question editor inputs. Preview validation checks required fields and email format. The preview button runs validation locally; it does not save or send responses. Questions remain in memory, like existing settings, and reset on full reload.

No reordering, duplication, additional field types, persistence, publishing, or changes to `form-question` are included.

## Phase 1 — Establish the feature contract and layers

### Checkpoint 1.1 — Inspect before implementation

- [x] Re-read `agents/feature.md` and inspect every todos reference file and folder.
- [x] Read the relevant installed Next.js guides in `node_modules/next/dist/docs/` before writing framework code.
- [x] Check Git state and use an appropriate feature branch, preserving existing work.
- [x] Record the question behavior and preview-validation change in the existing form-basic contract before coding.

### Checkpoint 1.2 — Apply the todos pattern to the extension

- [x] Reuse the existing feature's seven layer folders and entry; do not scaffold another feature or refactor existing filenames/exports merely to adopt the newer template.
- [x] Add `services/form-basic.service.ts` as the facade for new question mutations.
- [x] Establish `api/form-basic-api.ts` as the empty transport baseline; no backend behavior is required.
- [x] Keep new question types in the existing `.types.ts`, defaults/options in the existing constants file, and reactive subscriptions in the existing hook.
- [x] Define explicit question types and the add, update, and remove action signatures before implementing state.

Phase 1 notes: constants and reactive question subscriptions have assigned existing-file homes; their implementation belongs to Phase 2. The service is an empty facade baseline, not an operational question API. Existing feature branch `feature/demo-form-preview` is retained because creating a dedicated branch was blocked by filesystem permissions; earlier plan changes are preserved.

Acceptance: the new extension has a documented contract and follows the guide's layer ownership while retaining existing feature compatibility.

## Phase 2 — Implement question state and actions

### Checkpoint 2.1 — Model and defaults

- [x] Define the four allowed field types and a question schema, deriving matching data types where appropriate.
- [x] Add `questions: []` to shared state, separate from form-level settings.
- [x] Generate stable IDs inside the add action, never during rendering or from array positions.

### Checkpoint 2.2 — Complete action flow

- [x] Implement immutable add, update-by-ID, and remove-by-ID store actions.
- [x] Restrict editable updates to label, placeholder, type, and required; preserve the ID.
- [x] Expose all new actions through the service and hook.
- [x] Subscribe to questions with a Zustand selector so edits update the UI immediately.

Phase 2 verification: all 7 form-basic tests passed, including four new foundation tests covering immutable state, ID preservation, validation, missing IDs, and reactive hook actions. TypeScript and feature ESLint passed. No question UI is connected until Phase 3.

Read: `UI -> hook -> store selector`.

Write: `UI callback -> hook-exposed service method -> store action -> immutable update -> subscribed UI`.

Acceptance: multiple questions remain independent, earlier state snapshots stay unchanged, and form settings survive every question action.

## Phase 3 — Build the question editor

### Checkpoint 3.1 — Panel and question cards

- [x] Create prop-driven `FormBasicQuestionPanel` and `FormBasicQuestionSelector` components.
- [x] Add an Add Field button, empty state, and question cards keyed by stable ID.
- [x] Give every card labeled controls for Label name, Placeholder, Select Field Type, and Required.
- [x] Show exactly the four planned type options.
- [x] Connect values and callbacks through the feature entry; presentation components do not import stores or services.

### Checkpoint 3.2 — Delete and accessibility

- [x] Add a distinguishable Delete question action for every card.
- [x] Confirm before removal; keep the array unchanged when cancelled.
- [x] Use unique control IDs, explicit labels, keyboard-operable controls, and visible focus styles.
- [x] Keep styling scoped to `form-basic.css` with responsive columns and shrinkable controls.
- [ ] Verify stacked mobile layout and long labels in a browser.

Phase 3 verification: all 10 feature tests, TypeScript, and feature ESLint passed. Interaction tests cover every setting, all four type options, independent cards, cancellation/confirmed removal, empty state, and keyboard access. Deletion returns focus to Add Field. Browser appearance and production build were not checked; preview fields remain deferred to Phase 4.

Acceptance: Add Field appends one card per click, all four settings edit the intended question, and confirmed deletion affects only that card.

## Phase 4 — Connect preview and validation

### Checkpoint 4.1 — Render configured fields

- [x] Replace the preview empty state only when questions exist.
- [x] Render questions in array order using a small, readable field renderer.
- [x] Reflect label, placeholder, selected type, and required status immediately.
- [x] Supply an accessible fallback label when the configured label is blank without overwriting the editor value.
- [x] Keep temporary respondent answers local to preview and keyed by question ID; unrelated editor changes preserve them.
- [x] Clear the affected answer when its field type changes and remove its answer when the question is deleted.

### Checkpoint 4.2 — Validate locally

- [x] Put preview controls in a semantic form and connect the existing button to local validation.
- [x] Apply native required and email constraints; optional blank fields remain valid.
- [x] Prevent network submission and page navigation after a valid preview attempt.
- [x] Show clear local feedback that validation succeeded; do not imply responses were saved.

Phase 4 verification: all 14 feature tests passed, including four preview tests for rendering, field order, blank labels, answer lifetime, native validation, feedback reset, and prevented submission. Browser-native validation bubbles and visual layout still require manual browser verification in Phase 5.

Acceptance: preview controls match their selected types, empty required fields prevent completion, invalid nonblank email fails validation, and valid input produces only local feedback.

## Phase 5 — Verify and document

### Checkpoint 5.1 — Behavior checks

- [x] Test adding multiple fields, editing each setting independently, and all four preview control types.
- [x] Test confirmed deletion and cancellation, including remaining-question state preservation.
- [x] Test required and optional behavior, email validity, and preview answer lifecycle.
- [x] Verify immutable transitions and existing title, description, and button title behavior.
- [ ] Manually check keyboard access, responsive layout, validation messages, and reload reset in a browser.

### Checkpoint 5.2 — Completion checks

- [x] Run `npm run test:run -- src/features/form-basic/tests`.
- [x] Run `npm run typecheck`.
- [x] Run `npx eslint src/features/form-basic`.
- [x] Run Prettier checks on changed feature and required documentation files, then `git diff --check`.
- [x] Update the feature README/GUIDE and contract to describe actual question flow and preview validation.
- [x] Update `context/progress-tracker.md` after each meaningful implementation change, as required by AGENTS.md.
- [x] Report completed checkpoints, actual verification results, and remaining limitations.

Phase 5 results (2026-11-12): 4 test files / 14 tests passed; TypeScript, feature ESLint, and formatting passed using the installed Node 24 runtime (direct equivalents of the commands above). Fixed formatting in Settings, store, and utils. Updated outdated GUIDE advice and added manual acceptance steps. Arc at `/form-basic` confirmed desktop panels, Add Field, reactive preview label edits, and long-label wrapping. Attempts to finish narrow-layout and validation checks encountered inconsistent native window geometry and repeated unavailable accessibility state. Keep browser checks unchecked until keyboard focus, narrow stacked layout, native validation messages, and full reload reset are observed reliably. No production build was run in this phase.

Acceptance: relevant checks pass, documentation matches behavior, and implementation changes remain inside `src/features/form-basic/`, except mandatory context documentation updates.

## Readability rules throughout

- Use descriptive names and small functions with one responsibility.
- Keep schema/types, state transitions, service actions, subscriptions, and rendering in their respective layers.
- Prefer straightforward rendering for these four types; avoid a plugin registry or generic framework.
- Implement and verify one checkpoint at a time before starting the next phase.
