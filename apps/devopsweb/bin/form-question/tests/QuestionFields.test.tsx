import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { QuestionRenderer } from "../components/QuestionRenderer";
import { createQuestion } from "../utils/form-question.utils";
import type { AnswerValue, QuestionType } from "../types/form-question.types";

function Harness({ type }: { type: QuestionType }) {
  const [value, setValue] = useState<AnswerValue | undefined>();
  return (
    <>
      <QuestionRenderer
        question={createQuestion(type, "q", ["a", "b"])}
        value={value}
        onChange={setValue}
      />
      <output data-testid="answer">{JSON.stringify(value)}</output>
    </>
  );
}

it("collects numeric values rather than numeric strings", async () => {
  const user = userEvent.setup();
  render(<Harness type="number" />);
  await user.type(screen.getByRole("spinbutton"), "12.5");
  expect(screen.getByTestId("answer")).toHaveTextContent("12.5");
  expect(screen.getByTestId("answer").textContent).toBe("12.5");
});

it("collects multiple choices as an array of stable values", async () => {
  const user = userEvent.setup();
  render(<Harness type="multi_select" />);
  await user.click(screen.getByRole("checkbox", { name: "Option 1" }));
  await user.click(screen.getByRole("checkbox", { name: "Option 2" }));
  expect(screen.getByTestId("answer").textContent).toBe('["a","b"]');
  await user.click(screen.getByRole("checkbox", { name: "Option 1" }));
  expect(screen.getByTestId("answer").textContent).toBe('["b"]');
});

it("collects first and last name under one structured answer", async () => {
  const user = userEvent.setup();
  render(<Harness type="name" />);
  await user.type(screen.getByRole("textbox", { name: "First name" }), "Alex");
  await user.type(screen.getByRole("textbox", { name: "Last name" }), "Morgan");
  expect(JSON.parse(screen.getByTestId("answer").textContent!)).toEqual({
    firstName: "Alex",
    lastName: "Morgan",
  });
});

it.each([
  ["date", "2026-11-05"],
  ["time", "15:30"],
  ["datetime", "2026-11-05T15:30"],
] as const)("collects %s as a string", (type, value) => {
  render(<Harness type={type} />);
  fireEvent.change(
    screen.getByLabelText(type === "datetime" ? "Date & time" : type === "date" ? "Date" : "Time"),
    { target: { value } },
  );
  expect(JSON.parse(screen.getByTestId("answer").textContent!)).toBe(value);
});
