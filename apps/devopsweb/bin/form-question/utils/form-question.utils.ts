import { CHOICE_TYPES, QUESTION_LABELS } from "../constants/form-question.constant";
import type { FormDefinition, Question, QuestionType } from "../types/form-question.types";

export function cloneForm(form: FormDefinition): FormDefinition {
  return {
    ...form,
    questions: form.questions.map((question) => ({
      ...question,
      ...(question.options ? { options: question.options.map((option) => ({ ...option })) } : {}),
    })),
  };
}

// The caller supplies IDs so this configuration helper remains pure.
export function createQuestion(type: QuestionType, id: string, optionIds: string[] = []): Question {
  return {
    id,
    type,
    label: QUESTION_LABELS[type],
    required: false,
    ...(CHOICE_TYPES.includes(type)
      ? {
          options: optionIds.map((optionId, index) => ({
            id: optionId,
            label: `Option ${index + 1}`,
            value: optionId,
          })),
        }
      : type === "rating"
        ? { maxRating: 5 }
        : ["address", "name", "date", "time", "datetime"].includes(type)
          ? {}
          : { placeholder: "" }),
  };
}
