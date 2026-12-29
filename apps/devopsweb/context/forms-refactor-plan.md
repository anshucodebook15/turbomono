# Forms refactor plan

Description: Plan a clear route structure for Forms screens before refactoring
their functionality code. Start by mapping each screen to its URL and intended
route file, separating dashboard screens from public submission.
Phase 2 plans how to organize the existing `form-basic` screens and supporting files.
Phase 3 plans a basic table of saved forms on the All Forms screen.

Status: Phases 1 and 2 are Ready for verification. Checkpoints 2.1–2.3 are implemented; final verification in 2.4 remains pending. Keyboard/focus and narrow-layout acceptance remain pending for Phase 1.
Updated: 2026-11-19.
Current checkpoint: 3.4 — Final saved-list verification and testing.

## Scope and decisions

Scope: Implement route files and dashboard layout for Checkpoints 1.1–1.2.
Reuse existing creation/submission code; All Forms, Responses, and Edit initially
show starter screens. Keep `/form-basic`. New public links use `/f/<id>` with
`publicId` equal to the saved form ID. `/forms/<id>` becomes the Responses screen.
Storage, listing, response management, and saved-form editing are unchanged/deferred.

Phase 2 scope: organize files within `src/features/form-basic/` and give each
screen a clear home in `screens/`. Keep the current URLs, appearance, actions,
and browser storage behavior. This update adds the plan only; file moves and
application changes will happen when Phase 2 is implemented.

Phase 3 scope: show every saved form from the existing `form-basic` saved-forms
store in a basic table at `/forms`. Use the existing storage restoration flow.
This update plans the feature; it does not implement the table.

Each phase ends with Verification & Testing before the next phase starts.
After completing each checkpoint, Codex fills its blue Remark with the outcome
and any limitations. Leave remarks blank until completion.

Use `src/app/`, the existing application root. Keep the shared root layout and
group management screens under `(dashboard)` and public submission under
`(public)`. Group folder names do not appear in URLs.

The Edit button belongs on Form Responses and targets the Edit Form route. The
share-link copy control also belongs on Form Responses and points to the Public
Submission route.

## Phase 1 — Map the screens to routes

Goal: Give every Forms screen one clear route and document the intended route
hierarchy before implementation.

### Checkpoint 1.1 — Define the screen-to-route map

- [x] Record All Forms at `/forms` to list forms and open a selected form.
- [x] Record Create Form at `/forms/new` to build questions, configure settings, preview, and save.
- [x] Record Form Responses at `/forms/[formId]` to view responses, copy the public link, edit, and delete.
- [x] Record Public Submission at `/f/[publicId]` for visitors to complete and submit a form.
- [x] Record Edit Form at `/forms/[formId]/edit` to reuse the builder with existing form data.

Target mapping:

| Screen            | Route                  | Purpose                                                |
| ----------------- | ---------------------- | ------------------------------------------------------ |
| All Forms         | `/forms`               | List forms and open a selected form                    |
| Create Form       | `/forms/new`           | Build questions, configure settings, preview, and save |
| Form Responses    | `/forms/[formId]`      | View responses, copy the public link, edit, and delete |
| Public Submission | `/f/[publicId]`        | Let visitors complete and submit the form              |
| Edit Form         | `/forms/[formId]/edit` | Reuse the builder with existing form data              |

Acceptance: Each of the five screens has one clear URL and purpose.

<span style="color: blue;">Remark: Implemented 2026-11-19 after the scope changed from documentation to route creation. All five URLs now have page files. Create reuses the builder; Public Submission reuses the respondent. All Forms, Responses, and Edit have labeled starter screens; their functionality remains deferred. Full Phase 1 verification remains pending.</span>

### Checkpoint 1.2 — Map screens to route files and layouts

- [x] Assign the four management screens to the `(dashboard)/forms` route tree.
- [x] Assign the shared admin sidebar and dashboard shell to `(dashboard)/layout.tsx`.
- [x] Assign Public Submission to `(public)/f/[publicId]/page.tsx`, outside the dashboard layout.
- [x] Map each screen to one `page.tsx`, retaining the shared `src/app/layout.tsx`.

