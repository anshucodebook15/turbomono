import { useState } from "react";
import { FormBasicPreviewField } from "./FormBasicPreviewField";
import type { FormBasicPreviewProps } from "../types/form-basic.types";

export function FormBasicPreview({
  title,
  description,
  buttonTitle,
  questions,
}: FormBasicPreviewProps) {
  const [validatedQuestions, setValidatedQuestions] = useState<
    FormBasicPreviewProps["questions"] | null
  >(null);

  return (
    <section aria-label="Form preview" className="fb-panel fb-box">
      <header className="fb-box-header">
        <h2 className="fb-heading">Preview</h2>
        <p className="fb-description">See your form as you edit.</p>
      </header>
      <form
        aria-label="Preview form"
        className="space-y-6 py-2"
        onChange={() => setValidatedQuestions(null)}
        onInvalid={() => setValidatedQuestions(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (event.currentTarget.reportValidity()) setValidatedQuestions(questions);
        }}
      >
        <h2 className="fb-title [overflow-wrap:anywhere] break-words">{title}</h2>
        {description.trim() && (
          <p className="fb-description [overflow-wrap:anywhere] break-words">{description}</p>
        )}
        {questions.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[var(--fb-border)] bg-[var(--fb-background)] px-4 py-10 text-center">
            <p className="fb-label">Your form starts here</p>
            <p className="fb-description mt-2">Your form fields will appear here.</p>
          </div>
        ) : (
          questions.map((question, index) => (
            <FormBasicPreviewField
              key={`${question.id}:${question.type}`}
              question={question}
              position={index + 1}
            />
          ))
        )}
        <button
          type="submit"
          className="fb-button max-w-full [overflow-wrap:anywhere] whitespace-normal"
        >
          {buttonTitle}
        </button>
        <p role="status" className="fb-description">
          {validatedQuestions === questions
            ? "Preview validation passed. Your answers have not been saved or sent."
            : ""}
        </p>
      </form>
    </section>
  );
}
