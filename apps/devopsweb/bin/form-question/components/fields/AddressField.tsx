import { ADDRESS_FIELDS, FIELD_CLASS } from "../../constants/form-question.constant";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function AddressField({ question, value, onChange, inputId, errorId }: QuestionFieldProps) {
  const answer = typeof value === "object" && !Array.isArray(value) ? value : {};
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {Object.entries(ADDRESS_FIELDS).map(([key, label]) => (
        <label key={key} className={`block text-sm ${key === "street" ? "sm:col-span-2" : ""}`}>
          {label}
          <input
            id={`${inputId}-${key}`}
            name={`${question.id}.${key}`}
            className={FIELD_CLASS}
            autoComplete={key === "street" ? "street-address" : "off"}
            aria-describedby={errorId}
            aria-invalid={!!errorId}
            required={question.required}
            value={answer[key] ?? ""}
            onChange={(event) => onChange({ ...answer, [key]: event.target.value })}
          />
        </label>
      ))}
    </div>
  );
}
