import { z } from "zod";
import {
  FORM_BASIC_QUESTION_TYPES,
  FORM_BASIC_STORAGE_VERSION,
} from "../constants/form-basic.constants";

export const formBasicSettingsSchema = z.object({
  title: z.string(),
  description: z.string(),
  buttonTitle: z.string(),
});

export const formBasicQuestionSchema = z.object({
  id: z.string().min(1),
  label: z.string(),
  placeholder: z.string(),
  type: z.enum(FORM_BASIC_QUESTION_TYPES),
  required: z.boolean(),
});

export const formBasicQuestionUpdatesSchema = formBasicQuestionSchema.omit({ id: true }).partial();

export const formBasicCreateFormSchema = z.object({
  settings: formBasicSettingsSchema.extend({
    title: z.string().refine((title) => title.trim().length > 0, "Enter a form title."),
  }),
  questions: z
    .array(
      formBasicQuestionSchema.extend({
        label: z.string().refine((label) => label.trim().length > 0, "Enter a question label."),
      }),
    )
    .min(1, "Add at least one question.")
    .refine(
      (questions) => new Set(questions.map((question) => question.id)).size === questions.length,
      "Question IDs must be unique.",
    ),
});

export const formBasicSavedFormSchema = formBasicCreateFormSchema.extend({
  id: z.string().min(1),
  createdAt: z.iso.datetime(),
});

export const formBasicSubmitResponseSchema = z.object({
  formId: z.string().min(1),
  answers: z.record(z.string().min(1), z.string()),
});

export function createFormBasicAnswersSchema(questions: z.infer<typeof formBasicQuestionSchema>[]) {
  const fields = questions.map((question, index) => {
    const label = question.label.trim() || `Question ${index + 1}`;
    let answer = z.string().min(question.required ? 1 : 0, `${label} is required.`);

    if (question.type === "email") {
      const email = z.email({ pattern: z.regexes.html5Email });
      answer = answer.refine((value) => value === "" || email.safeParse(value).success, {
        message: `Enter a valid email address for ${label}.`,
      });
    }
    if (question.type === "phone-number") {
      answer = answer.refine(
        (value) =>
          value === "" ||
          (/^-?(?:\d+|\d*\.\d+)(?:[eE][+-]?\d+)?$/.test(value) && Number.isFinite(Number(value))),
        { message: `Enter a valid number for ${label}.` },
      );
    }

    return [question.id, answer.prefault("")] as const;
  });
  return z.strictObject(Object.fromEntries(fields));
}

export const formBasicResponseSchema = formBasicSubmitResponseSchema.extend({
  id: z.string().min(1),
  submittedAt: z.iso.datetime(),
});

export const formBasicStorageRecordSchema = z.discriminatedUnion("kind", [
  z.object({
    version: z.literal(FORM_BASIC_STORAGE_VERSION),
    kind: z.literal("form"),
    data: formBasicSavedFormSchema,
  }),
  z.object({
    version: z.literal(FORM_BASIC_STORAGE_VERSION),
    kind: z.literal("response"),
    data: formBasicResponseSchema,
  }),
]);
