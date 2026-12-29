import { z } from "zod";
import { CHOICE_TYPES } from "../constants/form-question.constant";

const optionSchema = z.object({
  id: z.string().min(1),
  label: z.string().trim().min(1, "Each option needs a label."),
  value: z.string().min(1),
});
export const questionSchema = z
  .object({
    id: z.string().min(1),
    type: z.enum([
      "short_text",
      "long_text",
      "email",
      "name",
      "phone",
      "url",
      "number",
      "dropdown",
      "multi_select",
      "single_select",
      "date",
      "time",
      "datetime",
      "rating",
      "password",
      "address",
    ]),
    label: z.string().trim().min(1, "Each question needs a label."),
    required: z.boolean(),
    placeholder: z.string().optional(),
    options: z.array(optionSchema).optional(),
    maxRating: z.number().finite().int().positive().optional(),
  })
  .superRefine((question, context) => {
    if (CHOICE_TYPES.includes(question.type)) {
      if (!question.options?.length)
        context.addIssue({ code: "custom", message: "Choice questions need at least one option." });
      const options = question.options ?? [];
      if (
        new Set(options.map((option) => option.id)).size !== options.length ||
        new Set(options.map((option) => option.value)).size !== options.length
      )
        context.addIssue({ code: "custom", message: "Option IDs and values must be unique." });
    } else if (question.options)
      context.addIssue({ code: "custom", message: "This question type cannot have options." });
    if (question.type === "rating" && !question.maxRating)
      context.addIssue({
        code: "custom",
        message: "Rating maximum must be a positive whole number.",
      });
  });

export const formDefinitionSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().trim().min(1, "Enter a form title."),
    description: z.string(),
    questions: z.array(questionSchema).min(1, "Add at least one question."),
  })
  .superRefine((form, context) => {
    if (new Set(form.questions.map((question) => question.id)).size !== form.questions.length)
      context.addIssue({ code: "custom", message: "Question IDs must be unique." });
  });
