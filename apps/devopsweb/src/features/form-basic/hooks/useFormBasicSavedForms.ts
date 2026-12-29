"use client";

import { useEffect } from "react";
import { FORM_BASIC_STORAGE_PREFIX } from "../constants/form-basic.constants";
import { formBasicSavedFormsService } from "../services/form-basic-saved-forms.service";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";

export function useFormBasicSavedForms() {
  const forms = useFormBasicSavedFormsStore((state) => state.forms);
  const responses = useFormBasicSavedFormsStore((state) => state.responses);
  const storageStatus = useFormBasicSavedFormsStore((state) => state.storageStatus);
  const storageError = useFormBasicSavedFormsStore((state) => state.storageError);

  useEffect(() => {
    function refresh() {
      // The service exposes failures in storageError for rendering and retry.
      void formBasicSavedFormsService.initializeStorage().catch(() => undefined);
    }
    function handleStorage(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(FORM_BASIC_STORAGE_PREFIX)) refresh();
    }

    window.addEventListener("storage", handleStorage);
    refresh();
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return {
    forms,
    responses,
    storageStatus,
    storageError,
    initializeStorage: formBasicSavedFormsService.initializeStorage,
    createForm: formBasicSavedFormsService.createForm,
    getForm: formBasicSavedFormsService.getForm,
    saveResponse: formBasicSavedFormsService.saveResponse,
    submitResponse: formBasicSavedFormsService.submitResponse,
  };
}