| Screen            | Route file                                         | Layouts          |
| ----------------- | -------------------------------------------------- | ---------------- |
| All Forms         | `src/app/(dashboard)/forms/page.tsx`               | Root → dashboard |
| Create Form       | `src/app/(dashboard)/forms/new/page.tsx`           | Root → dashboard |
| Form Responses    | `src/app/(dashboard)/forms/[formId]/page.tsx`      | Root → dashboard |
| Edit Form         | `src/app/(dashboard)/forms/[formId]/edit/page.tsx` | Root → dashboard |
| Public Submission | `src/app/(public)/f/[publicId]/page.tsx`           | Root only        |

Root: `src/app/layout.tsx`. Dashboard: `src/app/(dashboard)/layout.tsx`
owns the shared admin sidebar and dashboard shell. No public group layout is planned.

Implemented route structure:

```text
src/app/
  layout.tsx
  (dashboard)/
    layout.tsx                 # Admin sidebar and dashboard layout
    forms/
      page.tsx                 # All Forms
      new/
        page.tsx               # Create Form
      [formId]/
        page.tsx               # Responses and share link
        edit/
          page.tsx             # Edit Form
  (public)/
    f/
      [publicId]/
        page.tsx               # Public Submission
```

Acceptance: Every screen has a route-file location and the correct layout group.

<span style="color: blue;">Remark: Implemented 2026-11-19. Created the dashboard layout/sidebar and grouped page files; moved public respondent composition to /f/[publicId] outside the dashboard. Kept the shared root layout and /form-basic. Generated public links now use /f/&lt;saved-id&gt;. Storage records are unchanged. Full Phase 1 verification remains pending.</span>

### Checkpoint 1.3 — Record navigation ownership and mapping decisions

- [x] Document All Forms → Create Form and All Forms → Form Responses navigation targets.
- [x] Document Form Responses → Edit Form and the public share-link target.
- [x] Identify existing `/form-basic` and `/forms/[formId]` usage and record their differences from this target map without changing them.
- [x] Record open decisions for legacy URLs and the relationship between `formId` and `publicId` for a future implementation phase.

| Source/control                    | Destination            | Current implementation                                      |
| --------------------------------- | ---------------------- | ----------------------------------------------------------- |
| All Forms → Create Form           | `/forms/new`           | Create link and dashboard navigation exist                  |
| All Forms → selected form         | `/forms/<formId>`      | Target assigned; list and record links deferred             |
| Form Responses → Edit Form        | `/forms/<formId>/edit` | Link exists; edit screen is a starter                       |
| Form Responses → Copy public link | `/f/<publicId>`        | Ownership assigned; copy control deferred                   |
| Builder → Open form / Copy link   | `/f/<savedFormId>`     | Existing post-creation controls generate the new public URL |
| Builder → Cancel                  | `/`                    | Existing confirmed-reset/navigation behavior retained       |

Dynamic IDs are URL-encoded when constructing links.

Legacy URLs and ID decisions:

- `/form-basic` still renders the original builder without the dashboard sidebar;
  `/forms/new` renders the same builder inside the dashboard. No redirect exists.
- `/forms/<formId>` formerly rendered submission. Checkpoints 1.1–1.2 reassigned
  it to the Responses starter screen; existing submission bookmarks now land
  there. No automatic forwarding or compatibility alias is implemented.
- `/f/<publicId>` passes `publicId` as the existing respondent's `formId`.
  Both IDs currently identify the same browser-local saved record. No separate
  public-ID field, publishing status, or storage migration exists.
- Open for future scope: whether to redirect `/form-basic`, how to help holders
  of old submission bookmarks, and whether public IDs should become distinct.
  Separate public IDs would require an explicit lookup and migration design.
- Saved forms and responses remain local to the browser profile. The new URL
  structure does not make those records available on another browser or device.

Acceptance: Navigation destinations, existing-route differences, and unresolved
legacy URL/public-ID decisions are documented.

<span style="color: blue;">Remark: Completed 2026-11-19. Inspected route entries, dashboard/starter links, builder cancellation, and generated share links. Recorded navigation ownership, implemented versus deferred controls, old URL behavior, and the current shared form/public ID. Legacy redirect/bookmark handling and separate public IDs remain future decisions. No application code changed in this checkpoint.</span>

### <u>Verification & Testing — Phase 1</u>

Run after Checkpoints 1.1–1.3, before marking Phase 1 Done.

#### Checkpoint 1.4 — Review the route map

