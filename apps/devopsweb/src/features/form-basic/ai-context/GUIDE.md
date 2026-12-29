# Understanding form-basic

For the current screen files, route map, and read/write flow, use the
[feature guide](../README.md). The sections below describe the earlier foundation;
the feature entry now passes props through FormBuilderScreen before the existing
settings, preview, question, and action components.

## Data flow test panel

`FormBasicDataFlowTest` receives raw settings and questions as props from the
entry's existing `useFormBasic` subscription. It renders formatted JSON below the
builder without adding state or mutations. Configuration edits update the panel
reactively; preview answers remain inside their field components.

## Question editor extension (Phase 3)

The entry now composes `FormBasicQuestionPanel` below Settings. It passes questions
and callbacks from `useFormBasic`; each `FormBasicQuestionSelector` renders one
question as a labeled fieldset. Add appends a default question, editors emit
updates by stable ID, and Delete asks for native confirmation before removal.
The panel restores focus to Add Field after deletion.

Question reads follow `entry -> hook -> store selector`. Question writes follow
`component -> hook-exposed service method -> store action -> subscribed UI`.
`formBasicService` validates updates and delegates through `getState()`; the store
owns immutable changes. Existing form settings retain their direct store action
flow described below. Question components have no store/service imports.

Questions stay in memory and reset on full reload. Required applies to preview
controls, while editor inputs remain optional. See the [checkpoint plan](QUESTION-PANEL-PLAN.md).

## Live preview extension (Phase 4)

The entry passes the subscribed questions into `FormBasicPreview`, which maps them
in order to `FormBasicPreviewField`. Fields use local controlled string answers,
with React keys combining question ID and type. Ordinary settings edits preserve
answers; changing a type or deleting the question unmounts that answer state.

The preview is a semantic form using native required and email constraints.
The submit handler prevents navigation and calls `reportValidity()` before showing
validation-only feedback. Answer edits, invalid attempts, or question configuration
changes clear that feedback. No responses are saved or transmitted. Number inputs
remain subject to browser phone-format limitations.

Open `/form-basic` to edit a form title and see its preview update immediately.
The title lives in one Zustand store. Components receive values and callbacks
through props; the hook connects the UI to that store.

## 1. Page and component structure

```mermaid
flowchart TD
    Route["/form-basic · page.tsx"] --> Entry["FormBasicFeature · index.tsx"]
    Entry --> Hook["useFormBasic()"]
    Hook --> Selectors["Zustand selectors"]
    Selectors --> Store["useFormBasicStore"]
    Hook --> Helper["getFormBasicDisplayTitle(title)"]
    Entry -->|"title + onTitleChange"| Settings["FormBasicSettings"]
    Entry -->|"displayTitle"| Preview["FormBasicPreview"]
```

Arrows above show composition and dependencies. The route mounts the feature.
The feature calls the hook and passes its results to both components. Settings
renders the editable title; preview renders the derived heading.

The route stays a Server Component. The feature entry declares `use client`,
so its imported components, hook, and store belong to the client boundary.

## 2. What happens when you type?

```mermaid
sequenceDiagram
    actor User
    participant Settings as FormBasicSettings
    participant Entry as FormBasicFeature
    participant Hook as useFormBasic
    participant Store as useFormBasicStore
    participant Preview as FormBasicPreview
    User->>Settings: Type Contact us
    Settings->>Entry: onTitleChange("Contact us")
    Note over Entry,Hook: Callback is updateTitle exposed by the hook
    Entry->>Store: updateTitle("Contact us")
    Store->>Store: Replace settings immutably
    Store-->>Hook: Title subscription detects a change
    Hook->>Hook: Derive displayTitle from title
    Hook-->>Entry: Updated title and displayTitle on render
    Entry-->>Settings: title = "Contact us"
    Entry-->>Preview: title = "Contact us"
```

The callback passed to Settings is the store action selected by the hook.
The hook does not add a forwarding wrapper. React rerenders the feature when
the selected title changes, then supplies updated props to the components.

Example: clearing the input stores an empty string, while the helper returns
`Untitled form` for the preview. Typing spaces preserves those spaces in the input
and also shows the fallback heading. The display helper never changes stored input.

## 3. File responsibility guide

| File                                                  | Responsibility                                 | Change it when…                             |
| ----------------------------------------------------- | ---------------------------------------------- | ------------------------------------------- |
| [Route](../../../app/form-basic/page.tsx)             | Mount the feature                              | Route composition changes                   |
| [Feature entry](../index.tsx)                         | Call the hook and compose UI                   | Connecting another component                |
| [Settings](../components/FormBasicSettings.tsx)       | Render input and emit edits                    | Changing the editing UI                     |
| [Preview](../components/FormBasicPreview.tsx)         | Render preview props                           | Changing preview presentation               |
| [Hook](../hooks/useFormBasic.ts)                      | Subscribe and expose UI data/actions           | Connecting another state value or action    |
| [Store](../store/form-basic.store.ts)                 | Own settings and immutable updates             | Adding shared client state                  |
| [Types](../types/form-basic.types.ts)                 | Settings, store, and prop contracts            | Changing an action or component interface   |
| [Schema](../schemas/form-basic.schema.ts)             | Define the runtime settings shape              | Adding data constraints or boundary parsing |
| [Constants](../constants/form-basic.constants.ts)     | Initial and fallback titles                    | Changing reused defaults                    |
| [Utils](../utils/form-basic.utils.ts)                 | Pure display-title transformation              | Adding a reusable pure transformation       |
| [Test](../tests/FormBasicFeature.test.tsx)            | Verify visible edits and immutable snapshots   | Adding observable behavior                  |
| [Question service](../services/form-basic.service.ts) | Validate updates and delegate question actions | Changing question action rules              |

