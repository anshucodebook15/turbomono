import { create } from "zustand";
import {
  DEFAULT_FORM_BASIC_TITLE,
  DEFAULT_FORM_BASIC_BUTTON_TITLE,
  DEFAULT_FORM_BASIC_QUESTION,
} from "../constants/form-basic.constants";
import type { FormBasicStore } from "../types/form-basic.types";

export const useFormBasicStore = create<FormBasicStore>((set) => ({
  questions: [],
  addQuestion: () => {
    const question = { id: crypto.randomUUID(), ...DEFAULT_FORM_BASIC_QUESTION };
    set((state) => ({ questions: [...state.questions, question] }));
  },
  updateQuestion: (questionId, updates) =>
    set((state) => {
      if (!state.questions.some((question) => question.id === questionId)) return state;

      return {
        questions: state.questions.map((question) =>
          question.id === questionId
            ? {
                ...question,
                label: updates.label ?? question.label,
                placeholder: updates.placeholder ?? question.placeholder,
                type: updates.type ?? question.type,
                required: updates.required ?? question.required,
              }
            : question,
        ),
      };
    }),
  removeQuestion: (questionId) =>
    set((state) => {
      if (!state.questions.some((question) => question.id === questionId)) return state;
      return { questions: state.questions.filter((question) => question.id !== questionId) };
    }),
  settings: {
    title: DEFAULT_FORM_BASIC_TITLE,
    description: "",
    buttonTitle: DEFAULT_FORM_BASIC_BUTTON_TITLE,
  },
  updateTitle: (title) => set((state) => ({ settings: { ...state.settings, title } })),
  updateButtonTitle: (buttonTitle) =>
    set((state) => ({ settings: { ...state.settings, buttonTitle } })),
  updateDescription: (description) =>
    set((state) => ({ settings: { ...state.settings, description } })),
  cancelDraft: () =>
    set({
      questions: [],
      settings: {
        title: DEFAULT_FORM_BASIC_TITLE,
        description: "",
        buttonTitle: DEFAULT_FORM_BASIC_BUTTON_TITLE,
      },
    }),
}));
