import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FORM_BASIC_STORAGE_PREFIX } from "../constants/form-basic.constants";
import FormBasicRespondentFeature from "../respondent";
import { formBasicSavedFormsService } from "../services/form-basic-saved-forms.service";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";
import { useFormBasicStore } from "../store/form-basic.store";
import type { FormBasicCreateFormInput, FormBasicSavedForm } from "../types/form-basic.types";

const input: FormBasicCreateFormInput = {
  settings: { title: "Contact us", description: "Tell us how we can help", buttonTitle: "Send" },
  questions: [
    { id: "name", label: "Your name", placeholder: "Name", type: "short-text", required: true },
    { id: "message", label: "Message", placeholder: "Details", type: "long-text", required: false },
    { id: "phone", label: "Phone", placeholder: "Number", type: "phone-number", required: false },
    { id: "email", label: "Email", placeholder: "you@example.com", type: "email", required: true },
  ],
};

function resetSavedState() {
  useFormBasicSavedFormsStore.setState(useFormBasicSavedFormsStore.getInitialState(), true);
}

beforeEach(() => {
  localStorage.clear();
  resetSavedState();
  useFormBasicStore.setState(useFormBasicStore.getInitialState(), true);
});
afterEach(() => vi.restoreAllMocks());

it("opens the persisted snapshot after a runtime reset with all saved settings and field types", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  useFormBasicStore.getState().updateTitle("Unpublished draft title");
  resetSavedState();
  render(<FormBasicRespondentFeature formId={saved.id} />);
  expect(screen.getByText("Loading form…")).toBeInTheDocument();
  expect(await screen.findByRole("heading", { level: 1, name: "Contact us" })).toBeInTheDocument();
  expect(screen.getByText("Tell us how we can help")).toBeInTheDocument();
  expect(screen.getByLabelText("Your name")).toHaveAttribute("type", "text");
  expect(screen.getByLabelText("Your name")).toHaveAttribute("placeholder", "Name");
  expect(screen.getByLabelText("Your name")).toBeRequired();
  expect(screen.getByLabelText("Message").tagName).toBe("TEXTAREA");
  expect(screen.getByLabelText("Message")).not.toBeRequired();
  expect(screen.getByLabelText("Phone")).toHaveAttribute("type", "number");
  expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
  expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "submit");
  const form = screen.getByRole("form", { name: "Contact us" });
  expect(
    Array.from(form.querySelectorAll("input,textarea")).map((control) =>
      control.getAttribute("name"),
    ),
  ).toEqual(["name", "message", "phone", "email"]);
  expect(screen.queryByRole("button", { name: "Add Field" })).not.toBeInTheDocument();
  expect(screen.queryByRole("region", { name: "Data flow test" })).not.toBeInTheDocument();
});

it("waits for the route lookup even when cached storage is already marked ready", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  let finishLookup!: (form: FormBasicSavedForm | null) => void;
  vi.spyOn(formBasicSavedFormsService, "getForm").mockReturnValue(
    new Promise((resolve) => {
      finishLookup = resolve;
    }),
  );
  render(<FormBasicRespondentFeature formId={saved.id} />);
  expect(screen.getByText("Loading form…")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Contact us" })).not.toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Form unavailable" })).not.toBeInTheDocument();
  await act(async () => finishLookup(saved));
  expect(screen.getByRole("heading", { name: "Contact us" })).toBeInTheDocument();
});

