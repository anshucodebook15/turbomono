import type { QuestionFieldProps } from "../../types/form-question.types";

export function SingleSelectField({
  question,
  value,
  onChange,
  inputId,
  errorId,
}: QuestionFieldProps) {
  return (
    <div className="space-y-2">
      {question.options?.map((option) => (
        <label key={option.id} className="flex items-center gap-2 text-sm">
          <input
            id={`${inputId}-${option.id}`}
            name={inputId}
            type="radio"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            required={question.required}
            aria-describedby={errorId}
            aria-invalid={!!errorId}
          />
          {option.label || "Untitled option"}
        </label>
      ))}
      {!question.required && (
        <button type="button" className="text-xs underline" onClick={() => onChange("")}>
          Clear selection
        </button>
      )}
    </div>
  );
}
