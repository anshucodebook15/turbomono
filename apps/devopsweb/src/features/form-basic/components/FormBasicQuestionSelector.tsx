import { useId } from "react";
import {
  FORM_BASIC_QUESTION_TYPES,
  FORM_BASIC_QUESTION_TYPE_LABELS,
} from "../constants/form-basic.constants";
import type {
  FormBasicQuestionSelectorProps,
  FormBasicQuestionType,
} from "../types/form-basic.types";

export function FormBasicQuestionSelector({
  question,
  position,
  onUpdateQuestion,
  onRemoveQuestion,
}: FormBasicQuestionSelectorProps) {
  const controlId = useId();

  function handleDelete() {
    if (
      window.confirm(
        `Delete question ${position}: ${question.label.trim() || "Untitled question"}?`,
      )
    ) {
      onRemoveQuestion(question.id);
    }
  }

  return (
    <fieldset className="fb-question-card">
      <legend className="fb-label px-1">Question {position}</legend>
      <div className="fb-field">
        <label className="fb-label" htmlFor={`${controlId}-label`}>
          Label name
        </label>
        <input
          id={`${controlId}-label`}
          className="fb-control"
          value={question.label}
          onChange={(event) => onUpdateQuestion(question.id, { label: event.target.value })}
        />
      </div>
      <div className="fb-field">
        <label className="fb-label" htmlFor={`${controlId}-placeholder`}>
          Placeholder
        </label>
        <input
          id={`${controlId}-placeholder`}
          className="fb-control"
          value={question.placeholder}
          onChange={(event) => onUpdateQuestion(question.id, { placeholder: event.target.value })}
        />
      </div>
      <div className="fb-field">
        <label className="fb-label" htmlFor={`${controlId}-type`}>
          Select Field Type
        </label>
        <select
          id={`${controlId}-type`}
          className="fb-control"
          value={question.type}
          onChange={(event) =>
            onUpdateQuestion(question.id, { type: event.target.value as FormBasicQuestionType })
          }
        >
          {FORM_BASIC_QUESTION_TYPES.map((type) => (
            <option key={type} value={type}>
              {FORM_BASIC_QUESTION_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </div>
      <label className="fb-required" htmlFor={`${controlId}-required`}>
        <input
          id={`${controlId}-required`}
          type="checkbox"
          className="fb-checkbox"
          checked={question.required}
          onChange={(event) => onUpdateQuestion(question.id, { required: event.target.checked })}
        />
        Required
      </label>
      <button
        type="button"
        className="fb-button fb-delete-button"
        aria-label={`Delete question ${position}`}
        onClick={handleDelete}
      >
        Delete question
      </button>
    </fieldset>
  );
}
