export type QuestionType =
  | "short_text"
  | "long_text"
  | "email"
  | "name"
  | "phone"
  | "url"
  | "number"
  | "dropdown"
  | "multi_select"
  | "single_select"
  | "date"
  | "time"
  | "datetime"
  | "rating"
  | "password"
  | "address";

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}
export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: QuestionOption[];
  maxRating?: number;
}
export interface FormDefinition {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}
export type AnswerValue = string | number | string[] | Record<string, string>;
export type Answers = Record<string, AnswerValue>;
export type ValidationErrors = Record<string, string>;
export interface FormResponse {
  id: string;
  formId: string;
  submittedAt: string;
  answers: Answers;
  definition: FormDefinition;
}
export type QuestionPatch = Partial<
  Pick<Question, "label" | "required" | "placeholder" | "options" | "maxRating">
>;
export type ActionResult =
  | { success: true }
  | { success: false; error: string; errors?: ValidationErrors };

export interface FormQuestionStore {
  forms: FormDefinition[];
  draft: FormDefinition | null;
  responses: FormResponse[];
  setDraft: (form: FormDefinition) => void;
  updateForm: (patch: Partial<Pick<FormDefinition, "title" | "description">>) => void;
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, question: Question) => void;
  removeQuestion: (id: string) => void;
  reorderQuestions: (sourceId: string, targetId: string) => void;
  saveForm: (form: FormDefinition) => void;
  submitResponse: (response: FormResponse) => void;
}
export interface QuestionFieldProps {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
  inputId: string;
  errorId?: string;
}
