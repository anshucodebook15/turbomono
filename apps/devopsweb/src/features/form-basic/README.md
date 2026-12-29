# Form basic

Build a form at `/forms/new` or `/form-basic`, preview it, and save an independent
snapshot in this browser. Created forms open at `/f/<publicId>`; public IDs
currently equal saved form IDs. Submitted responses are saved in the same browser
profile. Draft edits reset on full reload; saved forms and responses survive it.

## Screen map

| Route                       | Entry or screen                                       | Purpose                                                    |
| --------------------------- | ----------------------------------------------------- | ---------------------------------------------------------- |
| `/forms`                    | `screens/FormsListScreen.tsx`                         | Saved-forms table                                          |
| `/forms/new`, `/form-basic` | `index.tsx` → `screens/FormBuilderScreen.tsx`         | Existing editor, preview, and creation controls            |
| `/forms/[formId]`           | `screens/FormResponsesScreen.tsx`                     | Responses starter screen and Edit link                     |
| `/forms/[formId]/edit`      | `screens/FormEditScreen.tsx`                          | Edit starter screen                                        |
| `/f/[publicId]`             | `respondent.tsx` → `screens/FormSubmissionScreen.tsx` | Public form, loading, error/retry, and missing-form states |

The four management routes share `components/FormBasicDashboard.tsx` through
`src/app/(dashboard)/layout.tsx`. Public submission and the legacy
`/form-basic` builder have no dashboard sidebar. Old `/forms/<id>` submission
links now open the Responses starter screen.

Basic saved-form listing is implemented. Managing responses and editing saved
forms remain deferred.
Screen organization is implemented through Checkpoint 2.3; final build and browser
acceptance remain tracked in Checkpoint 2.4.

## How data reaches a screen

The builder entry calls `useFormBasic` for draft settings/questions and
`useFormBasicSavedForms` for saved records and storage status. Hook selectors
subscribe to stores. The entry passes values and callbacks into
`FormBuilderScreen`, which arranges the existing prop-driven components.

The public entry calls `useFormBasicSavedForm(formId)` and passes its form,
loading state, errors, retry action, and submit action to `FormSubmissionScreen`.
The route retains the entry's form-ID key; the screen retains the respondent
form's key so switching forms resets the right answers.

Read flow for builder/submission: store subscription → hook → feature entry → screen → component.

The list screen is a client container: saved-forms store selector →
useFormBasicSavedForms → FormsListScreen → FormBasicTableList props. The existing
hook restores storage on mount and refreshes it after storage events. No duplicate
list state, backend, or new storage format is introduced.

## How actions update data

Question actions follow component callback → hook-exposed service → immutable
store action → subscribed UI. Existing settings actions retain their documented
direct hook-to-store flow. The builder entry owns navigation and existing logging
effects; screens do not import stores, services, or API functions.

Creation and submission follow component callback → hook-exposed persistence
service → validation and localStorage write → immutable saved-data store update.
Storage errors preserve recoverable UI state. Preview validation saves no response.

Input, preview answers, confirmation, pending state, and feedback remain in their
existing child components. CSS stays imported by the two client entries.
Screen prop contracts live in `types/form-basic.types.ts`. Routes remain thin
Server Components; interactive entries establish the client boundaries.

## Working documents

Phase 3 is implemented through Checkpoint 3.3. The table in
`components/FormBasicTableList.tsx` receives saved records from the list screen's
existing hook subscription, preserving store order. Columns show Form ID, linked
Title, Description, Button title, Questions count, and Created (IST). Blank
descriptions show an em dash; blank button text uses Submit. Types use
`FormBasicTableListProps` in the existing types file. There is no separate list
entry file.

The screen shows Loading saved forms during initial restoration and Refreshing
saved forms when cached rows already exist. Empty feedback appears only after
successful restoration with no forms. Storage failures show an alert and Retry
loading forms, which calls the existing hook-exposed initialization action.
Failures retain cached rows and identify them as the last successfully loaded
forms. The screen derives feedback from the hook without duplicating forms or
errors in local state.

The table is displayed only when rows exist. Its labeled horizontal scroll region
can receive keyboard focus; links, Create Form, and Retry have visible focus
styles. Long IDs, titles, descriptions, and button labels wrap within table cells.
Final behavior/build/browser acceptance remains in 3.4. Records remain local to
the same site and browser profile.

- [Feature contract](ai-context/form-basic-contract.md): required behavior and preserved exceptions.
- [Forms refactor plan](../../../context/forms-refactor-plan.md): current checkpoints and verification.
- [Feature context](ai-context/README.md): saved-data details and earlier implementation history.
