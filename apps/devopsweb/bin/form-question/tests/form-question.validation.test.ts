import { describe, expect, it } from "vitest";
import { createQuestion } from "../utils/form-question.utils";
import { validateAnswers } from "../utils/form-question.validation";
import { formDefinitionSchema } from "../schemas/form-question.schema";
import { QUESTION_TYPES } from "../constants/form-question.constant";
import type { AnswerValue, FormDefinition, QuestionType } from "../types/form-question.types";

const valid: Record<QuestionType, AnswerValue> = {
  short_text: "Hello",
  long_text: "A longer answer",
  email: "alex@example.com",
  name: { firstName: "Alex", lastName: "Morgan" },
  phone: "+91 9876543210",
  url: "https://example.com",
  number: 0,
  dropdown: "a",
  multi_select: ["a", "b"],
  single_select: "b",
  date: "2026-11-05",
  time: "15:30",
  datetime: "2026-11-05T15:30",
  rating: 5,
  password: "a password",
  address: {
    street: "1 Main Road",
    city: "Pune",
    region: "MH",
    postalCode: "411001",
    country: "India",
  },
};
function formFor(type: QuestionType): FormDefinition {
  return {
    id: "form",
    title: "Test",
    description: "",
    questions: [{ ...createQuestion(type, "q", ["a", "b"]), required: true }],
  };
}

describe("reusable answer validation", () => {
  it.each(QUESTION_TYPES)("validates and keeps the typed answer for %s", (type) => {
    const form = formFor(type);
    expect(formDefinitionSchema.safeParse(form).success).toBe(true);
    const result = validateAnswers(form, { q: valid[type], unknown: "ignore" });
    expect(result.errors).toEqual({});
    expect(result.answers).toEqual({ q: valid[type] });
    expect(validateAnswers(form, {}).errors.q).toBe("This question is required.");
  });

  it.each([
    ["email", "bad email"],
    ["url", "javascript:alert(1)"],
    ["url", "invalid"],
    ["number", "12"],
    ["number", Number.NaN],
    ["number", Infinity],
    ["dropdown", "not-an-option"],
    ["multi_select", ["unknown"]],
    ["multi_select", ["a", "a"]],
    ["single_select", "unknown"],
    ["name", { firstName: "Alex" }],
    ["address", { city: "Pune" }],
    ["date", "2026-02-30"],
    ["time", "25:00"],
    ["datetime", "2026-02-30T10:00"],
    ["rating", 0],
    ["rating", 6],
    ["rating", 1.5],
  ] satisfies [QuestionType, AnswerValue][])("rejects invalid %s answers: %j", (type, answer) => {
    const result = validateAnswers(formFor(type), { q: answer });
    expect(result.errors.q).toBeTruthy();
    expect(result.answers).toEqual({});
  });

  it("omits blank optional answers and strips unexpected composite properties", () => {
    const form = formFor("name");
    form.questions[0].required = false;
    expect(validateAnswers(form, { q: "" })).toEqual({ answers: {}, errors: {} });
    expect(
      validateAnswers(form, { q: { firstName: " Alex ", extra: "discard" } }).answers.q,
    ).toEqual({ firstName: "Alex", lastName: "" });
  });

  it("blocks invalid definitions and empty choices", () => {
    const form = formFor("dropdown");
    form.questions[0].options = [];
    expect(formDefinitionSchema.safeParse(form).success).toBe(false);
    const rating = formFor("rating");
    rating.questions[0].maxRating = -1;
    expect(formDefinitionSchema.safeParse(rating).success).toBe(false);
  });
});