- [x] Check the five screen names, URLs, and purposes against the supplied reference.
- [x] Check that the folder tree produces the documented URLs without route-group names or duplicate paths.
- [x] Check that dashboard and public layout ownership, Edit navigation, and share-link ownership are clear.
- [x] Check that implemented route scaffolding matches Checkpoints 1.1–1.2 and deferred screen functionality is clearly identified.
- [x] Check Markdown formatting and `git diff --check`; record actual results and limitations.
- [x] Run feature tests, TypeScript, changed-file ESLint, and production build.
- [x] Check browser Create/Edit navigation, generated public URL, public layout, submission, and reload.
- [ ] Finish browser keyboard/focus and narrow-layout acceptance with reliable browser controls.

Acceptance: The route structure matches the supplied reference. Run feature tests,
TypeScript, ESLint, formatting, diff, and production build checks. Browser route,
layout, navigation, and public submission acceptance remain explicit.

<span style="color: blue;">Remark: Verified 2026-11-19 10:41 IST. All 54 feature tests passed with one worker. Route types, TypeScript, changed-file ESLint/Prettier, diff checks, production build, and six HTTP route/layout checks passed. Chrome verified Create/Edit navigation and creating, opening, submitting, and reloading a local form at /f/&lt;id&gt; without the dashboard sidebar. Keyboard/focus and narrow-layout checks remain pending because native resize/shortcut actions did not reliably apply; Phase 1 is not marked Done. No application code changed during verification.</span>

| Check                                | Command/manual steps                                                                                                                       | Result                                                                                              | Date/time IST    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | ---------------- |
| Route map                            | Compare reference, page files, layouts, and generated build route table                                                                    | Passed; no duplicate/group URL paths                                                                | 2026-11-19 10:41 |
| Feature tests                        | `node node_modules/vitest/vitest.mjs run src/features/form-basic/tests --maxWorkers=1 --silent`                                            | 10 files, 54 tests passed                                                                           | 2026-11-19 10:41 |
| Route types and TypeScript           | `node node_modules/next/dist/bin/next typegen`; `node node_modules/typescript/bin/tsc --noEmit`                                            | Passed                                                                                              | 2026-11-19 10:41 |
| ESLint                               | `node node_modules/eslint/bin/eslint.js` on both route groups, dashboard/route-screen entries, FormBasicActions, and FormBasicFeature test | Passed                                                                                              | 2026-11-19 10:41 |
| Formatting and diff                  | Installed Prettier `--check` on changed code/docs; `git diff --check`                                                                      | Passed                                                                                              | 2026-11-19 10:41 |
| Production build                     | `node node_modules/next/dist/bin/next build`                                                                                               | Passed; all five target routes listed                                                               | 2026-11-19 10:41 |
| HTTP routes/layouts                  | GET `/forms`, `/forms/new`, `/forms/demo`, `/forms/demo/edit`, `/f/missing-verification-id`, `/form-basic` on local production server      | All 200 with expected content/sidebar placement; public HTTP check covers server loading shell only | 2026-11-19 10:41 |
| Chrome flow                          | All Forms → Create; save Route verification demo; open generated `/f/<id>`; submit test answer; reload; Responses → Edit                   | Passed; public has no dashboard sidebar; saved form restored after reload                           | 2026-11-19 10:41 |
| Keyboard/focus and responsive layout | Native resize and DevTools shortcut attempts                                                                                               | Not verified; actions did not reliably change the viewport/focus                                    | 2026-11-19 10:41 |

Commands used the installed Node runtime at
`C:/Users/DELL/AppData/Local/nvm/v24.14.0/node.exe`. The existing
`vite-tsconfig-paths` deprecation notice remains. Browser checks used the
[computer-use skill](C:/Users/DELL/.codex/plugins/cache/openai-bundled/computer-use/26.1111.21308/skills/computer-use/SKILL.md)
through native Chrome controls because the browser access host was unavailable.
A test-only form named `Route verification demo` and one response remain in
Chrome storage for `http://localhost:3107`; existing records were not removed.

## Phase 2 — Organize the form-basic feature files

Status: Ready for verification. Checkpoints 2.1–2.3 are implemented. The user explicitly
requested Checkpoint 2.2 on 2026-11-19 while Phase 1 verification remains pending.
That earlier verification remains open; it is not treated as complete.

