import { FIELD_CLASS } from "../../constants/form-question.constant";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function SelectField({ question, value, onChange, inputId, errorId }: QuestionFieldProps) {
  const options = question.options ?? [];
  const selected =
    typeof value === "string" && options.some((option) => option.value === value) ? value : "";
  return (
    <select
      id={inputId}
      name={question.id}
      aria-label={question.label.trim() || "Question"}
      aria-describedby={errorId}
      aria-invalid={!!errorId}
      required={question.required}
      className={FIELD_CLASS}
      value={selected}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">Choose an option</option>
      {options.map((option) => (
        <option key={option.id} value={option.value}>
          {option.label || "Untitled option"}
        </option>
      ))}
    </select>
  );
}
