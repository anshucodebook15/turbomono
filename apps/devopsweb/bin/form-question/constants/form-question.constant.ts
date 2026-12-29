import type { QuestionType } from "../types/form-question.types";

export const QUESTION_LABELS: Record<QuestionType, string> = {
  short_text: "Short text",
  long_text: "Long text",
  email: "Email",
  name: "Name",
  phone: "Phone",
  url: "URL",
  number: "Number",
  dropdown: "Dropdown",
  multi_select: "Multi select",
  single_select: "Single select",
  date: "Date",
  time: "Time",
  datetime: "Date & time",
  rating: "Rating",
  password: "Password",
  address: "Address",
};
export const QUESTION_TYPES = Object.keys(QUESTION_LABELS) as QuestionType[];
export const CHOICE_TYPES: QuestionType[] = ["dropdown", "multi_select", "single_select"];
export const ADDRESS_FIELDS = {
  street: "Street address",
  city: "City",
  region: "State / Region",
  postalCode: "Postal code",
  country: "Country",
};
export const NAME_FIELDS = { firstName: "First name", lastName: "Last name" };
export const FIELD_CLASS =
  "mt-1 w-full rounded-lg border border-current/25 bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2";
export const BUTTON_CLASS =
  "rounded-lg border border-current/25 px-3 py-2 text-sm transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";