Goal: Make it easy to find the code for each screen and understand what it does.
Keep the feature folder named `form-basic`; follow [rules.md](../agents/rules.md)
for naming and [feature.md](../agents/feature.md) for the layers and data flow.

### Checkpoint 2.1 — Agree where each screen belongs

- [x] Review `index.tsx`, `respondent.tsx`, `dashboard.tsx`, and `route-screen.tsx` and identify which screen or shared layout each part renders.
- [x] Record the file moves and import changes before moving code. Update the existing feature contract to state that this is an organization change with the same behavior.
- [x] Use the screen names below. Match each component name to its filename, using PascalCase as required by `rules.md`.

Planned structure:

```text
src/features/form-basic/
  screens/
    FormsListScreen.tsx          # All Forms starter screen
    FormBuilderScreen.tsx        # Existing create-form editor and preview
    FormResponsesScreen.tsx      # Responses starter screen
    FormEditScreen.tsx           # Edit starter screen
    FormSubmissionScreen.tsx     # Public form, loading, errors, and confirmation
  components/
    FormBasicDashboard.tsx       # Shared dashboard sidebar and page shell
    ...                         # Existing settings, questions, preview, and controls
  hooks/
  services/
  store/
  types/
  tests/
  index.tsx                     # Builder entry and connection to hooks
  respondent.tsx                # Public submission entry and connection to hooks
```

The tree shows the files involved in this phase; other existing feature files
remain in place. `screens` is a lowercase folder. Screen files use PascalCase,
such as `FormsListScreen.tsx`, following the component naming rule. Keep the
existing feature entries and documented naming exceptions unless a move is
explicitly listed here.

| Screen file                | Used by                        | Responsibility                                       |
| -------------------------- | ------------------------------ | ---------------------------------------------------- |
| `FormsListScreen.tsx`      | `/forms`                       | Show the existing All Forms starter content          |
| `FormBuilderScreen.tsx`    | `/forms/new` and `/form-basic` | Arrange settings, questions, preview, and actions    |
| `FormResponsesScreen.tsx`  | `/forms/[formId]`              | Show the existing Responses starter and Edit link    |
| `FormEditScreen.tsx`       | `/forms/[formId]/edit`         | Show the existing Edit starter and form ID           |
| `FormSubmissionScreen.tsx` | `/f/[publicId]`                | Arrange the public form and its loading/error states |

Acceptance: Each current screen has a named file and a clear purpose. Create
and Edit remain separate because the Edit route currently shows starter content.

#### Recorded file moves and connections

| Current location                     | Planned change                                                                                                                                                      | Imports to update                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `index.tsx`                          | Extract builder markup into `screens/FormBuilderScreen.tsx`; retain the named `FormBasicFeature` client entry.                                                      | Entry imports the screen; UI component imports move to the screen. `/forms/new`, `/form-basic`, and entry tests retain their imports. |
| `respondent.tsx`                     | Extract loading, errors/retry, missing-form, and form layout into `screens/FormSubmissionScreen.tsx`; retain the default `FormBasicRespondentFeature` client entry. | Entry imports the screen; screen imports `FormBasicRespondentForm`. Public route and entry tests retain their imports.                |
| `route-screen.tsx`, All Forms branch | Extract heading, starter text, and Create Form link into `screens/FormsListScreen.tsx`.                                                                             | `(dashboard)/forms/page.tsx` imports the List screen.                                                                                 |
| `route-screen.tsx`, Responses branch | Extract heading, form ID, starter text, and encoded Edit link into `screens/FormResponsesScreen.tsx`.                                                               | `(dashboard)/forms/[formId]/page.tsx` imports the Responses screen and passes `formId`.                                               |
| `route-screen.tsx`, Edit branch      | Extract heading, form ID, and starter text into `screens/FormEditScreen.tsx`.                                                                                       | `(dashboard)/forms/[formId]/edit/page.tsx` imports the Edit screen and passes `formId`.                                               |
| `dashboard.tsx`                      | Move sidebar and shell into `components/FormBasicDashboard.tsx`, retaining its name and `children` prop.                                                            | `(dashboard)/layout.tsx` imports the new component path.                                                                              |

