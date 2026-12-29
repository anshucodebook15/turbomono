import type {
  FormPreviewSettings as PreviewSettings,
  UpdateFormPreviewSetting,
} from "../types/form-preview.types";

interface FormPreviewSettingsProps {
  settings: PreviewSettings;
  onSettingChange: UpdateFormPreviewSetting;
  onReset: () => void;
}

export function FormPreviewSettings({
  settings,
  onSettingChange,
  onReset,
}: FormPreviewSettingsProps) {
  const inputClass =
    "mt-2 w-full rounded-lg border border-current/20 bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <section
      aria-labelledby="settings-heading"
      className="space-y-5 rounded-lg border border-current/20 p-6"
    >
      <h2 id="settings-heading" className="text-lg font-semibold">
        Settings
      </h2>
      <label className="block text-sm font-medium">
        Form title
        <input
          value={settings.title}
          onChange={(event) => onSettingChange("title", event.target.value)}
          className={inputClass}
        />
      </label>
      <label className="block text-sm font-medium">
        Field label
        <input
          value={settings.fieldLabel}
          onChange={(event) => onSettingChange("fieldLabel", event.target.value)}
          className={inputClass}
        />
      </label>
      <button
        type="button"
        onClick={() => {
          if (window.confirm("Reset settings to their defaults?")) onReset();
        }}
        className="hover:bg-foreground/5 rounded-lg border border-current/20 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Reset settings
      </button>
    </section>
  );
}
