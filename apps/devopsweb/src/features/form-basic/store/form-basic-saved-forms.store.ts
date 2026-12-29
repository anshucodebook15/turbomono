import { create } from "zustand";
import type { FormBasicSavedFormsStore } from "../types/form-basic.types";

export const useFormBasicSavedFormsStore = create<FormBasicSavedFormsStore>((set) => ({
  forms: [],
  responses: [],
  storageStatus: "idle",
  storageError: null,
  replaceSavedData: (data) => set({ forms: data.forms, responses: data.responses }),
  addSavedForm: (form) => set((state) => ({ forms: [...state.forms, form] })),
  addResponse: (response) => set((state) => ({ responses: [...state.responses, response] })),
  setStorageStatus: (storageStatus, error) => set({ storageStatus, storageError: error ?? null }),
}));