Builder ownership: the entry keeps both existing hooks, router navigation, and
logging effects. The screen receives settings, questions, display values, storage
feedback, and action callbacks. Existing child components retain their input,
preview answers, confirmation, and creation feedback.

Submission ownership: the entry keeps `useFormBasicSavedForm(formId)` and supplies
the form, loading/error state, retry callback, and submit callback. The screen
preserves conditional rendering and the form-ID key on `FormBasicRespondentForm`.
That child keeps answers, submission progress, errors, and confirmation. Keep the
public route's entry key so changing forms resets the correct local state.

Keep scoped CSS imports in both client entries. Define screen props in
`types/form-basic.types.ts` using existing domain types and `import type`.
Starter screens and the dashboard remain usable from Server Component routes.
Function callbacks stay within the client entry's component tree, following the
installed Next.js Server and Client Components guide. Stores, services, schemas,
storage keys, and URLs stay unchanged.

Remove the two replaced root files only after their consumers are updated.
Keep other feature files and exports in place. Use direct relative imports within
the feature and configured `@/src/features/` imports from routes; screens must
not import their own feature entry.

<span style="color: blue;">Remark: Completed 2026-11-19. Reviewed the four current UI entry files, route/layout consumers, respondent state ownership, and entry test imports. Recorded each extraction or move, PascalCase names, prop/state ownership, and import changes. Updated the existing feature contract. Documentation review and `git diff --check` passed; application tests/build are N/A because no application files changed. Phase 1 verification and Checkpoints 2.2–2.4 remain pending.</span>

### Checkpoint 2.2 — Add the screens folder and organize the UI

- [x] Create `screens/` and its screen files as their existing UI is moved into them; do not add empty placeholders.
- [x] Move builder presentation from `index.tsx` into `FormBuilderScreen.tsx` and public submission presentation from `respondent.tsx` into `FormSubmissionScreen.tsx`.
- [x] Split the three starter screens in `route-screen.tsx` into the List, Responses, and Edit screen files, keeping their current text and links.
- [x] Move the dashboard shell from `dashboard.tsx` to `components/FormBasicDashboard.tsx` because it is shared layout rather than a screen.
- [x] Keep reusable UI pieces in `components/`. Pass data and callbacks into screens and components; keep hook connections in the feature entries, domain decisions in services, and shared state updates in stores.
- [x] Keep temporary input, confirmation, and feedback state with the UI that owns it. Preserve the existing documented direct settings-action flow.

Acceptance: Screens arrange the page UI, shared components remain reusable, and
the existing actions and state ownership are preserved. Listing forms, managing
responses, and editing saved forms remain deferred.

<span style="color: blue;">Remark: Implemented 2026-11-19. Extracted all five prop-driven screens and the shared dashboard component. Client entries retain hooks, logging, scoped CSS, and navigation; child components retain temporary state and form-ID keys. Screen props are defined in the existing types file. Kept dashboard.tsx as a re-export and route-screen.tsx as a dispatcher so current route imports work until Checkpoint 2.3. All 54 existing feature tests, TypeScript, changed-file ESLint, formatting, and diff checks passed. Final browser/build acceptance remains in 2.4.</span>

Implementation checks for 2.2 (2026-11-19):

- `node node_modules/vitest/vitest.mjs run src/features/form-basic/tests --maxWorkers=1 --silent`: 10 files, 54 tests passed.
- `node node_modules/typescript/bin/tsc --noEmit`: passed.
- Installed ESLint on the extracted screens, dashboard component, entries, forwarding files, and types: passed.
- Installed Prettier on changed code and documentation, plus `git diff --check`: passed.
- These checks used the installed Node runtime outside the sandbox because it was inaccessible inside the sandbox. The existing Vite tsconfig-paths deprecation notice remains. No new tests were needed for this extraction; existing entry tests exercise the moved builder and respondent UI. Build and browser checks remain pending in 2.4.

### Checkpoint 2.3 — Connect routes and update the working guide

- [x] Update route and layout imports to use the organized feature files. Keep route files thin and keep the existing Server and Client Component boundaries.
- [x] Preserve the existing builder and respondent entry exports used by routes and tests. Keep internal imports direct so feature files do not import their own entry point.
- [x] Remove `dashboard.tsx` and `route-screen.tsx` after their replacements are connected and all old imports are updated.
- [x] Update affected test imports and add or adjust behavior tests only where needed to cover the screen connections.
- [x] Update the feature README with the screen map and explain the read flow through hooks and the write flow through hook-exposed actions. Fix documentation links affected by this organization.
- [x] Add a linked progress-tracker entry after each meaningful implementation change.

