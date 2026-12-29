import { useState } from "react";
import { BUTTON_CLASS } from "../constants/form-question.constant";
import { FormSettings } from "./FormSettings";
import { QuestionList } from "./QuestionList";
import { FormPreview } from "./FormPreview";
import { SavedForms } from "./SavedForms";
import type { useFormQuestions } from "../hooks/useFormQuestions";

export function FormBuilder({ builder }: { builder: ReturnType<typeof useFormQuestions> }) {
  const [feedback, setFeedback] = useState<{ draft: typeof builder.draft; message: string } | null>(
    null,
  );
  function handleCreate() {
    if (builder.hasUnsavedChanges && !window.confirm("Replace the current unsaved draft?")) return;
    builder.createForm();
    setFeedback(null);
  }
  return (
    <main className="text-foreground mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase opacity-60">
            Form studio / Questions
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Question builder</h1>
          <p className="mt-2 max-w-xl text-sm opacity-65">
            Build your questions and try them live. Everything stays in memory until you reload.
          </p>
        </div>
        <button type="button" className={BUTTON_CLASS} onClick={handleCreate}>
          {builder.draft ? "New form" : "Create form"}
        </button>
      </header>
      {builder.draft ? (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm opacity-65">
              {builder.hasUnsavedChanges ? "Unsaved draft" : "Draft matches saved form"}
            </span>
            <button
              type="button"
              className={BUTTON_CLASS}
              onClick={() => {
                const result = builder.saveForm();
                setFeedback({
                  draft: null,
                  message: result.success ? "Form saved in memory." : result.error,
                });
              }}
            >
              Save form
            </button>
            {feedback && (feedback.draft === null || feedback.draft === builder.draft) && (
              <p role="status" className="text-sm">
                {feedback.message}
              </p>
            )}
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <section aria-label="Question editor" className="space-y-5">
              <FormSettings form={builder.draft} onChange={builder.updateForm} />
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Questions</h2>
                <button type="button" className={BUTTON_CLASS} onClick={builder.addQuestion}>
                  Add Question
                </button>
              </div>
              <p className="text-xs opacity-65">
                Drag questions to reorder, or use the up and down buttons.
              </p>

              <QuestionList
                questions={builder.draft.questions}
                onUpdate={builder.updateQuestion}
                onTypeChange={builder.changeQuestionType}
                onAddOption={builder.addOption}
                onRemove={builder.removeQuestion}
                onReorder={builder.reorderQuestions}
              />
            </section>
            <FormPreview key={builder.draft.id} form={builder.draft} />
          </div>
        </>
      ) : (
        <p className="rounded-lg border border-dashed border-current/25 p-12 text-center opacity-65">
          Create a form to start adding questions.
        </p>
      )}
      <SavedForms
        forms={builder.forms}
        responses={builder.responses}
        onSubmit={builder.submitResponse}
        onLoad={(id) => {
          if (
            builder.hasUnsavedChanges &&
            !window.confirm("Replace the unsaved draft with this saved form?")
          )
            return;
          const result = builder.loadForm(id);
          if (!result.success) setFeedback({ draft: null, message: result.error });
          else setFeedback(null);
        }}
      />
    </main>
  );
}
