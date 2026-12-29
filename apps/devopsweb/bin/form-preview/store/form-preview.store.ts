import { create } from "zustand";
import { DEFAULT_FORM_PREVIEW_SETTINGS } from "../constants/form-preview.constants";
import type { FormPreviewStore } from "../types/form-preview.types";

export const useFormPreviewStore = create<FormPreviewStore>((set) => ({
  settings: { ...DEFAULT_FORM_PREVIEW_SETTINGS },
  updateSetting: (key, value) =>
    set((state) => ({ settings: { ...state.settings, [key]: value } })),
  resetSettings: () => set(() => ({ settings: { ...DEFAULT_FORM_PREVIEW_SETTINGS } })),
}));
