import {
  BUTTON_CLASS,
  FIELD_CLASS,
  QUESTION_TYPES,
  QUESTION_LABELS,
} from "../constants/form-question.constant";
import type { Question, QuestionPatch, QuestionType } from "../types/form-question.types";

export interface QuestionEditorProps {
  question: Question;
  onUpdate: (id: string, patch: QuestionPatch) => void;
  onTypeChange: (id: string, type: QuestionType) => void;
  onAddOption: (id: string) => void;
}

export function QuestionEditor({
  question,
  onUpdate,
  onTypeChange,
  onAddOption,
}: QuestionEditorProps) {
  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium">
        Question label
        <input
          className={FIELD_CLASS}
          value={question.label}
          onChange={(event) => onUpdate(question.id, { label: event.target.value })}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <label className="min-w-40 flex-1 text-sm">
          Question type
          <select
            className={FIELD_CLASS}
            value={question.type}
            onChange={(event) => onTypeChange(question.id, event.target.value as QuestionType)}
          >
            {QUESTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {QUESTION_LABELS[type]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={question.required}
            onChange={(event) => onUpdate(question.id, { required: event.target.checked })}
          />
          Required
        </label>
      </div>
      {question.placeholder !== undefined && (
        <label className="block text-sm">
          Placeholder
          <input
            className={FIELD_CLASS}
            value={question.placeholder}
            onChange={(event) => onUpdate(question.id, { placeholder: event.target.value })}
          />
        </label>
      )}
      {question.type === "rating" && (
        <label className="block text-sm">
          Maximum rating
          <input
            type="number"
            min={1}
            step={1}
            className={FIELD_CLASS}
            value={question.maxRating || ""}
            onChange={(event) =>
              onUpdate(question.id, {
                maxRating: event.target.value === "" ? 0 : event.target.valueAsNumber,
              })
            }
          />
        </label>
      )}
      {question.options && (
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-medium">Options</legend>
          {question.options.map((option, index) => (
            <div key={option.id} className="flex items-center gap-2">
              <label className="min-w-0 flex-1 text-sm">
                Option {index + 1}
                <input
                  className={FIELD_CLASS}
                  value={option.label}
                  onChange={(event) =>
                    onUpdate(question.id, {
                      options: question.options!.map((existing) =>
                        existing.id === option.id
                          ? { ...existing, label: event.target.value }
                          : existing,
                      ),
                    })
                  }
                />
              </label>
              <button
                type="button"
                className={BUTTON_CLASS}
                aria-label={`Remove option ${index + 1}`}
                onClick={() => {
                  if (window.confirm("Remove this option?"))
                    onUpdate(question.id, {
                      options: question.options!.filter((existing) => existing.id !== option.id),
                    });
                }}
              >
                ×
              </button>
            </div>
          ))}
          <button type="button" className={BUTTON_CLASS} onClick={() => onAddOption(question.id)}>
            Add option
          </button>
        </fieldset>
      )}
    </div>
  );
}
