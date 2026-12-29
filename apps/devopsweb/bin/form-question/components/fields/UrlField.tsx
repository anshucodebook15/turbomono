import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function UrlField(props: QuestionFieldProps) {
  return <NativeField {...props} inputType="url" />;
}
