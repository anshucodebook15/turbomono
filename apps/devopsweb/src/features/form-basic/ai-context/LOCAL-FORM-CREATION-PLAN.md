# Local Form Creation and Response Collection

Task ID: FB-003
Contract: [form-basic contract](form-basic-contract.md)
Working guide: [README.md](README.md)
Status: Ready for verification
Updated: 2026-11-18 IST
Current checkpoint: Phase 5 implemented; Phase 6 verification pending
Next action: Execute Phase 6 acceptance checks, including browser interactions when browser access is available.

Uses the phased template in `agents/flow.md` because `context/flow.md` is absent. This is the active plan for FB-003. The [question-panel plan](QUESTION-PANEL-PLAN.md) preserves previous implementation and verification history.

## Phase 1 — Confirm behavior and define saved data

Goal: Agree on creation, cancellation, storage, and response contracts before implementation.

### Checkpoint 1.1 — Decisions and implementation boundaries

- [x] Confirmed Cancel resets the draft after confirmation and returns to the home page `/`.
- [x] Confirmed direct links are scoped to the same origin and browser profile holding the saved form, as selected by the user.
- [x] Inspect existing feature source/tests, todos reference, Git state, and relevant installed Next.js documentation.
- [x] Update the existing contract with resolved decisions and preserve existing editor and preview behavior.

Expected result: Cancellation and direct-link expectations are explicit.

Remark: Completed on 2026-11-18 IST. User selected home-page cancellation and same-browser-profile links. Inspected feature/todos source, tests, Git state, and installed Next.js client-boundary documentation.

### Checkpoint 1.2 — Schemas, action contracts, and feature structure

- [x] Define saved forms with stable ID, creation time, and independent settings/questions snapshot.
- [x] Define responses with stable response ID, form ID, submission time, and answers keyed by question ID.
- [x] Define creation validation for nonblank title, nonblank question labels, and at least one question, as accepted in the discussion.
- [x] Define creation, lookup, cancellation, and response-submission action inputs/results.
- [x] Establish required files in the existing schema/types/store/service/hook/component layers as implementation needs them.

Expected result: Data shapes and ownership support the full creation-to-submission flow.

Remark: Completed on 2026-11-18 IST. Added creation, saved-form, submission-input, and response schemas plus schema-derived types and asynchronous service action contracts in existing files. Future store/service/hook/UI implementations retain their planned phases. Phase-specific quality checks are recorded in the work record; final end-to-end acceptance stays in Phase 6.

## Phase 2 — Persist forms and responses locally

Goal: Provide reliable local storage and reactive access.

### Checkpoint 2.1 — Storage, services, and hooks

- [x] Implement immutable saved-form and response state with versioned localStorage persistence.
- [x] Validate restored data and handle unavailable storage, malformed data, and write failures with recoverable feedback.
- [x] Initialize storage before lookup/mutation to preserve existing records and avoid premature missing-form messages.
- [x] Create independent form snapshots and generate IDs at action time through services.
- [x] Implement response append operations scoped by form ID, preserving previous records.
- [x] Expose reactive data/actions and applicable loading/error states through hooks.
- [x] Handle repeated activations and supported concurrent local writes consistently.

Expected result: Created forms and responses survive reload. Persistence failures preserve recoverable input.

Remark: Implemented on 2026-11-18 IST. Separate saved-data store, versioned per-record localStorage service, and selector hook support initialization, creation, lookup, response append, retries, errors, and storage-event refresh. Distinct-ID writes preserve records from other tabs. Response IDs make identical retries idempotent. Phase-specific verification is recorded below; browser/end-to-end checks stay in Phase 6.

## Phase 3 — Add Cancel and Create form to the builder

Goal: Allow users to finish or cancel their draft.

### Checkpoint 3.1 — Builder controls and creation confirmation

