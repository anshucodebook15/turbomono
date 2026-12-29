"use client";

import { useFormPreviewStore } from "../store/form-preview.store";

export function useFormPreview() {
  const settings = useFormPreviewStore((state) => state.settings);
  const updateSetting = useFormPreviewStore((state) => state.updateSetting);
  const resetSettings = useFormPreviewStore((state) => state.resetSettings);
  return { settings, updateSetting, resetSettings };
}
