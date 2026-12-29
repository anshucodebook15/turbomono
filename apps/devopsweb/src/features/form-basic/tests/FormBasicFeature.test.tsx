import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FormBasicFeature } from "../index";
import { useFormBasicStore } from "../store/form-basic.store";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

beforeEach(() => {
  localStorage.clear();
  useFormBasicStore.setState(useFormBasicStore.getInitialState(), true);
  useFormBasicSavedFormsStore.setState(useFormBasicSavedFormsStore.getInitialState(), true);
});
afterEach(() => vi.restoreAllMocks());

it("updates the preview button label and provides a blank-text fallback", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  const previousSettings = useFormBasicStore.getState().settings;
  const input = screen.getByRole("textbox", { name: "Button title" });
  const preview = within(screen.getByRole("region", { name: "Form preview" }));
  expect(preview.getByRole("button", { name: "Submit" })).toHaveAttribute("type", "submit");
  await user.clear(input);
  await user.type(input, "Send message");
  expect(preview.getByRole("button", { name: "Send message" })).toBeInTheDocument();
  expect(previousSettings.buttonTitle).toBe("Submit");
  expect(useFormBasicStore.getState().settings.title).toBe(previousSettings.title);
  expect(useFormBasicStore.getState().settings.description).toBe(previousSettings.description);
  await user.clear(input);
  await user.type(input, "   ");
  expect(input).toHaveValue("   ");
  expect(preview.getByRole("button", { name: "Submit" })).toBeInTheDocument();
});

it("updates the description preview while preserving the title and previous settings", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  const previousSettings = useFormBasicStore.getState().settings;
  const description = screen.getByRole("textbox", { name: "Form description" });
  const preview = within(screen.getByRole("region", { name: "Form preview" }));
  await user.type(description, "Tell us about your project");
  expect(preview.getByText("Tell us about your project")).toBeInTheDocument();
  expect(preview.getByRole("heading", { name: "My first form" })).toBeInTheDocument();
  expect(previousSettings.description).toBe("");
  await user.clear(description);
  expect(preview.queryByText("Tell us about your project")).not.toBeInTheDocument();
});

it("updates preview immutably and provides a fallback for blank titles", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  const previousSettings = useFormBasicStore.getState().settings;
  const title = screen.getByRole("textbox", { name: "Form title" });
  await user.clear(title);
  await user.type(title, "Contact us");
  expect(screen.getByRole("heading", { name: "Contact us" })).toBeInTheDocument();
  expect(previousSettings.title).toBe("My first form");
  await user.clear(title);
  await user.type(title, "   ");
  expect(screen.getByRole("heading", { name: "Untitled form" })).toBeInTheDocument();
  expect(title).toHaveValue("   ");
});

