import type { z } from "zod";
import type {
  formBasicSettingsSchema,
  formBasicQuestionSchema,
  formBasicQuestionUpdatesSchema,
  formBasicCreateFormSchema,
  formBasicSavedFormSchema,
  formBasicSubmitResponseSchema,
  formBasicResponseSchema,
  formBasicStorageRecordSchema,
} from "../schemas/form-basic.schema";

export type FormBasicSettings = z.infer<typeof formBasicSettingsSchema>;

export type FormBasicQuestion = z.infer<typeof formBasicQuestionSchema>;
export type FormBasicQuestionType = FormBasicQuestion["type"];
export type FormBasicQuestionUpdates = z.infer<typeof formBasicQuestionUpdatesSchema>;

export type FormBasicCreateFormInput = z.infer<typeof formBasicCreateFormSchema>;
export type FormBasicSavedForm = z.infer<typeof formBasicSavedFormSchema>;
export type FormBasicSubmitResponseInput = z.infer<typeof formBasicSubmitResponseSchema>;
export type FormBasicResponse = z.infer<typeof formBasicResponseSchema>;
export type FormBasicStorageRecord = z.infer<typeof formBasicStorageRecordSchema>;

export interface FormBasicSavedData {
  forms: FormBasicSavedForm[];
  responses: FormBasicResponse[];
}

export type FormBasicStorageStatus = "idle" | "loading" | "ready" | "error";

export interface FormBasicSavedFormsStore extends FormBasicSavedData {
  storageStatus: FormBasicStorageStatus;
  storageError: string | null;
  replaceSavedData: (data: FormBasicSavedData) => void;
  addSavedForm: (form: FormBasicSavedForm) => void;
  addResponse: (response: FormBasicResponse) => void;
  setStorageStatus: (status: FormBasicStorageStatus, error?: string) => void;
}

export interface FormBasicSavedFormsActions extends Pick<
  FormBasicCreationActions,
  "createForm" | "getForm" | "submitResponse"
> {
  initializeStorage: () => Promise<void>;
  saveResponse: (response: FormBasicResponse) => Promise<FormBasicResponse>;
}

// Persistence-backed methods resolve after storage succeeds and reject on validation/storage errors.
export interface FormBasicCreationActions {
  createForm: (input: FormBasicCreateFormInput) => Promise<FormBasicSavedForm>;
  getForm: (formId: string) => Promise<FormBasicSavedForm | null>;
  cancelDraft: () => void;
  submitResponse: (input: FormBasicSubmitResponseInput) => Promise<FormBasicResponse>;
}
export interface FormBasicQuestionActions {
  addQuestion: () => void;
  updateQuestion: (questionId: string, updates: FormBasicQuestionUpdates) => void;
  removeQuestion: (questionId: string) => void;
}

export type FormBasicStore = FormBasicQuestionActions & {
  questions: FormBasicQuestion[];
  settings: FormBasicSettings;
  updateTitle: (title: string) => void;
  updateDescription: (description: string) => void;
  updateButtonTitle: (buttonTitle: string) => void;
  cancelDraft: FormBasicCreationActions["cancelDraft"];
};

export interface FormBasicActionsProps {
  settings: FormBasicSettings;
  questions: FormBasicQuestion[];
  hasUnsavedChanges: boolean;
  isStorageLoading: boolean;
  storageError: string | null;
  onCreateForm: FormBasicCreationActions["createForm"];
  onCancel: () => void;
}

export type FormBasicSettingsProps = {
  title: string;
  description: string;
  buttonTitle: string;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  onButtonTitleChange: (buttonTitle: string) => void;
};
export type FormBasicPreviewProps = {
  title: string;
  description: string;
  buttonTitle: string;
  questions: FormBasicQuestion[];
};

export interface FormBasicRespondentProps {
  formId: string;
}

export interface FormBasicRespondentFormProps {
  form: FormBasicSavedForm;
  onSubmitResponse: FormBasicCreationActions["submitResponse"];
}

export type FormBasicDataFlowTestProps = {
  settings: FormBasicSettings;
  questions: FormBasicQuestion[];
};

export interface FormBasicPreviewFieldProps {
  question: FormBasicQuestion;
  position: number;
}

export interface FormBasicQuestionPanelProps {
  questions: FormBasicQuestion[];
  onAddQuestion: () => void;
  onUpdateQuestion: FormBasicQuestionActions["updateQuestion"];
  onRemoveQuestion: FormBasicQuestionActions["removeQuestion"];
}

export interface FormBasicQuestionSelectorProps {
  question: FormBasicQuestion;
  position: number;
  onUpdateQuestion: FormBasicQuestionActions["updateQuestion"];
  onRemoveQuestion: FormBasicQuestionActions["removeQuestion"];
}

export interface FormBuilderScreenProps extends FormBasicQuestionActions {
  title: string;
  description: string;
  buttonTitle: string;
  displayTitle: string;
  displayButtonTitle: string;
  questions: FormBasicQuestion[];
  updateTitle: FormBasicSettingsProps["onTitleChange"];
  updateDescription: FormBasicSettingsProps["onDescriptionChange"];
  updateButtonTitle: FormBasicSettingsProps["onButtonTitleChange"];
  hasUnsavedChanges: boolean;
  isStorageLoading: boolean;
  storageError: string | null;
  onCreateForm: FormBasicCreationActions["createForm"];
  onCancel: () => void;
}

export interface FormSubmissionScreenProps {
  form: FormBasicSavedForm | null;
  isLoading: boolean;
  storageError: string | null;
  onRetry: FormBasicSavedFormsActions["initializeStorage"];
  onSubmitResponse: FormBasicCreationActions["submitResponse"];
}

export interface FormResponsesScreenProps {
  formId?: string;
}

export interface FormEditScreenProps {
  formId?: string;
}

export interface FormBasicTableListProps {
  forms: readonly FormBasicSavedForm[];
}
