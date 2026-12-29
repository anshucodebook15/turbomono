import { useState } from "react";
import { QuestionRenderer } from "./QuestionRenderer";
import { BUTTON_CLASS } from "../constants/form-question.constant";
import { validateAnswers } from "../utils/form-question.validation";
import type {
  ActionResult,
  Answers,
  AnswerValue,
  FormDefinition,
  QuestionType,
} from "../types/form-question.types";

export function FormPreview({
  form,
  onSubmit,
}: {
  form: FormDefinition;
  onSubmit?: (answers: Answers) => ActionResult;
}) {
  const [values, setValues] = useState<Record<string, { type: QuestionType; value: AnswerValue }>>(
    {},
  );
  const [hasAttempted, setHasAttempted] = useState(false);
  const [feedback, setFeedback] = useState<{ form: FormDefinition; message: string } | null>(null);
  const answers: Answers = {};
  for (const question of form.questions) {
    if (values[question.id]?.type !== question.type) continue;
    const value = values[question.id].value;
    // Removed options must not leave hidden selections in the preview answer.
    if (question.options) {
      const options = question.options;
      if (question.type === "multi_select")
        answers[question.id] = Array.isArray(value)
          ? value.filter((value) => options.some((option) => option.value === value))
          : [];
      else if (typeof value === "string" && options.some((option) => option.value === value))
        answers[question.id] = value;
    } else answers[question.id] = value;
  }
  const validation = validateAnswers(form, answers);
  return (
    <section
      aria-label={onSubmit ? "Saved form" : "Live preview"}
      className="bg-foreground/5 min-w-0 space-y-5 rounded-lg border border-current/20 p-5"
    >
      <h2 className="text-lg font-semibold">{onSubmit ? "Fill saved form" : "Live preview"}</h2>
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold break-words">
          {form.title.trim() || "Untitled form"}
        </h3>
        <p className="text-sm break-words whitespace-pre-wrap opacity-65">{form.description}</p>
      </div>
      {!form.questions.length && (
        <p className="text-sm opacity-65">Add a question to see it here.</p>
      )}
      <form
        noValidate
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          setHasAttempted(true);
          if (Object.keys(validation.errors).length) {
            setFeedback(null);
            return;
          }
          const result = onSubmit?.(validation.answers);
          setFeedback({
            form,
            message:
              result && !result.success
                ? result.error
                : onSubmit
                  ? "Response stored in this session."
                  : "Preview valid. No response was stored.",
          });
        }}
      >
        {form.questions.map((question) => (
          <QuestionRenderer
            key={question.id}
            question={question}
            value={answers[question.id]}
            error={hasAttempted ? validation.errors[question.id] : undefined}
            onChange={(value) => {
              setFeedback(null);
              setValues((previous) => ({
                ...previous,
                [question.id]: { type: question.type, value },
              }));
            }}
          />
        ))}
        <button type="submit" className={BUTTON_CLASS} disabled={!form.questions.length}>
          {onSubmit ? "Submit response" : "Test preview"}
        </button>
        {feedback?.form === form && (
          <p role="status" className="text-sm">
            {feedback.message}
          </p>
        )}
      </form>
      <p className="text-xs opacity-60">
        {onSubmit
          ? "Responses stay in memory until reload. This is not a published form."
          : "Preview answers are not submitted or stored as responses."}
      </p>
    </section>
  );
}
