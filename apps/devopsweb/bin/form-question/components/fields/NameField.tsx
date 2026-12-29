import { NAME_FIELDS } from "../../constants/form-question.constant";
import { CompositeField } from "./CompositeField";
import type { QuestionFieldProps } from "../../types/form-question.types";

export function NameField(props: QuestionFieldProps) {
  return <CompositeField {...props} fields={NAME_FIELDS} />;
}
