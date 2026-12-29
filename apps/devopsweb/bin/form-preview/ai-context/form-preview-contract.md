# Demo form preview

- Phase: isolated preview demo; no builder or publishing implementation.
- Feature: `form-preview`; entry: `FormPreviewFeature`; hook: `useFormPreview`.
- Archive status on 2026-11-18 IST: source/tests are in `bin/form-preview/`, and the former route is preserved in `route/page.tsx`. `/form-preview` is removed from the active app. Requirements below describe the archived demo.
- Settings: form title and one text-field label; reset restores default settings after confirmation.
- State owner: `useFormPreviewStore` (Zustand) for shared configuration. The preview answer remains browser-owned input state.
- Flow: settings callback -> feature hook -> store action -> immutable update -> selector subscription -> settings and preview props. Follow this branch's `agents/feature.md`: simple actions need no forwarding service or empty API layer.
- Persistence: memory only; reload resets configuration, while client navigation can retain the module-level store. Reset changes configuration only and preserves the preview answer. No backend or publishing.
- Validation/errors: free-form text, including empty strings, is allowed for experimentation. Preview fields retain accessible fallback labels when headings are empty. No submission or transport errors apply.
- Acceptance: both settings update the preview immediately; preview answers survive settings changes and reset; blank text uses accessible preview fallbacks; reset requires confirmation; columns stack on small screens.
