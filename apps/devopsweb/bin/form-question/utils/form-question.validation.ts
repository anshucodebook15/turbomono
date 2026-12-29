import { z } from "zod";
import {
  ADDRESS_FIELDS,
  CHOICE_TYPES,
  NAME_FIELDS,
  QUESTION_LABELS,
} from "../constants/form-question.constant";
import type {
  Answers,
  AnswerValue,
  FormDefinition,
  Question,
  ValidationErrors,
} from "../types/form-question.types";

function isEmpty(value: AnswerValue | undefined) {
  return (
    value === undefined ||
    (typeof value === "string" && !value.trim()) ||
    (Array.isArray(value) && !value.length) ||
    (value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.values(value).every((part) => typeof part === "string" && !part.trim()))
  );
}
function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function isTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?$/.test(value);
}

export function validateAnswers(
  form: FormDefinition,
  answers: Answers,
): { answers: Answers; errors: ValidationErrors } {
  const errors: ValidationErrors = {};
  const cleaned: Answers = {};
  for (const question of form.questions) {
    const value = answers[question.id];
    if (!Object.prototype.hasOwnProperty.call(QUESTION_LABELS, question.type)) {
      errors[question.id] = "Unsupported question type.";
      continue;
    }
    if (isEmpty(value)) {
      if (question.required) errors[question.id] = "This question is required.";
      continue;
    }
    const error = validateAnswer(question, value!);
    if (error) errors[question.id] = error;
    else if (question.type === "address" || question.type === "name") {
      const fields = question.type === "address" ? ADDRESS_FIELDS : NAME_FIELDS;
      const composite = value as Record<string, string>;
      cleaned[question.id] = Object.fromEntries(
        Object.keys(fields).map((key) => [key, composite[key]?.trim() ?? ""]),
      );
    } else
      cleaned[question.id] =
        typeof value === "string" && question.type !== "password"
          ? value.trim()
          : structuredClone(value!);
  }
  return { answers: cleaned, errors };
}

function validateAnswer(question: Question, value: AnswerValue): string | undefined {
  if (question.type === "address" || question.type === "name") {
    const parsed = z.record(z.string(), z.string()).safeParse(value);
    if (!parsed.success) return "Enter a valid structured answer.";
    const fields = question.type === "address" ? ADDRESS_FIELDS : NAME_FIELDS;
    if (question.required && Object.keys(fields).some((key) => !parsed.data[key]?.trim()))
      return "Complete all required parts of this question.";
    return;
  }
  if (CHOICE_TYPES.includes(question.type)) {
    const options = question.options?.map((option) => option.value) ?? [];
    if (question.type === "multi_select") {
      if (
        !Array.isArray(value) ||
        new Set(value).size !== value.length ||
        value.some((selected) => typeof selected !== "string" || !options.includes(selected))
      )
        return "Choose only the configured options.";
    } else if (typeof value !== "string" || !options.includes(value))
      return "Choose a configured option.";
    return;
  }
  if (question.type === "number" || question.type === "rating") {
    if (!z.number().finite().safeParse(value).success) return "Enter a valid number.";
    if (
      question.type === "rating" &&
      (typeof value !== "number" ||
        !Number.isInteger(value) ||
        value < 1 ||
        value > (question.maxRating ?? 5))
    )
      return `Choose a whole-number rating from 1 to ${question.maxRating ?? 5}.`;
    return;
  }
  if (typeof value !== "string") return "Enter a text value.";
  if (question.type === "email" && !z.email().safeParse(value.trim()).success)
    return "Enter a valid email address.";
  if (question.type === "url") {
    try {
      const url = new URL(value.trim());
      if (!["http:", "https:"].includes(url.protocol)) return "Enter an HTTP or HTTPS URL.";
    } catch {
      return "Enter a valid URL.";
    }
  }
  if (question.type === "date" && !isDate(value)) return "Enter a valid date.";
  if (question.type === "time" && !isTime(value)) return "Enter a valid time.";
  if (question.type === "datetime") {
    const [date, time, extra] = value.split("T");
    if (extra !== undefined || !isDate(date) || !time || !isTime(time))
      return "Enter a valid date and time.";
  }
}