- [x] Add prop-driven Cancel and Create form buttons at the bottom of the builder.
- [x] Validate configuration and show accessible errors while preserving draft input.
- [x] Confirm before discarding draft edits. Cancelling the prompt preserves the draft.
- [x] Reset the draft and navigate to the agreed destination after confirmed Cancel.
- [x] Save one snapshot per creation operation and show confirmation with Open form and Copy link.
- [x] Handle clipboard failure with feedback and a selectable link.
- [x] Preserve existing settings, questions, preview, console logging, and JSON data panel.

Expected result: Users can deliberately cancel or create a saved form and obtain its direct link.

Remark: Implemented on 2026-11-18 IST. Added prop-driven bottom actions, focused creation error feedback, confirmed draft reset/home navigation, persisted creation confirmation, Open form/Copy link, and selectable clipboard fallback. Guards prevent in-flight and unchanged-success repeat creation. Later edits enable another snapshot. Open form targets the Phase 4 route. Browser acceptance remains pending after computer use stopped at URL verification.

## Phase 4 — Open created forms through a direct link

Goal: Render the saved form at `/forms/<formId>`.

### Checkpoint 4.1 — Respondent route and field rendering

- [x] Add a thin dynamic route using the installed Next.js conventions and feature-owned UI.
- [x] Load the saved form after storage initialization, with loading, missing-form, and storage-error feedback.
- [x] Display saved title, description, question order, labels, placeholders, required indicators, and button text.
- [x] Render Short Text, Long Text, Phone Number, and Email by reusing compatible existing rendering logic.
- [x] Keep respondent answers local while editing and isolated between form IDs.
- [x] Preserve accessible labels, keyboard interaction, responsive layout, and display fallbacks.

Expected result: Opening or reloading a valid local form link displays interactive saved fields.

Remark: Implemented on 2026-11-18 IST. The dynamic route awaits params and composes a keyed respondent client entry. Route-specific lookup gates initial rendering until initialization completes. Saved settings/questions render through the existing field component with local answers, native constraints, fallback text, and single-column styling. Storage failure supports retry and preserves an already loaded form. Response collection remains Phase 5. Browser visual/keyboard acceptance remains pending because the browser access host is unavailable.

## Phase 5 — Submit answers into the response store

Goal: Persist valid responses for the correct created form.

### Checkpoint 5.1 — Validation, response persistence, and feedback

- [x] Validate required answers, email values, and supported answer shapes against saved questions at the service boundary.
- [x] Preserve input and show accessible feedback on validation/storage failure.
- [x] Persist response ID, form ID, submission time, and answers keyed by question ID.
- [x] Prevent duplicate writes from repeated clicks during a submission.
- [x] Show success confirmation after persistence succeeds and document the chosen post-submission interaction.
- [x] Keep builder preview validation independent of response creation.
- [x] Update README explanations for creation, lookup, submission, persistence, and lifecycle.

Expected result: Submitted answers enter the correct response collection and survive reload.

Remark: Implemented on 2026-11-18 IST. Saved-definition answer validation, service/hook submission, action-time response metadata, persisted response append, duplicate-submit guards, focused failure feedback, and preserved-input retry are connected. After a successful write, a focused Response submitted confirmation replaces the form. A fresh visit permits another deliberate response. Builder preview retains local-only validation. Response management UI is outside the agreed deliverables. Browser acceptance remains pending in Phase 6.

## Intermediate request — FB-004 created-form console logging

### Checkpoint FB-004.1 — Log the saved-form collection in the entry

- [x] Subscribe to created forms through the existing saved-data hook in `index.tsx`.
- [x] Log complete form records on mount and collection changes with a React effect.
- [x] Check the existing feature interaction tests, TypeScript, targeted ESLint, formatting, and diff.

Remark: Completed on 2026-11-18 IST. Logs complete created-form records as `Form basic created forms` on mount and saved-collection changes. All 9 existing feature-entry interaction tests, project TypeScript, targeted ESLint, changed-file formatting, and diff checks passed. Build/browser checks are N/A for this logging-only request. Final feature acceptance remains in Phase 6.