Acceptance: Every existing URL opens the correct screen, imports point to the
new locations, and the working guide explains where to find each screen.

<span style="color: blue;">Remark: Implemented 2026-11-19. Management routes now import their named screens directly and the dashboard layout imports the shared shell. Removed both forwarding files after checking consumers. Existing builder/respondent exports and test imports remain valid, so no test import changes or new tests were needed. Updated the screen map, read/write flow, current guide links, and progress tracker. Route type generation, TypeScript, targeted ESLint, Prettier, and diff checks passed. Browser and build acceptance remain pending in 2.4.</span>

Implementation checks: `node node_modules/next/dist/bin/next typegen` and
`node node_modules/typescript/bin/tsc --noEmit` passed. Installed ESLint checked
the dashboard route group, screens, and dashboard component. Installed Prettier
formatted changed routes and documentation. Source search found no imports of
the deleted forwarding files. Reviewed route composition and preserved awaited
params/client entry keys; this is not a browser acceptance result. Existing
feature tests were not rerun for this route-import-only checkpoint; full
regression and browser checks remain in 2.4.

### <u>Verification & Testing — Phase 2</u>

#### Checkpoint 2.4 — Check that organization preserved behavior

- [ ] Review the file tree, component names, imports, and layer responsibilities against `rules.md` and `feature.md`.
- [ ] Run the relevant feature tests, TypeScript, ESLint, formatting, `git diff --check`, and a production build using `testing.md` commands. Record actual results and any unavailable checks.
- [ ] Check all five Forms routes and `/form-basic`, including dashboard sidebar placement and the public screen without that sidebar.
- [ ] Check builder editing, preview validation, cancellation, saved-form creation, and Open form / Copy link controls.
- [ ] Check public loading, missing-form and storage-error states, response validation, submission, and reload behavior. Confirm existing browser records still load.
- [ ] Check keyboard navigation, focus feedback, and narrow layouts. Confirm that draft lifetime and local answer state are preserved through the refactor.
- [ ] Review the final diff and documentation. Mark Phase 2 Done only when its required checks pass; keep pending checks explicit.

Acceptance: Files are easier to find, naming follows the project rules, and the
existing screens behave as they did before this phase.

<span style="color: blue;">Remark:</span>

## Phase 3 — List saved forms in a basic table

Status: Ready for verification. Checkpoints 3.1–3.3 are implemented; 3.4 remains pending. Earlier
browser verification remains open and is not treated as complete by this work.

Goal: Replace the All Forms starter message with a simple table so users can
see the forms they have already created in this browser.

### Checkpoint 3.1 — Define the table and its data source

- [x] Update the existing feature contract with the list behavior and acceptance requirements before implementing it.
- [x] Define `useFormBasicSavedFormsStore.forms` as the list's source of truth, accessed through `useFormBasicSavedForms`. Do not create a second forms collection or include the unsaved builder draft.
- [x] Define one row for every saved form, using its stable ID as the row key and preserving the store's existing order. Rendering belongs to corrected Checkpoint 3.2.
- [x] Define the screen and table prop types in `types/form-basic.types.ts`, reusing the existing saved-form type.
- [x] Define the columns below. A Questions count summarizes the saved question array; this phase does not add a question-detail viewer.

| Column       | Saved value            | Display                                                                      |
| ------------ | ---------------------- | ---------------------------------------------------------------------------- |
| Form ID      | `id`                   | The saved form's identifier                                                  |
| Title        | `settings.title`       | A link to `/forms/<encoded formId>`                                          |
| Description  | `settings.description` | The saved description, or an em dash when blank                              |
| Button title | `settings.buttonTitle` | The saved text, with the existing Submit fallback when blank                 |
| Questions    | `questions.length`     | Number of saved questions                                                    |
| Created      | `createdAt`            | A readable date/time in Asia/Kolkata, labeled IST, using the saved timestamp |

Acceptance: The table describes all saved records using existing data. Title
links open the current Responses starter route. No status, publication date,
response count, or other values are invented.

