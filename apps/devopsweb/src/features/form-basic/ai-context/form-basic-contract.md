# Form basic feature contract

## Saved-forms list — Phase 3, 2026-11-19

Plan: [Forms refactor Phase 3](../../../../context/forms-refactor-plan.md#phase-3--list-saved-forms-in-a-basic-table).
Checkpoint 3.1 defines the contract and props. Corrected Checkpoint 3.2 creates
the table component and connects it inside the screen; 3.3 completes feedback
and layout. Verify acceptance in final Checkpoint 3.4.

- Goal: replace the All Forms starter content at `/forms` with a basic table of every saved form in this browser. Preserve the dashboard shell and Create Form link.
- Source: `useFormBasicSavedFormsStore.forms`, subscribed through `useFormBasicSavedForms` in `FormsListScreen`, which becomes the client container. The screen renders `components/FormBasicTableList.tsx` and passes saved records through props. The table has no hook/store/service/API imports. Unsaved builder drafts and responses are not list rows. No separate `list.tsx` entry is planned.
- Rows: one row per saved form, keyed by its stable `id`, in the store's current order. Do not sort or mutate the array. The storage service restores records in its existing key order; the list does not promise creation-date ordering.
- Columns: Form ID (`id`), Title (`settings.title`), Description (`settings.description`), Button title (`settings.buttonTitle`), Questions (`questions.length`), and Created (`createdAt`). The title links to `/forms/${encodeURIComponent(form.id)}`, which currently opens the Responses starter screen.
- Display: use the existing title display helper; show an em dash for blank descriptions and the existing Submit fallback for blank button titles. Preserve saved values. Render the saved creation timestamp as readable date/time in `Asia/Kolkata`, explicitly labeled IST; keep the original timestamp available through a semantic `time` element. No invented status, publication date, or response count.
- Props: rename the previously defined `FormsTableProps` to `FormBasicTableListProps` during 3.2, retaining its read-only array of existing `FormBasicSavedForm` records. Remove the unused planned `FormsListScreenProps`; the screen obtains storage status/error/retry from its hook. These changes introduce no new store, API, schema, or persistence format.
- Feedback: distinguish initial loading, successfully restored empty data, populated data, and storage failure. Keep valid cached rows visible during refresh/error. Retry uses the existing hook-exposed initialization service; failed storage restoration must not appear as a successful empty list.
- Accessibility: semantic table, caption, column headers, keyboard-accessible title links and Retry control, accessible loading/error feedback, and table-contained horizontal scrolling for narrow screens. Existing creation and public submission behavior stay unchanged.
- Persistence: reuse mount restoration, storage-event refresh, validation, and recovery. Records remain local to the same origin/browser profile. Do not modify records while displaying them or add new storage keys.
- Out of scope: search, sorting, pagination, deletion, saved-form editing, question-detail viewing, response management, backend integration, and publishing.
- Acceptance for 3.4: verify row values/order/encoded links and display fallbacks, reactive updates, reload and cross-tab restoration, missing/empty/error/retry states, retention of valid rows on refresh failure, unchanged saved snapshots, exclusion of drafts, keyboard/focus, narrow layout, and creation/public-submission regression checks. Existing incomplete browser acceptance remains explicit.

Correction on 2026-11-19: the user replaced the separate list-entry plan with
`FormBasicTableList` rendered in `FormsListScreen`. For this screen, the screen
itself calls the existing feature hook; reusable table UI remains prop-driven.
This supersedes the earlier Phase 3 entry/prop arrangement only.

Corrected 3.2 is implemented: the client screen calls the existing saved-data
hook and renders the prop-driven table. The hook subscribes to storage state
and exposes retry; feedback and retry controls are implemented in 3.3. Prop types
now use `FormBasicTableListProps`; the two superseded type names are removed.
Final acceptance remains in 3.4.

Checkpoint 3.3 update (2026-11-19): extend the table connected in 3.2 rather than
recreating it. The screen derives loading from `idle`/`loading`, displays cached
rows during refresh, and shows empty feedback only for `ready` with no rows or
error. Errors use an alert and Retry loading forms through `initializeStorage`;
cached rows are identified as the last successfully loaded data. The table's
horizontal scroll region and links receive visible keyboard focus styles.
No new shared state, persistence action, or component boundary is introduced.
This feedback/layout implementation is complete; final acceptance remains in 3.4.

## Forms screen organization — 2026-11-19

Plan: [Forms refactor Phase 2](../../../../context/forms-refactor-plan.md#phase-2--organize-the-form-basic-feature-files).
Checkpoint 2.1 records the organization; file moves belong to 2.2 and route
connections to 2.3. Verify the finished refactor in Checkpoint 2.4.

Checkpoints 2.2–2.3 implemented: all five screens and the shared dashboard component
now exist. Routes import the starter screens and dashboard component directly;
the two temporary forwarding files have been removed. Builder and respondent
entry exports, client boundaries, and form-ID keys remain unchanged. Final
verification remains in Checkpoint 2.4.

- This is a file organization change. Preserve current content, styling, URLs, validation, cancellation, focus feedback, generated links, and browser-local persistence.
- Keep the `form-basic` folder. Extract existing UI into `screens/FormsListScreen.tsx`, `FormBuilderScreen.tsx`, `FormResponsesScreen.tsx`, `FormEditScreen.tsx`, and `FormSubmissionScreen.tsx`, using matching PascalCase component names. List, Responses, and Edit retain starter behavior; saved-form editing and response management remain deferred.
- Keep the named `FormBasicFeature` export in `index.tsx` and default `FormBasicRespondentFeature` export in `respondent.tsx`. Client entries call hooks and supply data/actions to prop-driven screens. Preserve builder logging effects and both scoped CSS imports.
- Move the dashboard shell to `components/FormBasicDashboard.tsx`. Split `route-screen.tsx` into three starter screens. Update route/layout imports before removing the two replaced files.
- Hooks remain the subscription/action boundary. Services, stores, schemas, IDs, defaults, storage keys, and saved records retain their responsibilities and formats. Preserve the documented direct settings-action exception. Screens do not import stores, services, or API functions.
- Keep temporary answers, pending states, confirmation, and errors in existing child components. Preserve form-ID keys, mounted-form behavior during storage retries, and draft/answer lifetime. The builder entry retains cancellation navigation to `/`.
- Define required screen prop types in `types/form-basic.types.ts` using existing domain types. Routes stay thin Server Components; hook and callback connections remain within existing client boundaries.
- Acceptance: current routes render the same content and actions after the moves; builder/submission flows and persisted records still work; imports and filenames follow `agents/rules.md`. Automated and browser verification remain pending in final Checkpoint 2.4 until implementation.

## Forms route scaffold — 2026-11-19

- Implement route files and dashboard shell for refactor Checkpoints 1.1–1.2.
- `/forms/new` reuses the builder; `/form-basic` remains available. `/forms`, `/forms/[formId]`, and `/forms/[formId]/edit` initially show labeled starter screens; listing, response management, and saved-form editing are deferred.
- Dashboard screens share `(dashboard)/layout.tsx`; `/f/[publicId]` reuses the existing respondent outside that layout. Public IDs equal saved form IDs for now; generated links change to `/f/<id>`. Old `/forms/<id>` links open the Responses starter screen.
- Storage, validation, and response persistence remain unchanged. Thin Server Component routes await dynamic params. Verify route compilation and existing feature behavior; browser acceptance remains pending in the refactor plan.

## Existing feature requirements

- Data flow test: a read-only panel below the builder displays live JSON containing raw settings and questions from existing hook subscriptions, including empty questions and stable IDs. It excludes local preview answers and adds no state, persistence, or actions.
- Phase: question editor and local validated preview at `/form-basic`; no persistence.
- Button title: string initially Submit; updateButtonTitle uses the simple client action flow. Preview submit button uses Submit as its blank-text fallback and validates locally without saving or transmitting answers.
- Feature: FormBasicFeature; hook: useFormBasic; state owner: useFormBasicStore.
- Interaction: updateTitle is a simple client action: component -> hook -> store.
- Shared state: settings.title and settings.description; immutable updates; no server data or duplicate local state.
- Description: optional string, initially empty; updateDescription follows the same simple client action flow as title and updates the live preview below the title.
- Validation: title is a string; blank draft titles are allowed while editing.
- Display: whitespace-only titles show Untitled form; original input is preserved.
- Persistence: memory only; client navigation retains state, full reload loses it.
- No remote operations or asynchronous failure states in this phase.
- Acceptance: live title edits, blank-title fallback, prior settings remain unchanged.
- Question extension status: Phase 4 editor and preview implemented. Questions render as prop-driven editor fieldsets and live preview controls with unique labels. Native confirmation precedes removal; cancellation preserves state and successful removal restores focus to Add Field. Preview supports all four types and local validation; browser layout verification remains pending.
- Existing filenames, named feature export, hook, and settings actions remain compatible. The todos pattern applies to new question actions without refactoring existing settings behavior.
- Question types are schema-derived in `types/form-basic.types.ts`; defaults and allowed types live in `constants/form-basic.constants.ts`; `hooks/useFormBasic.ts` subscribes to questions and exposes all three service actions.
- Service boundary: `formBasicService` delegates add/update/remove through store `getState()`. Update payloads are schema-validated and unknown properties stripped before mutation; invalid payloads throw before changing state. Store updates explicitly select editable properties and preserve IDs.
- API boundary: `api/form-basic-api.ts` is an empty transport baseline, matching todos. No remote operations are planned.
- Phase 4 complete: preview renders questions in order using text, textarea, number, and email controls. Empty questions retain the placeholder. Blank labels display Question followed by their position. Native required/email constraints block invalid attempts; successful attempts prevent default submission and display validation-only feedback, cleared on answer or question edits.
- Verification status: 14 automated feature tests, TypeScript, ESLint, and formatting passed. Arc confirmed desktop rendering, Add Field, live label edits, and long-label wrapping. Native browser automation subsequently failed with inconsistent geometry/unavailable accessibility; narrow-layout, validation messages, keyboard focus styling, and reload acceptance remain pending. See GUIDE for the manual sequence.
- Verification: interaction test, TypeScript, ESLint, formatting, and diff checks.

## Agreed question behavior for later phases

- Scope: Questions panel inside form-basic, below Settings, with live fields in Preview. No form-question changes, reordering, duplication, persistence, or publishing.
- State: a separate questions array, initially empty; each question has a stable string ID, label, placeholder, type, and required boolean. IDs are generated inside the add store action.
- Types: `short-text` renders a text input, `long-text` a textarea, `phone-number` a number input as requested, and `email` an email input. Phone answers stay strings; number controls have phone-format limitations.
- `addQuestion()` appends Short Text with label `Untitled question`, empty placeholder, and required false.
- `updateQuestion(questionId, updates)` accepts only label, placeholder, type, and required; ID is not editable. Updates affect only the matching question.
- `removeQuestion(questionId)` removes only the matching question after UI confirmation; cancelling does not invoke removal. Missing IDs leave state unchanged.
- New action flow: component callback -> hook-exposed service method -> immutable store action -> selector subscription -> updated UI. Stores do not import services; components do not import stores/services/API.
- The service and store implement `FormBasicQuestionActions`; questions are separate from form settings. Undefined update properties preserve existing values. Missing IDs leave the state object unchanged.
- Validation: blank editor labels/placeholders are allowed. Preview uses an accessible fallback for blank labels. Required applies to the respondent control, not editor settings.
- Preview answers are local and keyed by question ID; unrelated edits preserve them, changing type clears that question's answer, and deletion removes its answer.
- Preview answer state belongs to each field component keyed by ID/type. Unmounting on deletion/type change discards the affected answer; label/placeholder/required/title edits preserve it. No answers are added to the shared store or console log.
- Lifecycle: questions share the existing in-memory lifetime; client navigation retains the runtime store, full reload resets it. Answers are never saved or transmitted.

## FB-003 — Local Form Creation and Response Collection (Phases 1–5 implemented)

Updated: 2026-11-18 IST. Active plan: [Local Form Creation and Response Collection](LOCAL-FORM-CREATION-PLAN.md).

- Add bottom Cancel/Create form actions, confirmed draft disposal, and creation validation for nonblank title/question labels and at least one question.
- Save independent stable-ID form snapshots in localStorage. Show confirmation, Open form, and Copy link. Proposed respondent route is `/forms/<formId>`.
- Render the existing four field types and validate submitted answers against saved questions. Persist separate responses with ID, form ID, submission time, and answers keyed by question ID. Show success after storage succeeds.
- Preserve existing draft/preview ownership and behavior. Services coordinate validation/persistence, stores own immutable state, and hooks connect prop-driven UI.
- Handle restoration, missing forms, malformed data, and write failures with recoverable feedback. Created forms and responses survive reload.
- User decisions on 2026-11-18 IST: confirmed Cancel resets the draft and returns to the home page `/`. Shared links target the same origin/browser profile containing the saved definition. Missing IDs show an unavailable-form message after storage initialization.
- Acceptance covers creation/cancellation, snapshot independence, direct opening, reload persistence, validation, response isolation, and storage failures in the active plan's final verification phase.
- Backend integration and response management UI are deferred.

| Date IST   | Task ID | Request/change                                                                           | Behavior impact                            |
| ---------- | ------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| 2026-11-18 | FB-003  | Plan local form creation, direct links, and response collection with phases and remarks. | Planned extension. Implementation pending. |

### Phase 1 data and action contracts

- `formBasicCreateFormSchema` validates settings/questions with nonblank title/labels, at least one question, and unique question IDs. It preserves original text. Existing draft schemas permit blank editor values.
- `formBasicSavedFormSchema` adds a nonempty stable ID and UTC ISO creation time. Parsing produces independent nested data; creation services must validate/copy the draft before saving.
- `formBasicSubmitResponseSchema` contains form ID and string answers keyed by question ID, including numeric phone-control values as strings. Phase 5 applies answer validation using the saved definition before response persistence.
- `formBasicResponseSchema` adds stable response ID and UTC ISO submission time. Responses have a separate persisted collection in Phase 2. Preview answers remain component-local.
- `FormBasicCreationActions` defines `createForm(input): Promise<FormBasicSavedForm>`, `getForm(formId): Promise<FormBasicSavedForm | null>`, `cancelDraft(): void`, and `submitResponse(input): Promise<FormBasicResponse>`. Persistence-backed actions resolve after successful storage and reject on validation/storage failure. Lookup returns null only after initialization confirms absence. UI owns confirmation and navigation; cancelDraft resets builder data after confirmation.
- Implement new actions through UI -> hook-exposed service -> immutable store action/storage. Create service/store/hook/component implementations in their assigned later phases, using existing feature folders.
- Phase 1 completion is contract/schema/type work. Later phase acceptance remains tracked in the active plan.

### Phase 2 storage design — implemented

- Saved definitions and responses use a separate `useFormBasicSavedFormsStore`; draft editing and preview answers keep their existing owners. `useFormBasicSavedForms` subscribes to saved data, storage status/error, and service actions.
- Store each form/response in its own localStorage key under `form-basic:local:` with a version-1 discriminated envelope. Independent record keys preserve concurrent append operations with distinct IDs across tabs. Stable response IDs make identical retries idempotent; conflicting reuse of an ID is rejected.
- `formBasicSavedFormsService` initializes/validates storage before every lookup or mutation, then persists before updating the saved-data store. Failed reads preserve the last valid snapshot and expose an error. Malformed or unsupported owned records are preserved and reject operations. Recovery re-reads storage after the underlying issue is corrected.
- Form creation validates/copies input, generates ID/time at action time, and coalesces identical in-flight requests. Later deliberate calls may create separate forms. Low-level `saveResponse(record)` persists a schema-valid response for an existing form; Phase 5 adds respondent required/email validation and submitResponse orchestration.
- Hook initialization runs after mounting. Storage events refresh subscribed saved data across tabs. Browser storage is accessed inside service operations. Storage status distinguishes idle, loading, ready, and error; callers resolve missing-form handling only after successful initialization.
- New files follow the existing schema/types/constants/store/service/hook/test layers. Builder buttons, Cancel, respondent routes, and submission UI retain their later-phase checkpoints.

### Phase 3 builder actions — implemented

- Add a prop-driven FormBasicActions section beneath the data-flow panel with Cancel followed by Create form. The feature entry obtains persistence actions through useFormBasicSavedForms and draft actions through useFormBasic.
- Cancel checks whether settings differ from their defaults or questions exist, asks for confirmation when needed, resets draft settings/questions through the service/store boundary, and navigates to `/` through the App Router. Saved records remain independently owned.
- Creation passes a snapshot of settings/questions into the persistence service. Show an accessible, focusable error summary on validation/storage failure, preserving draft and preview answers. Expose storage initialization errors and allow retry through Create form.
- Guard in-flight creation in the UI, disable Cancel/Create during creation, and keep Create disabled for an unchanged successfully created definition. Editing that definition enables creation of a new snapshot. Keep the most recently created link visible while editing.
- On persisted success, show confirmation with saved title, Open form, Copy link, and a read-only selectable absolute URL for `/forms/<formId>`. Clipboard failure focuses/selects the URL and gives manual-copy feedback. The respondent route retains Phase 4 scope.
- Use existing feature styling with a secondary Cancel style, responsive action layout, and visible focus/disabled states. Record a footer distinguishing draft lifetime from saved form persistence.

### Phase 4 respondent route — implemented

- Add `/forms/[formId]/page.tsx` as a thin Server Component awaiting its Promise-based route params and composing the public `form-basic/respondent` client entry.
- A route-specific hook composes the existing saved-data hook and resolves the requested ID through the initialized service. Gate the first render for each form ID on completion of that lookup, including client navigation with previously cached data, before showing unavailable-form feedback.
- Render the saved snapshot with all four existing field types by reusing FormBasicPreviewField. Preserve question order, placeholders, required indicators, accessible labels, display-title fallback, and blank-button fallback.
- Key the respondent form by saved form ID so switching forms resets temporary answers even when question IDs overlap. Ordinary saved-data refreshes preserve field-local answers. Respondent answers remain local for this phase.
- Show loading, unavailable-form, and storage-error feedback. Offer retry on storage failure and keep a previously valid visible form mounted during a refresh failure to preserve entered answers.
- The saved submit button applies native required/email constraints. Phase 5 extends this route with service-validated response persistence and confirmation after successful storage.
- Use the existing scoped light theme in a responsive single-column respondent layout. Existing builder/preview behavior and saved definitions retain their ownership.

### Phase 5 response submission — implemented

- Add submitResponse to the saved-data service and expose it through the existing saved-data hooks into a callback prop on FormBasicRespondentForm. Components retain the prop-driven boundary.
- Load the persisted definition before validating submitted answers. Reusable answer schemas require strings keyed by configured question IDs, reject unknown IDs, enforce required/nonempty values, use the installed Zod HTML5 email pattern for browser-compatible email checks, and validate finite HTML-style numeric strings for Phone Number. Optional missing answers become empty strings. Stored values preserve their text, including phone leading zeros. Required text follows native nonempty-string semantics.
- Generate response ID and UTC submission time inside the service, then reuse the existing parent-checked, persist-before-append response action. Identical in-flight submissions share one operation. Independent submissions preserve prior records and form isolation.
- Collect answers from enabled native controls before disabling the fieldset. Guard repeated submit events while pending, show a submitting state, and preserve answers with a focused accessible error summary after validation/storage failure. Keep the form mounted through storage errors; retry uses the same entered answers.
- Post-submission interaction decision for this implementation: after storage succeeds, replace the input form with a focused Response submitted confirmation stating that the response was saved in this browser. A fresh visit may submit another response. Success closes the current attempt and prevents accidental repeat writes.
- Builder preview keeps its existing local validation behavior. It creates zero response records. Response browsing/management UI remains outside this task.

### FB-004 — Created-form console logging

- User request on 2026-11-18 IST: log all created form data in the feature entry `index.tsx`.
- Subscribe to `forms` through the existing saved-data hook and log the complete saved-form collection in an effect on mount and collection changes, including localStorage restoration. Each record includes ID, creation time, settings, and questions.
- Record implementation and checks in the active plan before final Phase 6 acceptance.

### FB-005 — Response console logging

- User request on 2026-11-18 IST: log all form responses in `index.tsx`.
- Subscribe to `responses` through the existing saved-data hook and log all response records on mount and collection changes, including restored records. Records contain response ID, form ID, submission time, and answers keyed by question ID.
