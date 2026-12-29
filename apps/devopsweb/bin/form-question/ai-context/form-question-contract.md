# Form question feature

- Archive status on 2026-11-18 IST: source/tests are in `bin/form-question/`, the former route is preserved in `route/page.tsx`, and `/form-question` is removed from the active app. Requirements below describe the archived feature.
- Historical phases 1–6 are preserved in [form-question-plan.md](form-question-plan.md). That plan extends project scope to local response collection and explicitly requires the service facade and empty API baseline.
- Reads: feature -> `useFormQuestions` -> Zustand selectors. Writes: component callback -> hook-exposed service -> store immutable actions. No UI imports of services or stores.
- State: draft, saved forms, responses in Zustand memory. Preview answers and interaction feedback are local React state; preview testing never stores responses. Saved form submission validates against the saved definition, not an edited draft.
- Saving creates a deep snapshot; loading clones a saved form into the draft. Draft edits cannot mutate saved forms. Saved form changes require Save. Responses carry a definition snapshot so later edits do not erase their meaning.
- IDs are generated during user actions. Question and option IDs stay stable across edits/reordering. Type changes keep the question ID, label, and required flag, replace type-specific configuration, and discard incompatible answers from submitted data.
- Support all 16 types from the plan; names and addresses use structured answers. Address required subfields: street, city, state/region, postal code, country. Required name needs first and last name.
- Validation: reusable pure validation for required answers, email, HTTP(S) URL, finite number, date/time/datetime values, option membership, rating bounds, and composite values. Validate form definitions before saving. No backend, persistence middleware, authentication, or public publication.
- Reordering: native drag/drop plus keyboard-accessible move buttons. Destructive delete and replacing an unsaved draft require confirmation. Full reload loses data; client navigation retains the module-level store.
- Verification: domain/state tests first, UI lifecycle tests as implemented, then TypeScript, feature ESLint, formatting, production build. Browser drag/drop/layout verification is reported separately.
