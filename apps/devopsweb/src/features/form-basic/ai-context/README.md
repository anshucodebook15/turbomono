# Form basic

## Documentation map

Current route scaffold (2026-11-19): the builder is available at `/forms/new` and
`/form-basic`; public submission uses `/f/<publicId>` with the saved form ID as
`publicId`. `/forms`, `/forms/<formId>`, and `/forms/<formId>/edit` are dashboard
starter screens. The historical `/forms/<formId>` respondent references below
describe the earlier implementation; new share links use `/f/<id>`. See the
[refactor plan](../../../../context/forms-refactor-plan.md) for current scope.

For current screen organization, read the [feature guide](../README.md) and
[Forms refactor plan](../../../../context/forms-refactor-plan.md). The sections
below retain earlier implementation history.

Read the [contract](form-basic-contract.md) for required behavior, then the [active Local Form Creation and Response Collection plan](LOCAL-FORM-CREATION-PLAN.md) for checkpoints and the next task. Consult the [GUIDE](GUIDE.md) for code responsibilities and runtime flow.

- [Current screen map and data flow](../README.md): implemented screen organization.
- API boundary: no backend is configured; the existing transport baseline remains unused.
- Service flow: see the saved-data sections below and the current screen guide.
- [Project progress tracker](../../../../context/progress-tracker.md): project-wide change history.

Keep requirements in the contract, task status and detailed verification in the plan, and implementation explanations in the guide. Source paths below are relative to the feature root, one directory above this folder. Preserve historical records; do not treat prior test results as verification of later changes.

## Feature overview

Working foundation at `/form-basic`. Edit the title or optional description to update the preview immediately. Both settings use matching tagged inputs; the description appears below the preview title.
Builder draft state is memory only and is lost on full reload. The Phase 2 saved-data layer persists explicitly created snapshots and responses in localStorage.

The Data flow test panel below the builder shows live JSON for raw settings and
questions, including stable IDs. Use the editor to inspect configuration changes;
respondent answers remain local to the preview and do not appear in this panel.

Button title controls the preview button text, defaulting to Submit for blank input. The button validates preview answers locally; it never saves or sends them.

The Questions panel below Settings provides Add Field and editable question cards.
Each card has a label, placeholder, four-type selector (Short Text, Long Text,
Phone Number, Email), Required checkbox, and confirmed Delete action. Cancelling
deletion preserves the card; deleting returns focus to Add Field. Questions use
stable IDs, immutable updates, and the hook/service action flow. The preview renders
all four types with native required/email validation. Answers are local to field
components keyed by question ID/type: ordinary edits preserve them, while type changes
and deletion clear the affected answer. Blank labels use a numbered fallback.
See [the checkpoint plan](QUESTION-PANEL-PLAN.md).

Read the [flow diagrams and development guide](GUIDE.md) for the complete title-edit
flow, file responsibilities, state lifetime, and instructions for the next step.

- `index.tsx`: hook connection and component composition.
- The entry logs the complete created-form collection as `Form basic created forms` on mount and collection changes, including restored saved records.
- It logs the complete response collection as `Form basic responses`, including response/form IDs, submission times, and answers, on mount and collection changes.
- `components/`: prop-driven settings and preview.
- `hooks/useFormBasic.ts`: UI boundary and reactive selectors.
- `store/form-basic.store.ts`: shared settings and immutable updates.
- `types/`: schema-derived settings and component contracts.
- `schemas/`: runtime settings contract for future external boundaries.
- `constants/`: initial title and display fallback.
- `utils/`: pure display title transformation.
- `tests/`: settings/question/preview regressions, creation schemas, and saved-data service/hook persistence behavior.
- `services/`: question action facade; existing settings retain their direct action flow.
- `api/`: empty transport baseline; no backend is configured.

Contract: [form-basic-contract.md](form-basic-contract.md). Follow `agents/feature.md` and
`agents/rules.md`. Plan one interaction at a time, verify it, and update the tracker.

## Local creation foundation — FB-003

Local creation, builder actions, respondent rendering, and response collection are implemented through Phase 5. The [question-panel plan](QUESTION-PANEL-PLAN.md) retains previous checkpoint history. Phase 1 establishes schemas and action types. Confirmed Cancel returns to `/`; links use the browser profile holding the saved form. Phase 2 implements persistence services/subscriptions, Phase 3 connects builder actions, Phase 4 renders `/forms/<formId>`, and Phase 5 validates/saves respondent submissions. Final Phase 6 acceptance remains pending.

### Saved data flow

