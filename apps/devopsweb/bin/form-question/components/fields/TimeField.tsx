import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function TimeField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="time" />;
}