it("shows creation errors without changing draft input or preview answers", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Create form" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Add at least one question.");
  expect(screen.getByRole("alert")).toHaveFocus();
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  const preview = within(screen.getByRole("region", { name: "Form preview" }));
  await user.type(preview.getByRole("textbox", { name: "Untitled question" }), "Keep my answer");
  await user.clear(screen.getByRole("textbox", { name: "Form title" }));
  const question = within(screen.getByRole("group", { name: "Question 1" }));
  await user.clear(question.getByRole("textbox", { name: "Label name" }));
  const previous = useFormBasicStore.getState();
  await user.click(screen.getByRole("button", { name: "Create form" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Enter a form title.");
  expect(screen.getByRole("alert")).toHaveTextContent("Question 1 — Enter a question label.");
  expect(useFormBasicStore.getState()).toBe(previous);
  expect(preview.getByRole("textbox", { name: "Question 1" })).toHaveValue("Keep my answer");
  expect(localStorage.length).toBe(0);
});

it("creates a persisted snapshot with open/copy links and enables a new snapshot after edits", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  await user.click(screen.getByRole("button", { name: "Create form" }));
  const form = useFormBasicSavedFormsStore.getState().forms[0];
  expect(form.settings.title).toBe("My first form");
  expect(screen.getByText("Form created — My first form")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Open form" })).toHaveAttribute("href", `/f/${form.id}`);
  const url = new URL(`/f/${form.id}`, window.location.origin).href;
  expect(screen.getByRole("textbox", { name: "Form link" })).toHaveValue(url);
  expect(screen.getByRole("button", { name: "Create form" })).toBeDisabled();
  await user.click(screen.getByRole("button", { name: "Copy link" }));
  expect(await navigator.clipboard.readText()).toBe(url);
  expect(screen.getByText("Link copied.")).toBeInTheDocument();

  await user.type(screen.getByRole("textbox", { name: "Form title" }), " edited");
  expect(screen.getByRole("button", { name: "Create form" })).toBeEnabled();
  expect(form.settings.title).toBe("My first form");
  expect(screen.getByRole("textbox", { name: "Form link" })).toHaveValue(url);
  await user.click(screen.getByRole("button", { name: "Create form" }));
  expect(useFormBasicSavedFormsStore.getState().forms).toHaveLength(2);
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
});

it("selects the saved link for manual copying when clipboard access fails", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  await user.click(screen.getByRole("button", { name: "Create form" }));
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("Clipboard denied"));
  await user.click(screen.getByRole("button", { name: "Copy link" }));
  expect(screen.getByText("Copy the selected link manually.")).toBeInTheDocument();
  const link = screen.getByRole("textbox", { name: "Form link" }) as HTMLInputElement;
  expect(link).toHaveFocus();
  expect(link.selectionStart).toBe(0);
  expect(link.selectionEnd).toBe(link.value.length);
});

it("preserves the draft on storage failure and creates successfully after retry", async () => {
  const user = userEvent.setup();
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  const previous = useFormBasicStore.getState();
  const failedWrite = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Local storage is full", "QuotaExceededError");
  });
  await user.click(screen.getByRole("button", { name: "Create form" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Local storage is full");
  expect(screen.getByRole("alert")).toHaveFocus();
  expect(useFormBasicStore.getState()).toBe(previous);
  expect(useFormBasicSavedFormsStore.getState().forms).toEqual([]);
  expect(screen.queryByRole("link", { name: "Open form" })).not.toBeInTheDocument();
  failedWrite.mockRestore();
  await user.click(screen.getByRole("button", { name: "Create form" }));
  await waitFor(() => expect(screen.getByRole("link", { name: "Open form" })).toBeInTheDocument());
  expect(useFormBasicSavedFormsStore.getState().forms).toHaveLength(1);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("confirms draft disposal, preserves saved forms, and returns home", async () => {
  const user = userEvent.setup();
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Add Field" }));
  await user.click(screen.getByRole("button", { name: "Create form" }));
  const previous = useFormBasicStore.getState();
  const formId = useFormBasicSavedFormsStore.getState().forms[0].id;
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(confirm).toHaveBeenCalledOnce();
  expect(push).not.toHaveBeenCalled();
  expect(useFormBasicStore.getState()).toBe(previous);
  confirm.mockReturnValue(true);
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(push).toHaveBeenCalledWith("/");
  expect(useFormBasicStore.getState().questions).toEqual([]);
  expect(useFormBasicStore.getState().settings).toEqual({
    title: "My first form",
    description: "",
    buttonTitle: "Submit",
  });
  expect(previous.questions).toHaveLength(1);
  expect(useFormBasicSavedFormsStore.getState().forms[0].id).toBe(formId);
  expect(localStorage.length).toBe(1);
});

it("returns home directly when the draft matches its defaults", async () => {
  const user = userEvent.setup();
  const confirm = vi.spyOn(window, "confirm");
  render(<FormBasicFeature />);
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(confirm).not.toHaveBeenCalled();
  expect(push).toHaveBeenCalledWith("/");
});