- `store/form-basic-saved-forms.store.ts` owns saved `forms`, `responses`, `storageStatus`, and `storageError` with immutable actions, separate from the existing builder store.
- `services/form-basic-saved-forms.service.ts` validates and reloads storage before lookup/write, creates independent form snapshots with action-time IDs/timestamps, and persists before adding records to the store. Identical in-flight creation requests share one promise. A later deliberate creation produces a new ID.
- `hooks/useFormBasicSavedForms.ts` subscribes through selectors and exposes `initializeStorage`, `createForm`, `getForm`, `submitResponse`, and low-level `saveResponse`. Mounting initializes storage. Storage events refresh external changes and clear events; cleanup removes the listener. Failed refreshes surface through `storageError`; `initializeStorage` retries.
- Each `form-basic:local:form:<id>` or `form-basic:local:response:<id>` key contains `{ version: 1, kind, data }`. Independent keys preserve distinct-ID writes across tabs. Identical response-ID retries are idempotent; conflicting reuse is rejected when observed. Low-level response persistence validates the record shape and parent form. Phase 5 applies required/email rules to respondent input before saving.
- Read flow is UI -> saved-data hook -> store selectors. Write flow is UI -> hook-exposed service -> validate/read localStorage -> persist record -> immutable store action -> subscribed UI. Browser storage is accessed inside operations, and initial status is `idle` until mounting initializes it.
- Failed restoration preserves the last valid in-memory snapshot and affected storage records. Status `error` distinguishes storage failure from an absent form. Correct the storage issue and retry initialization. Unrelated localStorage keys are preserved.

### Builder completion controls — Phase 3

`index.tsx` calls `useFormBasic` for draft data/actions and `useFormBasicSavedForms` for persistence. It passes configuration, status, and callbacks into the prop-driven `components/FormBasicActions.tsx` beneath the data-flow panel.

Cancel asks for confirmation when settings differ from defaults or questions exist. Confirmation calls `useFormBasic.cancelDraft` -> `formBasicService.cancelDraft` -> immutable draft-store reset, then the entry navigates to `/` with the App Router. The initial unchanged draft returns home directly.

Create form sends the draft snapshot to the persistence service. Validation/storage failures preserve draft and preview answers and focus an accessible error summary. Creation disables both action buttons while pending. Persisted success displays the saved title, Open form, Copy link, and a selectable absolute URL. An unchanged successfully created definition keeps Create disabled; later edits enable another independent snapshot. The saved link remains visible while editing.

Clipboard denial/unavailability selects the read-only Form link input and displays manual-copy feedback. Link targets use `/forms/<formId>` with encoded IDs. The respondent route is the Phase 4 deliverable. Browser acceptance and production build remain tracked in the plan.

### Direct respondent route — Phase 4

`src/app/forms/[formId]/page.tsx` awaits the Next.js route params and mounts the public `respondent.tsx` client entry keyed by form ID. The route passes only the ID across the client boundary. Saved definitions load from browser storage after mounting.

`hooks/useFormBasicSavedForm.ts` composes the saved-data hook, performs initialized lookup, and gates initial loading for the requested ID even when the shared store already has cached data. Missing forms display an unavailable message after lookup succeeds. Storage failures show the service error and Retry loading form. A previously loaded valid form stays mounted through refresh errors and retries, preserving answers.

`components/FormBasicRespondentForm.tsx` receives the saved definition as a prop. It displays title/description and reuses `FormBasicPreviewField` for text, textarea, number, and email controls in saved order. Field answers remain local and are keyed by question ID/type. Form-ID keys reset answers during navigation between forms. Whitespace-only display values use existing title/question/button fallbacks.

The saved button applies native required/email constraints and prevents page navigation. Phase 5 connects response persistence through its callback prop. Production build and direct-route HTTP checks pass; browser layout/navigation/reload acceptance remains pending in the active plan.

### Response collection — Phase 5

Submit flow is respondent form -> hook-exposed `submitResponse` -> persisted form lookup -> answer schema -> generated response ID/time -> existing `saveResponse` -> localStorage write -> immutable response-store append -> focused confirmation.

`createFormBasicAnswersSchema` validates strings against the saved question IDs, rejects unknown answer keys, checks required nonempty values, uses Zod's HTML5 email pattern, and validates finite numeric strings for the current Phone Number control. Missing optional answers become empty strings. Text values are preserved. Native HTML constraints remain the first UI check, and the service independently validates callers.

The form collects answers before disabling its fields. Pending guards prevent repeated submit events, and the service coalesces equivalent in-flight requests. Errors focus an accessible summary while preserving inputs for retry. Successful persistence replaces the form with Response submitted and a local-save confirmation. A fresh visit starts another response. Stored responses remain scoped by form ID and survive reload. Builder preview attempts retain their independent local validation flow.
