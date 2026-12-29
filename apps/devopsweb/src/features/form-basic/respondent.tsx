"use client";

import FormSubmissionScreen from "./screens/FormSubmissionScreen";
import { useFormBasicSavedForm } from "./hooks/useFormBasicSavedForm";
import type { FormBasicRespondentProps } from "./types/form-basic.types";
import "./form-basic.css";

export default function FormBasicRespondentFeature({ formId }: FormBasicRespondentProps) {
  const { form, isLoading, storageError, retry, submitResponse } = useFormBasicSavedForm(formId);

  return (
    <FormSubmissionScreen
      form={form}
      isLoading={isLoading}
      storageError={storageError}
      onRetry={retry}
      onSubmitResponse={submitResponse}
    />
  );
}
