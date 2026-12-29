import { useId } from "react";
import { ShortTextField } from "./fields/ShortTextField";
import { EmailField } from "./fields/EmailField";
import { SelectField } from "./fields/SelectField";
import { AddressField } from "./fields/AddressField";
import { LongTextField } from "./fields/LongTextField";
import { NameField } from "./fields/NameField";
import { PhoneField } from "./fields/PhoneField";
import { UrlField } from "./fields/UrlField";
import { NumberField } from "./fields/NumberField";
import { MultiSelectField } from "./fields/MultiSelectField";
import { SingleSelectField } from "./fields/SingleSelectField";
import { DateField } from "./fields/DateField";
import { TimeField } from "./fields/TimeField";
import { DateTimeField } from "./fields/DateTimeField";
import { RatingField } from "./fields/RatingField";
import { PasswordField } from "./fields/PasswordField";
import type { ComponentType } from "react";
import type { QuestionFieldProps, QuestionType } from "../types/form-question.types";

const FIELD_REGISTRY: Record<QuestionType, ComponentType<QuestionFieldProps>> = {
  short_text: ShortTextField,
  email: EmailField,
  dropdown: SelectField,
  address: AddressField,
  long_text: LongTextField,
  name: NameField,
  phone: PhoneField,
  url: UrlField,
  number: NumberField,
  multi_select: MultiSelectField,
  single_select: SingleSelectField,
  date: DateField,
  time: TimeField,
  datetime: DateTimeField,
  rating: RatingField,
  password: PasswordField,
};

export function QuestionRenderer({
  question,
  value,
  onChange,
  error,
}: Pick<QuestionFieldProps, "question" | "value" | "onChange"> & { error?: string }) {
  const inputId = useId();
  const Field = Object.prototype.hasOwnProperty.call(FIELD_REGISTRY, question.type)
    ? FIELD_REGISTRY[question.type]
    : undefined;
  if (!Field)
    return <p role="alert">Unsupported question type. Choose a supported type in the editor.</p>;
  return (
    <fieldset
      className="min-w-0 space-y-2"
      aria-describedby={error ? `${inputId}-error` : undefined}
    >
      <legend className="mb-2 text-sm font-medium break-words">
        {question.label.trim() || "Untitled question"}
        {question.required && <span aria-label="required"> *</span>}
      </legend>
      <Field
        key={question.type}
        question={question}
        value={value}
        onChange={onChange}
        inputId={inputId}
        errorId={error ? `${inputId}-error` : undefined}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-sm font-medium" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
