import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function DateField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="date" />;
}
