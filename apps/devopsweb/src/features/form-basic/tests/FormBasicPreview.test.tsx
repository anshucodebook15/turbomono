import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { FormBasicPreview } from "../components/FormBasicPreview";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";
import type { FormBasicQuestion } from "../types/form-basic.types";

const question: FormBasicQuestion = {
  id: "first",
  label: "Your name",
  placeholder: "Enter name",
  type: "short-text",
  required: false,
};
const settings = { title: "Contact", description: "Get in touch", buttonTitle: "Check" };

it("renders the four control types, order, fallback label, placeholder and required flag", () => {
  render(
    <FormBasicPreview
      {...settings}
      questions={[
        question,
        { ...question, id: "long", type: "long-text", label: "Message" },
        { ...question, id: "phone", type: "phone-number", label: "Phone" },
        { ...question, id: "email", type: "email", label: "   ", required: true },
      ]}
    />,
  );
  expect(screen.getByLabelText("Your name")).toHaveAttribute("type", "text");
  expect(screen.getByLabelText("Message").tagName).toBe("TEXTAREA");
  expect(screen.getByLabelText("Phone")).toHaveAttribute("type", "number");
  expect(screen.getByLabelText("Question 4")).toHaveAttribute("type", "email");
  expect(screen.getByLabelText("Question 4")).toBeRequired();
  expect(screen.getByLabelText("Your name")).toHaveAttribute("placeholder", "Enter name");
  expect(screen.queryByText("Your form starts here")).not.toBeInTheDocument();
  expect(
    Array.from(screen.getByRole("form").querySelectorAll("input,textarea")).map((input) =>
      input.getAttribute("name"),
    ),
  ).toEqual(["first", "long", "phone", "email"]);
});

it("preserves answers across configuration edits and reordering, clearing on type change or deletion", async () => {
  const user = userEvent.setup();
  const second = { ...question, id: "second", label: "Other" };
  const { rerender } = render(<FormBasicPreview {...settings} questions={[question, second]} />);
  await user.type(screen.getByLabelText("Your name"), "Alice");
  await user.type(screen.getByLabelText("Other"), "Bob");
  const edited = { ...question, label: "Full name", placeholder: "New hint", required: true };
  rerender(<FormBasicPreview {...settings} title="Updated title" questions={[second, edited]} />);
  expect(screen.getByLabelText("Full name")).toHaveValue("Alice");
  expect(screen.getByLabelText("Full name")).toBeRequired();
  rerender(
    <FormBasicPreview {...settings} questions={[{ ...edited, type: "long-text" }, second]} />,
  );
  expect(screen.getByLabelText("Full name")).toHaveValue("");
  expect(screen.getByLabelText("Other")).toHaveValue("Bob");
  rerender(<FormBasicPreview {...settings} questions={[second]} />);
  rerender(<FormBasicPreview {...settings} questions={[question, second]} />);
  expect(screen.getByLabelText("Your name")).toHaveValue("");
  expect(screen.getByLabelText("Other")).toHaveValue("Bob");
});

it("validates required and email inputs locally, clearing success after answers or configuration change", async () => {
  const user = userEvent.setup();
  const email = { ...question, type: "email" as const, label: "Email", required: true };
  const optional = { ...question, id: "optional", label: "Optional" };
  const questions = [email, optional];
  const previousResponses = useFormBasicSavedFormsStore.getState().responses;
  const storedRecordCount = localStorage.length;
  const { rerender } = render(<FormBasicPreview {...settings} questions={questions} />);
  const form = screen.getByRole("form") as HTMLFormElement;
  await user.click(screen.getByRole("button", { name: "Check" }));
  expect(form.checkValidity()).toBe(false);
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  await user.type(screen.getByLabelText("Email"), "invalid");
  await user.click(screen.getByRole("button", { name: "Check" }));
  expect(screen.getByLabelText("Email")).toBeInvalid();
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  await user.clear(screen.getByLabelText("Email"));
  await user.type(screen.getByLabelText("Email"), "a@example.com");
  expect(form.checkValidity()).toBe(true);
  await user.click(screen.getByRole("button", { name: "Check" }));
  expect(screen.getByRole("status")).toHaveTextContent("not been saved or sent");
  expect(fireEvent.submit(form)).toBe(false);
  expect(useFormBasicSavedFormsStore.getState().responses).toBe(previousResponses);
  expect(localStorage.length).toBe(storedRecordCount);
  await user.type(screen.getByLabelText("Optional"), "Change");
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  await user.click(screen.getByRole("button", { name: "Check" }));
  rerender(
    <FormBasicPreview {...settings} questions={[{ ...email, label: "Updated email" }, optional]} />,
  );
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});

it("allows optional blank email but rejects nonblank invalid email and restores the empty state", async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    <FormBasicPreview {...settings} questions={[{ ...question, type: "email" }]} />,
  );
  const preview = within(screen.getByRole("region", { name: "Form preview" }));
  await user.click(preview.getByRole("button", { name: "Check" }));
  expect(preview.getByRole("status")).toHaveTextContent("validation passed");
  await user.type(preview.getByLabelText("Your name"), "invalid");
  expect(preview.getByLabelText("Your name")).toBeInvalid();
  rerender(<FormBasicPreview {...settings} questions={[]} />);
  expect(preview.getByText("Your form starts here")).toBeInTheDocument();
});
