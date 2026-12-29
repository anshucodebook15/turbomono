import type { QuestionFieldProps } from "../../types/form-question.types";

export function MultiSelectField({
  question,
  value,
  onChange,
  inputId,
  errorId,
}: QuestionFieldProps) {
  const selected = Array.isArray(value)
    ? value.filter((value) => question.options?.some((option) => option.value === value))
    : [];
  return (
    <div className="space-y-2">
      {question.options?.map((option) => (
        <label key={option.id} className="flex items-center gap-2 text-sm">
          <input
            id={`${inputId}-${option.id}`}
            name={question.id}
            type="checkbox"
            value={option.value}
            checked={selected.includes(option.value)}
            aria-describedby={errorId}
            aria-invalid={!!errorId}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? [...selected, option.value]
                  : selected.filter((value) => value !== option.value),
              )
            }
          />
          {option.label || "Untitled option"}
        </label>
      ))}
    </div>
  );
}