<span style="color: blue;">Remark: Completed 2026-11-19. Updated the existing feature contract before adding FormsTableProps and FormsListScreenProps. Types reuse saved-form records, storage status, and the existing initialization action signature; the forms array is read-only to presentation code. Defined columns, display fallbacks, IST timestamps, stable keys, current store order, and loading/error/retry requirements. No runtime behavior changed; list subscription and table rendering remain in 3.2–3.3. TypeScript, targeted ESLint, Prettier, and diff checks passed. Behavior tests/build are N/A for this types-and-contract checkpoint; final acceptance remains in 3.4.</span>

### Checkpoint 3.2 — Add FormBasicTableList to FormsListScreen

- [x] Create `components/FormBasicTableList.tsx` with a matching `FormBasicTableList` component name. Build the basic table in this component using the six columns defined in 3.1, semantic table markup, stable row keys, and encoded title links.
- [x] Make `screens/FormsListScreen.tsx` the client container for this screen. Call `useFormBasicSavedForms` there to subscribe to saved forms, storage status/errors, and the existing initialization/retry action. Do not import stores, services, or API functions directly.
- [x] Render `FormBasicTableList` inside `FormsListScreen`, replacing the starter message. Pass the saved forms as props; the table component does not call hooks or access shared state directly.
- [x] Rename the existing `FormsTableProps` to `FormBasicTableListProps` in `types/form-basic.types.ts`, keeping its read-only saved-form array. Remove the unused planned `FormsListScreenProps` because the screen now reads data through its hook instead of receiving those props.
- [x] Keep `src/app/(dashboard)/forms/page.tsx` a thin Server Component that imports `FormsListScreen` directly. Preserve the dashboard layout and Create Form link. No `list.tsx`, `FormsListFeature`, or separate `FormsTable.tsx` is needed.
- [x] Use the existing hook's mount restoration and storage-event refresh behavior so saved records appear after reload and update when storage changes in another tab.

Read flow: saved-forms store selector → existing saved-data hook →
`FormsListScreen` → `FormBasicTableList` props → table rows.
Retry flow: screen event → hook-exposed
initialization service → restored store → updated table.

Acceptance: `FormsListScreen` displays `FormBasicTableList` with saved records
from the existing hook. The table owns presentation; the screen connects the
hook to the UI. No new entry file, storage format, backend, or list store is added.

Correction recorded 2026-11-19: the user requested this component-in-screen
structure instead of the previously planned `list.tsx` entry. This deliberately
changes the earlier prop-driven screen plan: the list screen is the hook boundary,
and `FormBasicTableList` remains prop-driven. Checkpoint 3.1's original type work
is retained as history; its type names will be aligned during 3.2.

<span style="color: blue;">Remark: Implemented 2026-11-19. Created FormBasicTableList with the six planned columns, stable IDs, encoded title links, display fallbacks, and readable IST timestamps. FormsListScreen is now a client container calling useFormBasicSavedForms and passing forms to the table. Renamed the table props and removed the unused screen props. The route still imports the screen directly; existing storage restoration/events are reused without store/service changes. The hook already subscribes to status/errors and exposes retry; visible feedback remains in 3.3. TypeScript, targeted ESLint, Prettier, and diff checks passed. Final behavior tests, build, and browser acceptance remain in 3.4.</span>

### Checkpoint 3.3 — Finish table feedback and layout

- [x] Keep the existing `FormBasicTableList` and its six columns from 3.2. Add no replacement table, entry file, or store. Read `storageStatus`, `storageError`, and `initializeStorage` from the screen's existing `useFormBasicSavedForms` call.
- [x] Retain the caption, column headers, encoded title links, and IST dates. Give the table a contained horizontal scroll region that can receive keyboard focus, with clear focus styles and wrapping for long content.
- [x] Show Loading saved forms while status is `idle` or `loading` with no rows; show Refreshing saved forms when cached rows are present. Keep those rows mounted during refresh.
- [x] For an empty list, show a clear message and retain the Create Form link to `/forms/new`.
- [x] Show the empty message only when storage status is `ready`, there are no forms, and there is no error. An initial or failed restoration must not show a successful empty message.
- [x] Show storage failures in an accessible alert with a Retry loading forms button. Call the hook's existing initialization action and handle its rejection through existing storage feedback; do not add a local copy of forms or error state.
- [x] Keep cached rows visible on storage failure and explain that these are the last successfully loaded forms. Keep table rows read-only apart from navigation.
- [x] Update the feature README with the screen's hook connection, `FormBasicTableList`, table columns, loading/error behavior, and browser-local storage limitation. Update the progress tracker after meaningful changes.

