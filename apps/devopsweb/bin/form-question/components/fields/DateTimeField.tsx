import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function DateTimeField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="datetime-local" />;
}
