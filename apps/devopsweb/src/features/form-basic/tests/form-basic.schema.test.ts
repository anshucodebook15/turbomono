import { expect, it } from "vitest";
import {
  formBasicCreateFormSchema,
  formBasicQuestionSchema,
  formBasicResponseSchema,
  formBasicSavedFormSchema,
  formBasicSettingsSchema,
} from "../schemas/form-basic.schema";

const definition = {
  settings: { title: " Contact us ", description: "", buttonTitle: "" },
  questions: [
    { id: "question-1", label: " Email ", placeholder: "", type: "email", required: true },
  ],
};

it("validates creation independently of permissive draft editing", () => {
  const draftSettings = { ...definition.settings, title: "  " };
  const draftQuestion = { ...definition.questions[0], label: "  " };
  expect(formBasicSettingsSchema.safeParse(draftSettings).success).toBe(true);
  expect(formBasicQuestionSchema.safeParse(draftQuestion).success).toBe(true);
  expect(
    formBasicCreateFormSchema.safeParse({ ...definition, settings: draftSettings }).success,
  ).toBe(false);
  expect(formBasicCreateFormSchema.safeParse({ ...definition, questions: [] }).success).toBe(false);
  expect(
    formBasicCreateFormSchema.safeParse({ ...definition, questions: [draftQuestion] }).success,
  ).toBe(false);
  expect(
    formBasicCreateFormSchema.safeParse({
      ...definition,
      questions: [definition.questions[0], definition.questions[0]],
    }).success,
  ).toBe(false);
});

it("parses independent saved definitions with required identity and timestamp metadata", () => {
  const saved = formBasicSavedFormSchema.parse({
    ...definition,
    id: "form-1",
    createdAt: "2026-11-18T09:00:00.000Z",
  });
  expect(saved.settings.title).toBe(" Contact us ");
  saved.questions[0].label = "Changed snapshot";
  expect(definition.questions[0].label).toBe(" Email ");
  expect(formBasicSavedFormSchema.safeParse(definition).success).toBe(false);
  expect(formBasicSavedFormSchema.safeParse({ ...saved, createdAt: "invalid" }).success).toBe(
    false,
  );
});

it("requires response identity, form identity, timestamp, and string answers keyed by question ID", () => {
  const response = {
    id: "response-1",
    formId: "form-1",
    submittedAt: "2026-11-18T09:00:00.000Z",
    answers: { "question-1": "person@example.com", "question-2": "00123" },
  };
  expect(formBasicResponseSchema.parse(response)).toEqual(response);
  expect(formBasicResponseSchema.safeParse({ ...response, formId: "" }).success).toBe(false);
  expect(
    formBasicResponseSchema.safeParse({ ...response, answers: { "question-1": 123 } }).success,
  ).toBe(false);
});