## Intermediate request — FB-005 response console logging

### Checkpoint FB-005.1 — Log all responses in the entry

- [x] Read responses through the existing saved-data hook and log complete records in an effect on mount and collection changes.
- [x] Run focused feature-entry tests, TypeScript, targeted ESLint, formatting, and diff checks.

Remark: Completed on 2026-11-18 IST. Logs all records as `Form basic responses`, including response ID, form ID, submission time, and answers. All 9 feature-entry tests, project TypeScript, targeted ESLint, formatting, and diff checks passed. Build/browser checks are N/A for this logging-only change. Final acceptance remains in Phase 6.

## Phase 6 — Verification and testing

Goal: Verify the complete flow and record evidence.

### Checkpoint 6.1 — Acceptance, quality checks, and completion

- [ ] Test creation validation, cancellation, multiple forms, stable IDs, and independent saved snapshots.
- [ ] Test direct opening, reload persistence, storage initialization, missing forms, malformed data, and write failures.
- [ ] Test all four field types, required/email rules, valid responses, isolation between forms, and previous-response preservation.
- [ ] Test repeated creation/submission activation and supported concurrent storage operations.
- [ ] Verify existing editor behavior and that preview validation creates zero response records.
- [ ] Run relevant feature tests, TypeScript, targeted ESLint, changed-file formatting, and diff checks.
- [ ] Run a production build for the added route.
- [ ] Verify browser keyboard/focus, narrow/desktop layout, native validation, copy/open link, navigation, and reload behavior.
- [ ] Review the diff and synchronize contract, README, and progress tracker.
- [ ] Record actual evidence and add the implementation completion remark after required acceptance checks pass.

Acceptance: Required contract behavior passes automated and applicable browser checks. Pending checks retain explicit status.

Remark: Planned. Previous verification results apply to earlier work. FB-003 needs its own recorded results.

| Check              | Command/manual steps                                                                                        | Result  | Date/time IST |
| ------------------ | ----------------------------------------------------------------------------------------------------------- | ------- | ------------- |
| Feature tests      | `npm run test:run -- src/features/form-basic/tests`                                                         | Not run | —             |
| TypeScript         | `npm run typecheck`                                                                                         | Not run | —             |
| Lint               | ESLint on changed feature and route files                                                                   | Not run | —             |
| Formatting/diff    | Prettier on changed files and `git diff --check`                                                            | Not run | —             |
| Production build   | `npm run build`                                                                                             | Not run | —             |
| Browser acceptance | Create, copy/open link, reload, fill, submit, inspect stored response, and check failure/cancellation cases | Not run | —             |

## Work record

| Date IST   | Checkpoint/task | Implementation/change                                                                | Verification status                                                |
| ---------- | --------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| 2026-11-18 | FB-003 planning | Prepared named six-phase plan with checkpoint remarks and linked existing documents. | Planning document review completed. Implementation checks pending. |

### Phase 1 quality evidence — 2026-11-18 IST

- Feature Vitest passed, 5 files and 17 tests, including creation-versus-draft validation, independent snapshot parsing, and response metadata/answer shapes.
- Project TypeScript and feature ESLint passed using the installed Node 24.14.0 runtime with direct equivalents of project scripts.
- Changed-file Prettier and `git diff --check` passed.
- Browser and production build checks are N/A for Phase 1 schema/type work. Full feature verification remains pending in Phase 6.

| Date IST   | Checkpoint/task      | Implementation/change                                                                                                          | Verification status                                                                                                     |
| ---------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 2026-11-18 | FB-003 Phase 2 / 2.1 | Added separate immutable saved-data store, versioned per-record persistence service, selector hook, and storage-event refresh. | 33 feature tests, TypeScript, ESLint, formatting, and diff checks passed. Browser/build checks deferred to integration. |

### Phase 2 quality evidence — 2026-11-18 IST

