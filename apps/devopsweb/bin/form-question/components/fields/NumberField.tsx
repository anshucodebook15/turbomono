import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function NumberField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="number" />;
}
