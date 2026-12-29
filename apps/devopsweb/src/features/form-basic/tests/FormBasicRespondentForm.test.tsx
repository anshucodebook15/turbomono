import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { FormBasicRespondentForm } from "../components/FormBasicRespondentForm";
import type { FormBasicResponse, FormBasicSavedForm } from "../types/form-basic.types";

it("provides accessible display fallbacks and omits whitespace-only description", () => {
  render(
    <FormBasicRespondentForm
      onSubmitResponse={vi.fn()}
      form={{
        id: "form",
        createdAt: "2026-11-18T09:00:00.000Z",
        settings: { title: " ", description: " ", buttonTitle: " " },
        questions: [
          { id: "question", label: " ", placeholder: "Answer", type: "short-text", required: true },
        ],
      }}
    />,
  );
  expect(screen.getByRole("heading", { level: 1, name: "Untitled form" })).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Question 1" })).toHaveAttribute(
    "placeholder",
    "Answer",
  );
  expect(screen.getByRole("textbox", { name: "Question 1" })).toBeRequired();
  expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  expect(screen.getByRole("form")).toHaveAccessibleName("Untitled form");
});

it("disables inputs and guards repeated submit events until persistence resolves", async () => {
  const user = userEvent.setup();
  const form: FormBasicSavedForm = {
    id: "form",
    createdAt: "2026-11-18T09:00:00.000Z",
    settings: { title: "Contact", description: "", buttonTitle: "Send" },
    questions: [{ id: "name", label: "Name", placeholder: "", type: "short-text", required: true }],
  };
  let complete!: (response: FormBasicResponse) => void;
  const onSubmitResponse = vi.fn(
    () =>
      new Promise<FormBasicResponse>((resolve) => {
        complete = resolve;
      }),
  );
  render(<FormBasicRespondentForm form={form} onSubmitResponse={onSubmitResponse} />);
  await user.type(screen.getByLabelText("Name"), "Sam");
  const responseForm = screen.getByRole("form");
  fireEvent.submit(responseForm);
  fireEvent.submit(responseForm);
  expect(onSubmitResponse).toHaveBeenCalledOnce();
  expect(onSubmitResponse).toHaveBeenCalledWith({ formId: "form", answers: { name: "Sam" } });
  expect(screen.getByLabelText("Name")).toBeDisabled();
  expect(screen.getByRole("button", { name: "Submitting…" })).toBeDisabled();
  expect(screen.queryByRole("heading", { name: "Response submitted" })).not.toBeInTheDocument();
  await act(async () =>
    complete({
      id: "response",
      formId: "form",
      submittedAt: form.createdAt,
      answers: { name: "Sam" },
    }),
  );
  expect(screen.getByRole("heading", { name: "Response submitted" })).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Send" })).not.toBeInTheDocument();
  fireEvent.submit(responseForm);
  expect(onSubmitResponse).toHaveBeenCalledOnce();
});
