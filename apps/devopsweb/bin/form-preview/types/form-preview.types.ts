export interface FormPreviewSettings {
  title: string;
  fieldLabel: string;
}

export type UpdateFormPreviewSetting = (key: keyof FormPreviewSettings, value: string) => void;

export interface FormPreviewStore {
  settings: FormPreviewSettings;
  updateSetting: UpdateFormPreviewSetting;
  resetSettings: () => void;
}
