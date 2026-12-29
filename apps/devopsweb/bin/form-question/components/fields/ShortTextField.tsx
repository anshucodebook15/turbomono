import { FIELD_CLASS } from "../../constants/form-question.constant";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function ShortTextField({
  question,
  value,
  onChange,
  inputId,
  errorId,
}: QuestionFieldProps) {
  return (
    <input
      id={inputId}
      name={question.id}
      type="text"
      aria-label={question.label.trim() || "Question"}
      aria-describedby={errorId}
      aria-invalid={!!errorId}
      required={question.required}
      placeholder={question.placeholder}
      className={FIELD_CLASS}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
