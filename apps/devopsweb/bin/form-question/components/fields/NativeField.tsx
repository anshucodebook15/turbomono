import { FIELD_CLASS } from "../../constants/form-question.constant";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function NativeField({
  question,
  value,
  onChange,
  inputId,
  errorId,
  inputType,
}: QuestionFieldProps & {
  inputType:
    | "text"
    | "email"
    | "tel"
    | "url"
    | "number"
    | "date"
    | "time"
    | "datetime-local"
    | "password";
}) {
  const isNumeric = inputType === "number";
  const displayed = isNumeric
    ? typeof value === "number" && Number.isFinite(value)
      ? value
      : ""
    : typeof value === "string"
      ? value
      : "";
  return (
    <input
      id={inputId}
      name={question.id}
      type={inputType}
      aria-label={question.label.trim() || "Question"}
      aria-describedby={errorId}
      aria-invalid={!!errorId}
      required={question.required}
      placeholder={question.placeholder}
      className={FIELD_CLASS}
      value={displayed}
      min={question.type === "rating" ? 1 : undefined}
      max={question.type === "rating" ? (question.maxRating ?? 5) : undefined}
      step={question.type === "rating" ? 1 : isNumeric ? "any" : undefined}
      onChange={(event) =>
        onChange(
          isNumeric && event.target.value !== "" ? event.target.valueAsNumber : event.target.value,
        )
      }
    />
  );
}
