import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ZodError } from "zod";
import { DEFAULT_FORM_BASIC_BUTTON_TITLE } from "../constants/form-basic.constants";
import { getFormBasicDisplayTitle } from "../utils/form-basic.utils";
import { FormBasicPreviewField } from "./FormBasicPreviewField";
import type { FormBasicRespondentFormProps } from "../types/form-basic.types";

export function FormBasicRespondentForm({ form, onSubmitResponse }: FormBasicRespondentFormProps) {
  const headingId = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const pending = useRef(false);
  const completed = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isSubmitted) confirmation.current?.focus();
    else if (errors.length > 0) feedback.current?.focus();
  }, [isSubmitted, errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || completed.current || !event.currentTarget.reportValidity()) return;

    const data = new FormData(event.currentTarget);
    const answers = Object.fromEntries(
      form.questions.map((question) => [question.id, String(data.get(question.id) ?? "")]),
    );
    pending.current = true;
    setIsSubmitting(true);
    setErrors([]);
    try {
      await onSubmitResponse({ formId: form.id, answers });
      completed.current = true;
      setIsSubmitted(true);
    } catch (error) {
      setErrors(
        error instanceof ZodError
          ? error.issues.map((issue) => issue.message)
          : [
              error instanceof Error
                ? error.message
                : "Could not save your response. Please retry.",
            ],
      );
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <section className="fb-panel space-y-4" aria-labelledby={headingId}>
        <h1 id={headingId} className="fb-title [overflow-wrap:anywhere] break-words">
          {getFormBasicDisplayTitle(form.settings.title)}
        </h1>
        <h2 ref={confirmation} tabIndex={-1} className="fb-heading fb-action-feedback">
          Response submitted
        </h2>
        <p role="status" className="fb-description">
          Your response has been saved in this browser.
        </p>
      </section>
    );
  }

  return (
    <form
      aria-labelledby={headingId}
      className="fb-panel space-y-6"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
    >
      <header className="space-y-3">
        <h1 id={headingId} className="fb-title [overflow-wrap:anywhere] break-words">
          {getFormBasicDisplayTitle(form.settings.title)}
        </h1>
        {form.settings.description.trim() && (
          <p className="fb-description [overflow-wrap:anywhere] break-words">
            {form.settings.description}
          </p>
        )}
      </header>
      <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
        {form.questions.map((question, index) => (
          <FormBasicPreviewField
            key={`${question.id}:${question.type}`}
            question={question}
            position={index + 1}
          />
        ))}
        <button
          type="submit"
          className="fb-button max-w-full [overflow-wrap:anywhere] whitespace-normal"
        >
          {isSubmitting
            ? "Submitting…"
            : form.settings.buttonTitle.trim() || DEFAULT_FORM_BASIC_BUTTON_TITLE}
        </button>
      </fieldset>
      {errors.length > 0 && (
        <div ref={feedback} role="alert" tabIndex={-1} className="fb-error fb-action-feedback">
          <p>Review your answers and try again.</p>
          <ul className="list-inside list-disc">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <p role="status" className="fb-description">
        {isSubmitting ? "Saving your response…" : ""}
      </p>
    </form>
  );
}
