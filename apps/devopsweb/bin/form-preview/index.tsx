"use client";

import { FormPreviewBox } from "./components/FormPreviewBox";
import { FormPreviewSettings } from "./components/FormPreviewSettings";
import { useFormPreview } from "./hooks/useFormPreview";

export function FormPreviewFeature() {
  const { settings, updateSetting, resetSettings } = useFormPreview();
  return (
    <main className="bg-background text-foreground min-h-screen px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Form preview demo</h1>
          <p className="text-sm opacity-65">
            Edit the settings and try your form. Settings stay in memory until you reload.
          </p>
        </header>
        <div className="grid items-start gap-6 md:grid-cols-2">
          <FormPreviewSettings
            settings={settings}
            onSettingChange={updateSetting}
            onReset={resetSettings}
          />
          <FormPreviewBox settings={settings} />
        </div>
      </div>
    </main>
  );
}
