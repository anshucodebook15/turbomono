import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function PhoneField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="tel" />;
}
