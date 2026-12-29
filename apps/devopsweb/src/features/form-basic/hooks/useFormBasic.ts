"use client";

import { useFormBasicStore } from "../store/form-basic.store";
import { formBasicService } from "../services/form-basic.service";
import {
  DEFAULT_FORM_BASIC_BUTTON_TITLE,
  DEFAULT_FORM_BASIC_TITLE,
} from "../constants/form-basic.constants";
import { getFormBasicDisplayTitle } from "../utils/form-basic.utils";

export function useFormBasic() {
  const questions = useFormBasicStore((state) => state.questions);
  const title = useFormBasicStore((state) => state.settings.title);
  const buttonTitle = useFormBasicStore((state) => state.settings.buttonTitle);
  const updateButtonTitle = useFormBasicStore((state) => state.updateButtonTitle);
  const description = useFormBasicStore((state) => state.settings.description);
  const updateTitle = useFormBasicStore((state) => state.updateTitle);
  const updateDescription = useFormBasicStore((state) => state.updateDescription);

  return {
    questions,
    addQuestion: formBasicService.addQuestion,
    updateQuestion: formBasicService.updateQuestion,
    removeQuestion: formBasicService.removeQuestion,
    cancelDraft: formBasicService.cancelDraft,
    hasUnsavedChanges:
      questions.length > 0 ||
      title !== DEFAULT_FORM_BASIC_TITLE ||
      description !== "" ||
      buttonTitle !== DEFAULT_FORM_BASIC_BUTTON_TITLE,
    title,
    buttonTitle,
    displayButtonTitle: buttonTitle.trim() || DEFAULT_FORM_BASIC_BUTTON_TITLE,
    updateButtonTitle,
    description,
    displayTitle: getFormBasicDisplayTitle(title),
    updateTitle,
    updateDescription,
  };
}
