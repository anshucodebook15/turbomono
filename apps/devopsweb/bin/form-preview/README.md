# Form preview practice starter

Archived on 2026-11-18 IST under `bin/form-preview/`. The former `/form-preview` route has been removed from the active app. Its page is preserved in `route/page.tsx`, and its contract is in `ai-context/form-preview-contract.md`. The original usage and development notes follow.

The original demo edits a form title and field label, accepts a preview answer, and resets the settings.

## Files and responsibilities

```text
index.tsx                            Hook connection and component composition
types/form-preview.types.ts          Settings and action contracts
constants/form-preview.constants.ts  Default values
store/form-preview.store.ts          Shared Zustand data and immutable actions
hooks/useFormPreview.ts              Reactive selectors and UI action interface
components/FormPreviewSettings.tsx   Controlled settings inputs and reset confirmation
components/FormPreviewBox.tsx        Preview rendering and browser-owned answer
tests/FormPreviewFeature.test.tsx    Observable interaction tests
```

Reads: entry -> hook -> store selectors -> props -> components.

Writes: settings event -> callback exposed by hook -> store action -> immutable settings object -> subscribed render -> preview.

This branch's `agents/feature.md` allows direct hook-to-store actions for simple edits. Add services when an operation needs domain policies or multiple coordinated steps. Add API files when backend transport is actually required.

Configuration lives in a module-level client store. Reload resets it; client navigation can retain it. The preview answer lives in its input element and survives settings edits and reset while mounted. Unmounting removes that answer. No saving, publishing, or response processing is implemented.

## Practice: add a placeholder setting

1. Add `placeholder: string` to the settings interface.
2. Supply its default in the constants file.
3. Add a controlled settings input that calls `onSettingChange("placeholder", value)`.
4. Read the setting in the preview input's `placeholder` prop.
5. Extend the interaction test to verify live updates and reset.

The generic store action already supports keys from the settings interface. Keep store imports inside the hook; components continue receiving props.

Next exercises: a required toggle, a description, then a second field. Implement and verify one interaction at a time.

Run `npm run test:run`, `npm run typecheck`, and ESLint/Prettier for the changed files as described in `agents/testing.md`.
