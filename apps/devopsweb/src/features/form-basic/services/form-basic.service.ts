import { formBasicQuestionUpdatesSchema } from "../schemas/form-basic.schema";
import { useFormBasicStore } from "../store/form-basic.store";
import type { FormBasicCreationActions, FormBasicQuestionActions } from "../types/form-basic.types";

export const formBasicService: FormBasicQuestionActions &
  Pick<FormBasicCreationActions, "cancelDraft"> = {
  addQuestion() {
    useFormBasicStore.getState().addQuestion();
  },
  updateQuestion(questionId, updates) {
    const validUpdates = formBasicQuestionUpdatesSchema.parse(updates);
    useFormBasicStore.getState().updateQuestion(questionId, validUpdates);
  },
  removeQuestion(questionId) {
    useFormBasicStore.getState().removeQuestion(questionId);
  },
  cancelDraft() {
    useFormBasicStore.getState().cancelDraft();
  },
};
