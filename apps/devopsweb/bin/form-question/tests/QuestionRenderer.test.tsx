import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { QuestionRenderer } from "../components/QuestionRenderer";
import { QUESTION_TYPES } from "../constants/form-question.constant";
import { createQuestion } from "../utils/form-question.utils";
import type { QuestionType } from "../types/form-question.types";

it.each(QUESTION_TYPES)("renders configured %s fields", (type) => {
  const question = createQuestion(type, "question", ["option-a", "option-b"]);
  render(<QuestionRenderer question={question} value={undefined} onChange={vi.fn()} />);
  expect(screen.getByRole("group", { name: question.label })).toBeInTheDocument();
  if (type === "address")
    expect(screen.getByRole("textbox", { name: "Street address" })).toBeInTheDocument();
  else if (type === "name")
    expect(screen.getByRole("textbox", { name: "First name" })).toBeInTheDocument();
  else if (type === "single_select" || type === "multi_select")
    expect(screen.getAllByRole(type === "single_select" ? "radio" : "checkbox")).toHaveLength(2);
  else expect(screen.getByLabelText(question.label)).toBeInTheDocument();
});

it("has a safe fallback for unknown question types", () => {
  render(
    <QuestionRenderer
      question={{ ...createQuestion("short_text", "q"), type: "unknown" as QuestionType }}
      value={undefined}
      onChange={vi.fn()}
    />,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("Unsupported question type");
});