- Feature Vitest passed, 7 files and 33 tests. Project TypeScript, feature ESLint, changed-file formatting, and diff checks passed using Node 24.14.0. Service and hook coverage includes reload restoration, snapshot isolation, initialization before lookup/write, creation coalescing, stable response retries, form isolation, denied storage, failed writes, malformed/version-mismatched records, identity mismatches, orphan responses, independent concurrent writes, and storage-event refresh/cleanup.
- Full browser persistence and UI acceptance remain pending in Phase 6. Production build is deferred to route/UI integration. Phase 2 adds service/store/hook foundation for the later UI entry points.

### Phase 3 quality evidence — 2026-11-18 IST

- Feature Vitest passed, 8 files and 40 tests. Project TypeScript, feature ESLint, feature/document formatting, and diff checks passed using Node 24.14.0 with direct equivalents of project scripts.
- Interaction coverage includes validation and focused error summary, preserved draft/preview input, saved snapshots and links, copy success/failure, storage-failure retry, confirmed/cancelled draft disposal, home navigation, and in-flight repeat guards.
- Browser inspection stopped during Chrome state capture because computer use could not determine the current browser URL confidently enough to enforce policy. No browser actions followed that stop. Browser layout/navigation/clipboard acceptance remains pending in Phase 6.
- Production build and respondent-link destination checks remain pending for route integration. Phase 3 generates links to the Phase 4 route.

### Phase 4 quality evidence — 2026-11-18 IST

- Feature Vitest passed, 10 files and 48 tests. Project TypeScript, feature/route ESLint, formatting, and diff checks passed using Node 24.14.0 with direct equivalents of project scripts.
- New coverage verifies saved-snapshot rendering after runtime reset, four field types/order/placeholders/required state, cached-data loading gates, missing-form handling, storage-denial and malformed-data retry, answer preservation during refresh/failure/recovery, form-ID isolation, display fallbacks, and native validation with prevented navigation.
- Production `next build` passed with `/forms/[formId]` listed as a dynamic server-rendered route. A temporary production server returned HTTP 200 for `/forms/phase4-smoke-check`, rendered the initial loading state with no premature missing-form message, and returned HTTP 200 for `/form-basic` with Create form present. The temporary server was stopped.
- Browser inventory reported `The browser access host is unavailable`. Actual layout, keyboard focus, browser-native validation UI, link navigation, and reload acceptance remain pending in Phase 6. HTTP checks verify server rendering; jsdom tests cover client interactions.

### Phase 5 quality evidence — 2026-11-18 IST

- Feature Vitest passed, 10 files and 54 tests. Project TypeScript and feature/route ESLint passed using Node 24.14.0 with direct equivalents of project scripts. Feature/route/document formatting and git diff checks also passed.
- New/updated coverage verifies persisted response metadata and restoration, required/email/numeric/unknown-key validation against saved questions, optional missing answers, raw phone strings, form isolation, previous-record preservation, equivalent in-flight request coalescing, write-failure recovery, guarded submit events, disabled controls while saving, post-save confirmation/focus, and preserved input through UI retry. Preview regression asserts zero response writes.
- Production `next build` passed, including `/forms/[formId]` and the existing routes.
- Browser access was rechecked and reported `The browser access host is unavailable`. Actual browser layout, keyboard interaction, native constraint messages, direct navigation/reload, and complete create-to-response acceptance remain pending in Phase 6.

## Task completion remark

Phase 5 implementation completed on 2026-11-18 IST with 54 passing feature tests, passing TypeScript/ESLint/formatting/diff checks, and a successful production build. Respondent submissions validate against the saved form and persist responses before confirmation. All implementation phases are complete. FB-003 is Ready for verification, with final Phase 6 acceptance and browser evidence pending.

## Next action / blocker

- Next action: Execute Phase 6 acceptance checks and record final evidence.
- Blocker: Browser acceptance requires a working browser access host, which is currently unavailable.
