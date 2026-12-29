import type { FormPreviewSettings } from "../types/form-preview.types";

export function FormPreviewBox({ settings }: { settings: FormPreviewSettings }) {
  return (
    <section
      aria-labelledby="preview-heading"
      className="bg-foreground/5 min-w-0 space-y-5 rounded-lg border border-current/20 p-6"
    >
      <h2 id="preview-heading" className="text-lg font-semibold">
        Live preview
      </h2>
      <div className="bg-background space-y-5 rounded-lg border border-current/15 p-5">
        <h3 className="text-xl font-semibold break-words">
          {settings.title.trim() || "Untitled form"}
        </h3>
        <label className="block text-sm font-medium break-words">
          {settings.fieldLabel.trim() || "Name"}
          <input
            name="name"
            placeholder="Type a name"
            className="bg-background mt-2 w-full rounded-lg border border-current/20 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"
          />
        </label>
        <p className="text-xs opacity-60">Preview only. Your answer is not submitted.</p>
      </div>
    </section>
  );
}
