import { useFormQuestionStore } from "../store/form-question.store";
import { cloneForm, createQuestion } from "../utils/form-question.utils";
import { formDefinitionSchema } from "../schemas/form-question.schema";
import { validateAnswers } from "../utils/form-question.validation";
import type {
  ActionResult,
  Answers,
  FormDefinition,
  QuestionPatch,
  QuestionType,
} from "../types/form-question.types";

export const formQuestionService = {
  saveForm(): ActionResult {
    const state = useFormQuestionStore.getState();
    if (!state.draft) return { success: false, error: "Create a form first." };
    const parsed = formDefinitionSchema.safeParse(state.draft);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };
    state.saveForm(cloneForm(parsed.data));
    // Keep draft and snapshot equivalent while preserving their separate object ownership.
    state.setDraft(cloneForm(parsed.data));
    return { success: true };
  },
  submitResponse(formId: string, answers: Answers): ActionResult {
    const state = useFormQuestionStore.getState();
    const form = state.forms.find((saved) => saved.id === formId);
    if (!form) return { success: false, error: "Save this form before collecting responses." };
    const validation = validateAnswers(form, answers);
    if (Object.keys(validation.errors).length)
      return {
        success: false,
        error: "Check your answers before submitting.",
        errors: validation.errors,
      };
    state.submitResponse({
      id: crypto.randomUUID(),
      formId,
      submittedAt: new Date().toISOString(),
      answers: validation.answers,
      definition: cloneForm(form),
    });
    return { success: true };
  },
  createForm() {
    useFormQuestionStore.getState().setDraft({
      id: crypto.randomUUID(),
      title: "Untitled form",
      description: "",
      questions: [],
    });
  },
  updateForm(patch: Partial<Pick<FormDefinition, "title" | "description">>) {
    useFormQuestionStore.getState().updateForm(patch);
  },
  addQuestion() {
    useFormQuestionStore.getState().addQuestion(createQuestion("short_text", crypto.randomUUID()));
  },
  updateQuestion(id: string, patch: QuestionPatch) {
    const state = useFormQuestionStore.getState();
    const question = state.draft?.questions.find((question) => question.id === id);
    if (!question) return;
    // Updates cannot smuggle settings from a different question type into the draft.
    state.updateQuestion(id, {
      ...question,
      ...(patch.label !== undefined ? { label: patch.label } : {}),
      ...(patch.required !== undefined ? { required: patch.required } : {}),
      ...(question.placeholder !== undefined && patch.placeholder !== undefined
        ? { placeholder: patch.placeholder }
        : {}),
      ...(question.options && patch.options
        ? { options: patch.options.map((option) => ({ ...option })) }
        : {}),
      ...(question.type === "rating" && patch.maxRating !== undefined
        ? { maxRating: patch.maxRating }
        : {}),
    });
  },
  changeQuestionType(id: string, type: QuestionType) {
    const state = useFormQuestionStore.getState();
    const current = state.draft?.questions.find((question) => question.id === id);
    if (!current || current.type === type) return;
    const defaults = createQuestion(type, id, [crypto.randomUUID(), crypto.randomUUID()]);
    state.updateQuestion(id, { ...defaults, label: current.label, required: current.required });
  },
  addOption(id: string) {
    const state = useFormQuestionStore.getState();
    const question = state.draft?.questions.find((question) => question.id === id);
    if (!question?.options) return;
    const optionId = crypto.randomUUID();
    state.updateQuestion(id, {
      ...question,
      options: [
        ...question.options,
        { id: optionId, value: optionId, label: `Option ${question.options.length + 1}` },
      ],
    });
  },
  removeQuestion(id: string) {
    useFormQuestionStore.getState().removeQuestion(id);
  },
  reorderQuestions(sourceId: string, targetId: string) {
    useFormQuestionStore.getState().reorderQuestions(sourceId, targetId);
  },
  loadForm(id: string): ActionResult {
    const state = useFormQuestionStore.getState();
    const saved = state.forms.find((form) => form.id === id);
    if (!saved) return { success: false, error: "This form is no longer available." };
    state.setDraft(cloneForm(saved));
    return { success: true };
  },
};