Schemas supply inferred TypeScript types and validate question updates through the
service facade. No external data is loaded; settings actions retain their existing
typed direct-store flow.

## 4. State and lifetime

```mermaid
flowchart LR
    Default["DEFAULT_FORM_BASIC_TITLE"] --> Store["settings.title · Zustand memory"]
    Store --> Raw["Settings input: original text"]
    Store --> Helper["trim or fallback"]
    Helper --> Preview["Preview heading"]
```

- `settings.title` is the source of truth; preview text is derived, not stored twice.
- `updateTitle` creates a new settings object and leaves earlier snapshots unchanged.
- Client navigation retains the module-level store while the same runtime remains active.
- Full reload starts again with the default title. There is no database, local storage,
  saved draft, or published form in this foundation.
- Components do not import stores, services, or API clients.

## 5. Guide for adding the next interaction

1. Define one user action and expected result in the
   [contract](form-basic-contract.md).
2. Decide state ownership: temporary UI state stays local; shared builder state goes
   in the store; backend data needs an agreed server/cache owner.
3. Define the types/schema and any defaults. Add pure transformations to utils.
4. Add immutable store actions and expose new question actions through the service facade and hook, following `agents/feature.md`.
5. Pass the hook's values and callbacks through the entry to prop-driven components.
6. Verify visible behavior, failure behavior where relevant, and state preservation.
7. Update the progress tracker before starting another step.

Description and button title are already implemented. Plan any additional interaction
before extending the existing layers.

For domain workflows, use `component callback -> hook -> service -> store/API`.
A service owns decisions and coordinated operations; an API client owns transport.
Title editing uses `component callback -> hook-exposed store action` because it
is a direct state update. Question actions always use the service facade, including
simple edits. The API file remains empty because there is no backend.

## 6. Verification guide

Run from the repository root:

```sh
npm run test:run -- src/features/form-basic/tests
npm run typecheck
npx eslint src/features/form-basic src/app/form-basic
npx prettier --check src/features/form-basic src/app/form-basic
git diff --check
```

For a manual check, start the app with `npm run dev`, open `/form-basic`, edit the
title, clear it to see the fallback, and reload to see the default restored.
The four test files cover settings, immutable question actions, editor interactions,
and preview rendering/validation with answer lifetime. Browser layout, native validation
messages, keyboard focus styling, and reload reset require separate browser checks.

Manual acceptance sequence:

1. Open `/form-basic`, add two questions, and edit each setting independently.
2. Switch among all four types and verify the preview controls and placeholders.
3. Type an answer, edit its label and the form title, and verify the answer remains.
4. Change its type and verify only that answer clears.
5. Mark Email required: blank and malformed values must block preview completion;
   a valid address should show validation-only success without navigation.
6. Cancel deletion, then confirm deletion; verify the remaining card is preserved
   and focus returns to Add Field.
7. Check Tab/Shift+Tab, visible focus, narrow stacked layout, and long labels.
8. Reload and verify settings defaults, zero questions, and cleared answers.

## Builder completion extension — FB-003 Phase 3

The entry composes `FormBasicActions` from draft/persistence hook values. Create form validates and persists a definition snapshot, then shows saved link and copy controls. Cancel confirms draft disposal, delegates reset through the hook/service/store flow, and navigates home using `useRouter`. The component owns temporary operation/feedback/link state. Preview remains a separate validation form with local answers.

See the README builder completion section and [active creation plan](LOCAL-FORM-CREATION-PLAN.md) for the new flow, interaction checks, and pending respondent route/browser acceptance.

## Direct respondent extension — FB-003 Phase 4

`/forms/[formId]` awaits Promise-based route params and mounts the public `respondent.tsx` client entry keyed by the form ID. The route-specific hook initializes local lookup and exposes saved data and retry/error state. The entry composes loading/error/unavailable feedback and the prop-driven `FormBasicRespondentForm`.

Saved fields reuse `FormBasicPreviewField`, preserving accessible controls and native constraints. Answers remain local and reset between form IDs. A storage refresh failure keeps an already loaded valid form mounted. Phase 5 connects the button to service-validated local response persistence. See the active plan for build/HTTP evidence and pending browser acceptance.

## Response submission extension — FB-003 Phase 5

The respondent form collects local control values, applies native validation, and calls its hook-provided submission callback. The service reloads the saved definition, validates answers against question IDs/types/required flags, generates ID/time, and persists through the existing response action. Successful storage precedes confirmation. Identical in-flight requests share an operation.

During submission, controls are disabled and repeated events are guarded. Errors focus an accessible summary while keeping answers available for retry. Success replaces the form with a focused confirmation. Opening the form again permits another response. Builder preview validation stays independent of response creation. Final browser acceptance remains in Phase 6 of the active plan.