it("shows missing-form feedback only after successful initialization", async () => {
  render(<FormBasicRespondentFeature formId="missing" />);
  expect(screen.queryByRole("heading", { name: "Form unavailable" })).not.toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: "Form unavailable" })).toBeInTheDocument();
  expect(screen.getByText(/same site and browser profile/)).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("shows a storage error with retry instead of missing-form feedback, then recovers", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  resetSavedState();
  const access = vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Storage access denied", "SecurityError");
  });
  const user = userEvent.setup();
  render(<FormBasicRespondentFeature formId={saved.id} />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Storage access denied");
  expect(screen.queryByRole("heading", { name: "Form unavailable" })).not.toBeInTheDocument();
  access.mockRestore();
  await user.click(screen.getByRole("button", { name: "Retry loading form" }));
  expect(await screen.findByRole("heading", { name: "Contact us" })).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("keeps local answers on storage refresh/failure/retry and isolates them between form IDs", async () => {
  const first = await formBasicSavedFormsService.createForm(input);
  const second = await formBasicSavedFormsService.createForm({
    ...input,
    settings: { ...input.settings, title: "Second form" },
  });
  const user = userEvent.setup();
  const { rerender } = render(<FormBasicRespondentFeature key={first.id} formId={first.id} />);
  await screen.findByRole("heading", { name: "Contact us" });
  await user.type(screen.getByLabelText("Your name"), "First answer");
  const key = `${FORM_BASIC_STORAGE_PREFIX}form:${first.id}`;
  act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
  expect(screen.getByLabelText("Your name")).toHaveValue("First answer");
  const validRecord = localStorage.getItem(key)!;
  localStorage.setItem(key, "broken");
  act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
  expect(screen.getByRole("alert")).toHaveTextContent("invalid");
  expect(screen.getByLabelText("Your name")).toHaveValue("First answer");
  localStorage.setItem(key, validRecord);
  await user.click(screen.getByRole("button", { name: "Retry loading form" }));
  expect(screen.getByLabelText("Your name")).toHaveValue("First answer");

  rerender(<FormBasicRespondentFeature key={second.id} formId={second.id} />);
  await screen.findByRole("heading", { name: "Second form" });
  expect(screen.getByLabelText("Your name")).toHaveValue("");
  await user.type(screen.getByLabelText("Your name"), "Second answer");
  rerender(<FormBasicRespondentFeature key={first.id} formId={first.id} />);
  await screen.findByRole("heading", { name: "Contact us" });
  expect(screen.getByLabelText("Your name")).toHaveValue("");
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
});

it("validates answers and persists one response before showing confirmation without navigation", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  const user = userEvent.setup();
  render(<FormBasicRespondentFeature formId={saved.id} />);
  const form = await screen.findByRole("form", { name: "Contact us" });
  expect(form).toBeInvalid();
  await user.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  await user.type(screen.getByLabelText("Your name"), "Sam");
  await user.type(screen.getByLabelText("Email"), "invalid");
  expect(form).toBeInvalid();
  await user.clear(screen.getByLabelText("Email"));
  await user.type(screen.getByLabelText("Email"), "sam@example.com");
  expect(form).toBeValid();
  const event = new Event("submit", { bubbles: true, cancelable: true });
  fireEvent(form, event);
  expect(event.defaultPrevented).toBe(true);
  expect(await screen.findByRole("heading", { name: "Response submitted" })).toHaveFocus();
  expect(screen.getByRole("status")).toHaveTextContent("saved in this browser");
  expect(screen.queryByRole("form")).not.toBeInTheDocument();
  const responses = useFormBasicSavedFormsStore.getState().responses;
  expect(responses).toHaveLength(1);
  expect(responses[0]).toMatchObject({
    formId: saved.id,
    answers: { name: "Sam", message: "", phone: "", email: "sam@example.com" },
  });
  expect(responses[0].id).toBeTruthy();
  expect(Number.isNaN(Date.parse(responses[0].submittedAt))).toBe(false);
  expect(localStorage.length).toBe(2);
  resetSavedState();
  await formBasicSavedFormsService.initializeStorage();
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual(responses);
});

it("recovers an initially malformed record after correction and retry", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  const key = `${FORM_BASIC_STORAGE_PREFIX}form:${saved.id}`;
  const value = localStorage.getItem(key)!;
  localStorage.setItem(key, "invalid JSON");
  resetSavedState();
  const user = userEvent.setup();
  render(<FormBasicRespondentFeature formId={saved.id} />);
  expect(await screen.findByRole("alert")).toHaveTextContent("invalid");
  expect(screen.queryByRole("form")).not.toBeInTheDocument();
  localStorage.setItem(key, value);
  await user.click(screen.getByRole("button", { name: "Retry loading form" }));
  await waitFor(() => expect(screen.getByRole("form", { name: "Contact us" })).toBeInTheDocument());
});

it("preserves entered answers after a submission write failure and saves once on retry", async () => {
  const saved = await formBasicSavedFormsService.createForm(input);
  const user = userEvent.setup();
  render(<FormBasicRespondentFeature formId={saved.id} />);
  await screen.findByRole("form");
  await user.type(screen.getByLabelText("Your name"), "Sam");
  await user.type(screen.getByLabelText("Email"), "sam@example.com");
  await user.type(screen.getByLabelText("Message"), "Keep this message");
  await user.type(screen.getByLabelText("Phone"), "12345");
  const failedWrite = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Local storage is full", "QuotaExceededError");
  });
  await user.click(screen.getByRole("button", { name: "Send" }));
  expect(await screen.findByText("Review your answers and try again.")).toBeInTheDocument();
  const summary = screen.getAllByRole("alert").find((alert) => alert.hasAttribute("tabindex"));
  expect(summary).toHaveFocus();
  expect(summary).toHaveTextContent("Local storage is full");
  expect(screen.getByLabelText("Your name")).toHaveValue("Sam");
  expect(screen.getByLabelText("Message")).toHaveValue("Keep this message");
  expect(screen.getByLabelText("Email")).toHaveValue("sam@example.com");
  expect(screen.getByLabelText("Phone")).toHaveValue(12345);
  expect(screen.getByRole("button", { name: "Send" })).toBeEnabled();
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
  failedWrite.mockRestore();
  await user.click(screen.getByRole("button", { name: "Send" }));
  expect(await screen.findByRole("heading", { name: "Response submitted" })).toBeInTheDocument();
  expect(useFormBasicSavedFormsStore.getState().responses).toHaveLength(1);
  expect(useFormBasicSavedFormsStore.getState().responses[0].answers).toEqual({
    name: "Sam",
    message: "Keep this message",
    phone: "12345",
    email: "sam@example.com",
  });
});