Acceptance: Users can distinguish loading, empty, populated, and failed storage
states and open a listed form with the keyboard. Existing saved records are
read without modification. Search, sorting, pagination, deletion, saved-form
editing, and response-management functionality remain outside this phase.

Implementation checks verify the changed files compile and follow project rules.
The complete behavior test matrix, production build, and browser acceptance
remain in final Checkpoint 3.4; earlier results do not verify this new feedback UI.

<span style="color: blue;">Remark: Implemented 2026-11-19 after updating the tasks to match the table from 3.2. FormsListScreen now renders loading/refresh, ready-empty, and storage-error feedback with hook-based retry, preserving cached rows. FormBasicTableList retains the six columns and adds a focusable, labeled horizontal scroll region, visible focus styles, fixed table layout, and long-content wrapping. Updated README, contract, and progress tracker. Existing 54 feature regression tests, TypeScript, targeted ESLint, Prettier, and diff checks passed. These existing tests do not cover the new list feedback matrix; dedicated list tests, production build, and browser acceptance remain pending in 3.4.</span>

Implementation checks (2026-11-19):

- `npm.cmd run typecheck`: passed.
- Installed ESLint on FormsListScreen and FormBasicTableList: passed.
- `node node_modules/vitest/vitest.mjs run src/features/form-basic/tests --maxWorkers=1 --silent`: 10 files, 54 tests passed.
- Installed Prettier on changed code/docs and `git diff --check`: passed.
- Existing Vite tsconfig-paths deprecation notice remains. Browser checks were not attempted in this checkpoint; earlier browser-tool limitations remain recorded.

### <u>Verification & Testing — Phase 3</u>

#### Checkpoint 3.4 — Verify the saved-forms list

- [ ] Test loading, successful empty restoration, and multiple saved forms with the expected columns, stable IDs, existing store order, and correctly encoded links.
- [ ] Test reactive list updates and restoration from existing persisted records. Confirm unsaved drafts do not appear and rendered rows do not mutate saved data.
- [ ] Test storage failure, retained rows during refresh failure, and successful retry. Check blank optional description/button-text display behavior.
- [ ] Run relevant feature tests, TypeScript, ESLint, formatting, `git diff --check`, and a production build using `agents/testing.md`. Record actual results and distinguish existing repository issues from new failures.
- [ ] In the browser, create a form, visit All Forms, open its Responses route, return to the list, and reload. Confirm all saved forms still appear and the dashboard layout remains intact.
- [ ] Verify cross-tab refresh, loading/error feedback where reproducible, keyboard navigation/focus, long content, and narrow-screen table scrolling. Keep unavailable browser checks explicit.
- [ ] Review the diff and documentation. Mark Phase 3 Done only after required acceptance checks pass and record the final handoff.

Acceptance: `/forms` reliably lists saved forms from the existing store with
clear feedback and accessible navigation, while preserving creation and public
submission behavior.

<span style="color: blue;">Remark:</span>

## Next action

Finish Checkpoint 1.4 keyboard/focus and narrow-layout checks before marking Phase 1 Done.
Next Phase 2 action: Checkpoint 2.4 — run final automated, production build, and browser acceptance checks.
Next Phase 3 action: Checkpoint 3.4 — verify table values and feedback behavior,
run the final automated checks/build, and complete available browser acceptance.

## Implementation checks — Checkpoints 1.1–1.2

2026-11-19: Installed Node 24.14.0 ran Next.js route type generation, TypeScript,
changed-file ESLint, Prettier, and production build successfully. Feature Vitest:
53/54 passed initially; the question-panel interaction timed out at 5 seconds.
Its isolated rerun passed all 3 tests. No timeout settings were changed.
Production HTTP smoke checks passed for `/forms`, `/forms/new`, `/forms/demo`,
`/forms/demo/edit`, and `/f/demo`: HTTP 200, expected screen text, dashboard sidebar
on management screens only. This does not verify browser hydration, keyboard,
responsive layout, or submission through the new URL; those checks remain pending.
