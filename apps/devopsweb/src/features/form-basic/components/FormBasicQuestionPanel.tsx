import { useRef } from "react";
import { FormBasicQuestionSelector } from "./FormBasicQuestionSelector";
import type { FormBasicQuestionPanelProps } from "../types/form-basic.types";

export function FormBasicQuestionPanel({
  questions,
  onAddQuestion,
  onUpdateQuestion,
  onRemoveQuestion,
}: FormBasicQuestionPanelProps) {
  const addButton = useRef<HTMLButtonElement>(null);

  function handleRemoveQuestion(questionId: string) {
    onRemoveQuestion(questionId);
    addButton.current?.focus();
  }

  return (
    <section aria-label="Questions" className="fb-panel fb-question-panel">
      <header className="fb-box-header">
        <h2 className="fb-heading">Questions</h2>
        <p className="fb-description">Add fields and choose what each question asks.</p>
      </header>
      <button ref={addButton} type="button" className="fb-button" onClick={onAddQuestion}>
        Add Field
      </button>
      <p role="status" className="fb-description">
        {questions.length} {questions.length === 1 ? "question" : "questions"}
      </p>
      {questions.length === 0 ? (
        <p className="fb-description">No questions yet. Select Add Field to get started.</p>
      ) : (
        questions.map((question, index) => (
          <FormBasicQuestionSelector
            key={question.id}
            question={question}
            position={index + 1}
            onUpdateQuestion={onUpdateQuestion}
            onRemoveQuestion={handleRemoveQuestion}
          />
        ))
      )}
    </section>
  );
}
