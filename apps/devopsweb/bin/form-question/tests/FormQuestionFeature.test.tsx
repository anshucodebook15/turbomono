import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import FormQuestionFeature from "../index";
import { useFormQuestionStore as store } from "../store/form-question.store";

beforeEach(() => store.setState(store.getInitialState(), true));

it("reflects editor changes live and preserves answers while reordering", async () => {
  const user = userEvent.setup();
  render(<FormQuestionFeature />);
  await user.click(screen.getByRole("button", { name: "Create form" }));
  await user.click(screen.getByRole("button", { name: "Add Question" }));
  const preview = within(screen.getByRole("region", { name: "Live preview" }));
  await user.type(preview.getByRole("textbox", { name: "Short text" }), "Alex");
  const label = screen.getByRole("textbox", { name: "Question label" });
  await user.clear(label);
  await user.type(label, "Name");
  expect(preview.getByRole("textbox", { name: "Name" })).toHaveValue("Alex");
  await user.click(screen.getByRole("button", { name: "Add Question" }));
  await user.click(screen.getByRole("button", { name: "Move question 2 up" }));
  expect(preview.getByRole("textbox", { name: "Name" })).toHaveValue("Alex");
  expect(store.getState().responses).toHaveLength(0);
});

it("tests a preview without submission, then saves and collects a validated saved-form response", async () => {
  const user = userEvent.setup();
  render(<FormQuestionFeature />);
  await user.click(screen.getByRole("button", { name: "Create form" }));
  await user.click(screen.getByRole("button", { name: "Add Question" }));
  await user.selectOptions(screen.getByRole("combobox", { name: "Question type" }), "email");
  await user.click(screen.getByRole("checkbox", { name: "Required" }));
  const preview = within(screen.getByRole("region", { name: "Live preview" }));
  await user.click(preview.getByRole("button", { name: "Test preview" }));
  expect(preview.getByRole("alert")).toHaveTextContent("required");
  await user.type(preview.getByRole("textbox"), "alex@example.com");
  await user.click(preview.getByRole("button", { name: "Test preview" }));
  expect(store.getState().responses).toHaveLength(0);
  await user.click(screen.getByRole("button", { name: "Save form" }));
  const saved = within(screen.getByRole("region", { name: "Saved form" }));
  await user.click(saved.getByRole("button", { name: "Submit response" }));
  expect(saved.getByRole("alert")).toHaveTextContent("required");
  await user.type(saved.getByRole("textbox"), "person@example.com");
  await user.click(saved.getByRole("button", { name: "Submit response" }));
  expect(saved.getByRole("status")).toHaveTextContent("Response stored");
  expect(store.getState().responses).toHaveLength(1);
  const label = screen.getByRole("textbox", { name: "Question label" });
  await user.clear(label);
  await user.type(label, "Unpublished draft label");
  expect(saved.queryByRole("textbox", { name: "Unpublished draft label" })).not.toBeInTheDocument();
});
