import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FormBasicFeature } from "../index";
import { useFormBasicStore } from "../store/form-basic.store";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

beforeEach(() => useFormBasicStore.setState(useFormBasicStore.getInitialState(), true));
afterEach(() => vi.restoreAllMocks());

it("adds independent question editors and updates every setting through the feature", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  expect(screen.getByText(/No questions yet/)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  const first = within(screen.getByRole("group", { name: "Question 1" }));
  const second = within(screen.getByRole("group", { name: "Question 2" }));
  const label = first.getByRole("textbox", { name: "Label name" });
  await user.clear(label);
  await user.type(label, "Your email");
  await user.type(first.getByRole("textbox", { name: "Placeholder" }), "you@example.com");
  const selector = first.getByRole("combobox", { name: "Select Field Type" });
  expect(
    within(selector)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual(["Short Text", "Long Text", "Phone Number", "Email"]);
  for (const type of ["long-text", "phone-number", "email", "short-text"]) {
    await user.selectOptions(selector, type);
    expect(selector).toHaveValue(type);
    expect(useFormBasicStore.getState().questions[0].type).toBe(type);
  }
  await user.click(first.getByRole("checkbox", { name: "Required" }));
  expect(useFormBasicStore.getState().questions[0]).toMatchObject({
    label: "Your email",
    placeholder: "you@example.com",
    required: true,
  });
  expect(second.getByRole("textbox", { name: "Label name" })).toHaveValue("Untitled question");
  expect(second.getByRole("checkbox", { name: "Required" })).not.toBeChecked();
  expect(label.id).not.toBe(second.getByRole("textbox", { name: "Label name" }).id);
  expect(screen.getByRole("heading", { name: "My first form" })).toBeInTheDocument();
});

it("cancels deletion without edits and confirms removal of only the selected question", async () => {
  const user = userEvent.setup();
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  render(<FormBasicFeature />);
  const add = screen.getByRole("button", { name: "Add Field" });
  await user.click(add);
  await user.click(add);
  const second = within(screen.getByRole("group", { name: "Question 2" }));
  await user.type(second.getByRole("textbox", { name: "Placeholder" }), "Keep this");
  const previous = useFormBasicStore.getState();
  await user.click(screen.getByRole("button", { name: "Delete question 1" }));
  expect(confirm).toHaveBeenCalledWith("Delete question 1: Untitled question?");
  expect(useFormBasicStore.getState()).toBe(previous);
  confirm.mockReturnValue(true);
  await user.click(screen.getByRole("button", { name: "Delete question 1" }));
  expect(useFormBasicStore.getState().questions).toEqual([previous.questions[1]]);
  expect(screen.getByRole("textbox", { name: "Placeholder" })).toHaveValue("Keep this");
  expect(add).toHaveFocus();
  await user.click(screen.getByRole("button", { name: "Delete question 1" }));
  expect(screen.getByText(/No questions yet/)).toBeInTheDocument();
});

it("supports keyboard access from Add Field to the first editor", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  screen.getByRole("button", { name: "Add Field" }).focus();
  await user.keyboard("{Enter}");
  await user.tab();
  expect(screen.getByRole("textbox", { name: "Label name" })).toHaveFocus();
});
