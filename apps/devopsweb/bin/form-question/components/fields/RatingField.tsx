import { NativeField } from "./NativeField";
import type { QuestionFieldProps } from "../../types/form-question.types";
export function RatingField(props: QuestionFieldProps) {
  return (
    <div>
      <p className="text-xs opacity-65">
        Choose a whole number from 1 to {props.question.maxRating ?? 5}.
      </p>
      <NativeField {...props} inputType="number" />
    </div>
  );
}
