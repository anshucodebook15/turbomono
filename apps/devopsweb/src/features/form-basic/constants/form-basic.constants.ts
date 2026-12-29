export const DEFAULT_FORM_BASIC_TITLE = "My first form";
export const UNTITLED_FORM_BASIC_TITLE = "Untitled form";
export const DEFAULT_FORM_BASIC_BUTTON_TITLE = "Submit";
export const FORM_BASIC_STORAGE_PREFIX = "form-basic:local:";
export const FORM_BASIC_STORAGE_VERSION = 1;

export const FORM_BASIC_QUESTION_TYPES = [
  "short-text",
  "long-text",
  "phone-number",
  "email",
] as const;

export const DEFAULT_FORM_BASIC_QUESTION = {
  label: "Untitled question",
  placeholder: "",
  type: "short-text",
  required: false,
} as const;

export const FORM_BASIC_QUESTION_TYPE_LABELS = {
  "short-text": "Short Text",
  "long-text": "Long Text",
  "phone-number": "Phone Number",
  email: "Email",
} as const;
