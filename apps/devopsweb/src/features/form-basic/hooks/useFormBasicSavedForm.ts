"use client";

import { useEffect, useState } from "react";
import { useFormBasicSavedForms } from "./useFormBasicSavedForms";

export function useFormBasicSavedForm(formId: string) {
  const { forms, storageStatus, storageError, getForm, initializeStorage, submitResponse } =
    useFormBasicSavedForms();
  const [resolvedFormId, setResolvedFormId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    function finishLookup() {
      if (active) setResolvedFormId(formId);
    }
    // Failures are exposed through the shared storage error state.
    void getForm(formId).then(finishLookup, finishLookup);
    return () => {
      active = false;
    };
  }, [formId, getForm]);

  const form = forms.find((savedForm) => savedForm.id === formId) ?? null;
  return {
    form,
    isLoading:
      resolvedFormId !== formId ||
      (!form && (storageStatus === "idle" || storageStatus === "loading")),
    storageError,
    retry: initializeStorage,
    submitResponse,
  };
}
