import { FIELD_CLASS } from "../../constants/form-question.constant";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function LongTextField({ question, value, onChange, inputId, errorId }: QuestionFieldProps) {
  return (
    <textarea
      id={inputId}
      name={question.id}
      aria-label={question.label.trim() || "Question"}
      aria-describedby={errorId}
      aria-invalid={!!errorId}
      required={question.required}
      placeholder={question.placeholder}
      rows={4}
      className={FIELD_CLASS}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
