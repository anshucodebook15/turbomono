"use client";

import { useEffect } from "react";
import { formQuestionService } from "../services/form-question.service";
import { useFormQuestionStore } from "../store/form-question.store";

export function useFormQuestions() {
  const draft = useFormQuestionStore((state) => state.draft);
  const forms = useFormQuestionStore((state) => state.forms);
  const responses = useFormQuestionStore((state) => state.responses);
  const hasUnsavedChanges =
    !!draft && JSON.stringify(draft) !== JSON.stringify(forms.find((form) => form.id === draft.id));
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsavedChanges]);
  return { draft, forms, responses, hasUnsavedChanges, ...formQuestionService };
}
