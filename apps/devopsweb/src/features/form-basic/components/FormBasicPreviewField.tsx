import { useId, useState } from "react";
import type { ChangeEvent } from "react";
import type { FormBasicPreviewFieldProps } from "../types/form-basic.types";

export function FormBasicPreviewField({ question, position }: FormBasicPreviewFieldProps) {
  const controlId = useId();
  const [answer, setAnswer] = useState("");
  const label = question.label.trim() || `Question ${position}`;
  const sharedProps = {
    id: controlId,
    name: question.id,
    className: "fb-control",
    placeholder: question.placeholder,
    required: question.required,
    value: answer,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setAnswer(event.target.value),
  };

  return (
    <div className="fb-field">
      <div className="flex items-start gap-1">
        <label
          htmlFor={controlId}
          className="fb-label min-w-0 [overflow-wrap:anywhere] break-words"
        >
          {label}
        </label>
        {question.required && <span aria-hidden="true">*</span>}
      </div>
      {question.type === "long-text" ? (
        <textarea {...sharedProps} rows={4} />
      ) : (
        <input
          {...sharedProps}
          step={question.type === "phone-number" ? "any" : undefined}
          type={
            question.type === "email"
              ? "email"
              : question.type === "phone-number"
                ? "number"
                : "text"
          }
        />
      )}
    </div>
  );
}
