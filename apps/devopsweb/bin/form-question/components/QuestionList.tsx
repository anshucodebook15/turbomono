import { BUTTON_CLASS } from "../constants/form-question.constant";
import { QuestionEditor } from "./QuestionEditor";
import type { QuestionEditorProps } from "./QuestionEditor";
import type { Question } from "../types/form-question.types";

interface QuestionListProps extends Omit<QuestionEditorProps, "question"> {
  questions: Question[];
  onRemove: (id: string) => void;
  onReorder: (sourceId: string, targetId: string) => void;
}

export function QuestionList({
  questions,
  onRemove,
  onReorder,
  ...editorActions
}: QuestionListProps) {
  if (!questions.length)
    return (
      <p className="rounded-lg border border-dashed border-current/25 p-8 text-center text-sm opacity-65">
        No questions yet. Add your first question to get started.
      </p>
    );

  return (
    <ol aria-label="Questions" className="space-y-4">
      {questions.map((question, index) => (
        <li
          key={question.id}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            onReorder(event.dataTransfer.getData("text/plain"), question.id);
          }}
        >
          <section
            aria-label={`Question ${index + 1} settings`}
            className="bg-background space-y-4 rounded-lg border border-current/20 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-auto text-sm font-semibold">Question {index + 1}</span>
              <button
                type="button"
                draggable
                className={`${BUTTON_CLASS} cursor-grab`}
                aria-label={`Drag question ${index + 1}`}
                onDragStart={(event) => {
                  event.dataTransfer.setData("text/plain", question.id);
                  event.dataTransfer.effectAllowed = "move";
                }}
              >
                Drag
              </button>
              <button
                type="button"
                className={BUTTON_CLASS}
                aria-label={`Move question ${index + 1} up`}
                disabled={index === 0}
                onClick={() => onReorder(question.id, questions[index - 1].id)}
              >
                ↑
              </button>
              <button
                type="button"
                className={BUTTON_CLASS}
                aria-label={`Move question ${index + 1} down`}
                disabled={index === questions.length - 1}
                onClick={() => onReorder(question.id, questions[index + 1].id)}
              >
                ↓
              </button>
              <button
                type="button"
                className={BUTTON_CLASS}
                aria-label={`Delete question ${index + 1}`}
                onClick={() => {
                  if (window.confirm("Delete this question?")) onRemove(question.id);
                }}
              >
                Delete
              </button>
            </div>

            <QuestionEditor question={question} {...editorActions} />
          </section>
        </li>
      ))}
    </ol>
  );
}
