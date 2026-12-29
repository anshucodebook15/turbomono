import { create } from "zustand";
import type { FormQuestionStore } from "../types/form-question.types";

export const useFormQuestionStore = create<FormQuestionStore>((set) => ({
  forms: [],
  draft: null,
  responses: [],
  setDraft: (draft) => set(() => ({ draft })),
  updateForm: (patch) =>
    set((state) => (state.draft ? { draft: { ...state.draft, ...patch } } : {})),
  addQuestion: (question) =>
    set((state) =>
      state.draft
        ? { draft: { ...state.draft, questions: [...state.draft.questions, question] } }
        : {},
    ),
  updateQuestion: (id, question) =>
    set((state) =>
      state.draft
        ? {
            draft: {
              ...state.draft,
              questions: state.draft.questions.map((existing) =>
                existing.id === id ? question : existing,
              ),
            },
          }
        : {},
    ),
  removeQuestion: (id) =>
    set((state) =>
      state.draft
        ? {
            draft: {
              ...state.draft,
              questions: state.draft.questions.filter((question) => question.id !== id),
            },
          }
        : {},
    ),
  reorderQuestions: (sourceId, targetId) =>
    set((state) => {
      if (!state.draft || sourceId === targetId) return {};
      const questions = [...state.draft.questions];
      const source = questions.findIndex((question) => question.id === sourceId);
      const target = questions.findIndex((question) => question.id === targetId);
      if (source < 0 || target < 0) return {};
      const [question] = questions.splice(source, 1);
      questions.splice(target, 0, question);
      return { draft: { ...state.draft, questions } };
    }),
  saveForm: (form) =>
    set((state) => ({
      forms: state.forms.some((saved) => saved.id === form.id)
        ? state.forms.map((saved) => (saved.id === form.id ? form : saved))
        : [...state.forms, form],
    })),
  submitResponse: (response) => set((state) => ({ responses: [...state.responses, response] })),
}));
