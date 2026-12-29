"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FormBuilderScreen from "./screens/FormBuilderScreen";
import { useFormBasic } from "./hooks/useFormBasic";
import { useFormBasicSavedForms } from "./hooks/useFormBasicSavedForms";
import "./form-basic.css";

export function FormBasicFeature() {
  const router = useRouter();
  const { forms, responses, createForm, storageStatus, storageError } = useFormBasicSavedForms();
  const {
    questions,
    addQuestion,
    updateQuestion,
    removeQuestion,
    cancelDraft,
    hasUnsavedChanges,
    title,
    description,
    buttonTitle,
    displayButtonTitle,
    displayTitle,
    updateTitle,
    updateDescription,
    updateButtonTitle,
  } = useFormBasic();

  useEffect(() => {
    console.log("Form basic store data", {
      settings: { title, description, buttonTitle },
      questions,
    });
  }, [title, description, buttonTitle, questions]);

  useEffect(() => {
    console.log("Form basic created forms", forms);
  }, [forms]);

  useEffect(() => {
    console.log("Form basic responses", responses);
  }, [responses]);

  return (
    <FormBuilderScreen
      title={title}
      description={description}
      buttonTitle={buttonTitle}
      displayTitle={displayTitle}
      displayButtonTitle={displayButtonTitle}
      questions={questions}
      addQuestion={addQuestion}
      updateQuestion={updateQuestion}
      removeQuestion={removeQuestion}
      updateTitle={updateTitle}
      updateDescription={updateDescription}
      updateButtonTitle={updateButtonTitle}
      hasUnsavedChanges={hasUnsavedChanges}
      isStorageLoading={storageStatus === "idle" || storageStatus === "loading"}
      storageError={storageError}
      onCreateForm={createForm}
      onCancel={() => {
        cancelDraft();
        router.push("/");
      }}
    />
  );
}
