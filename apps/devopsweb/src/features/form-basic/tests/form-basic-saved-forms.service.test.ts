import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  FORM_BASIC_STORAGE_PREFIX,
  FORM_BASIC_STORAGE_VERSION,
} from "../constants/form-basic.constants";
import { formBasicSavedFormsService } from "../services/form-basic-saved-forms.service";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";
import { useFormBasicStore } from "../store/form-basic.store";
import type { FormBasicCreateFormInput, FormBasicResponse } from "../types/form-basic.types";

function createInput(title = "Contact us"): FormBasicCreateFormInput {
  return {
    settings: { title, description: "", buttonTitle: "Submit" },
    questions: [{ id: "email", label: "Email", placeholder: "", type: "email", required: true }],
  };
}

function resetSavedStore() {
  useFormBasicSavedFormsStore.setState(useFormBasicSavedFormsStore.getInitialState(), true);
}

beforeEach(() => {
  localStorage.clear();
  resetSavedStore();
  useFormBasicStore.setState(useFormBasicStore.getInitialState(), true);
});

afterEach(() => vi.restoreAllMocks());

it("persists independent form snapshots and restores them before lookup after a runtime reset", async () => {
  const draft = useFormBasicStore.getState();
  const input = createInput();
  const form = await formBasicSavedFormsService.createForm(input);
  const savedSnapshot = useFormBasicSavedFormsStore.getState().forms;
  input.settings.title = "Later input";
  input.questions[0].label = "Later label";
  form.settings.title = "Changed return value";

  resetSavedStore();
  const restored = await formBasicSavedFormsService.getForm(form.id);
  expect(restored).toMatchObject({
    settings: { title: "Contact us" },
    questions: [{ label: "Email" }],
  });
  expect(restored?.id).toBeTruthy();
  expect(Number.isNaN(Date.parse(restored!.createdAt))).toBe(false);
  restored!.questions[0].label = "Changed lookup result";
  expect(useFormBasicSavedFormsStore.getState().forms[0].questions[0].label).toBe("Email");
  expect(savedSnapshot[0].settings.title).toBe("Contact us");
  expect(useFormBasicStore.getState()).toBe(draft);
  expect(useFormBasicSavedFormsStore.getState().storageStatus).toBe("ready");
  expect(await formBasicSavedFormsService.getForm("missing")).toBeNull();
});

it("rejects invalid creation before writing or changing saved data", async () => {
  const initial = useFormBasicSavedFormsStore.getState();
  await expect(formBasicSavedFormsService.createForm(createInput("  "))).rejects.toThrow();
  expect(localStorage.length).toBe(0);
  expect(useFormBasicSavedFormsStore.getState()).toBe(initial);
});

it("coalesces identical in-flight creation and preserves distinct concurrent and later creations", async () => {
  const first = formBasicSavedFormsService.createForm(createInput());
  const repeat = formBasicSavedFormsService.createForm(createInput());
  expect(repeat).toBe(first);
  const [form, second] = await Promise.all([
    first,
    formBasicSavedFormsService.createForm(createInput("Second form")),
  ]);
  const third = await formBasicSavedFormsService.createForm(createInput());
  expect(new Set([form.id, second.id, third.id]).size).toBe(3);
  resetSavedStore();
  await formBasicSavedFormsService.initializeStorage();
  expect(useFormBasicSavedFormsStore.getState().forms).toHaveLength(3);
  expect(localStorage.length).toBe(3);
});

it("appends responses per form and retries a stable response ID without duplication", async () => {
  const first = await formBasicSavedFormsService.createForm(createInput());
  const second = await formBasicSavedFormsService.createForm(createInput("Second form"));
  const response: FormBasicResponse = {
    id: "response-1",
    formId: first.id,
    submittedAt: "2026-11-18T09:00:00.000Z",
    answers: { email: "one@example.com", optional: "" },
  };
  await formBasicSavedFormsService.saveResponse(response);
  const previous = useFormBasicSavedFormsStore.getState().responses;
  await formBasicSavedFormsService.saveResponse({
    ...response,
    answers: { optional: "", email: "one@example.com" },
  });
  await formBasicSavedFormsService.saveResponse({
    ...response,
    id: "response-2",
    formId: second.id,
  });
  response.answers.email = "Later draft answer";

  resetSavedStore();
  await formBasicSavedFormsService.initializeStorage();
  const { responses } = useFormBasicSavedFormsStore.getState();
  expect(responses).toHaveLength(2);
  expect(responses.filter((item) => item.formId === first.id)).toHaveLength(1);
  expect(responses.filter((item) => item.formId === second.id)).toHaveLength(1);
  expect(responses[0].answers.email).toBe("one@example.com");
  expect(previous).toHaveLength(1);
  expect(previous[0].answers.email).toBe("one@example.com");
});

it("rejects conflicting response IDs and responses for unavailable forms", async () => {
  const form = await formBasicSavedFormsService.createForm(createInput());
  const response = {
    id: "response-1",
    formId: form.id,
    submittedAt: "2026-11-18T09:00:00.000Z",
    answers: { email: "one@example.com" },
  };
  await formBasicSavedFormsService.saveResponse(response);
  await expect(
    formBasicSavedFormsService.saveResponse({
      ...response,
      answers: { email: "other@example.com" },
    }),
  ).rejects.toThrow("different answers");
  await expect(
    formBasicSavedFormsService.saveResponse({ ...response, id: "new", formId: "missing" }),
  ).rejects.toThrow("unavailable");
  await formBasicSavedFormsService.initializeStorage();
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([response]);
});

it.each(["not JSON", '{"version":2,"kind":"form","data":{}}', '{"version":1}'])(
  "preserves valid memory and corrupt storage on restoration failure for %s, then recovers",
  async (invalidRecord) => {
    const form = await formBasicSavedFormsService.createForm(createInput());
    const previous = useFormBasicSavedFormsStore.getState().forms;
    const key = `${FORM_BASIC_STORAGE_PREFIX}form:broken`;
    localStorage.setItem(key, invalidRecord);
    await expect(formBasicSavedFormsService.getForm("missing")).rejects.toThrow("invalid");
    await expect(formBasicSavedFormsService.createForm(createInput("Another"))).rejects.toThrow();
    expect(useFormBasicSavedFormsStore.getState().forms).toBe(previous);
    expect(useFormBasicSavedFormsStore.getState().storageStatus).toBe("error");
    expect(useFormBasicSavedFormsStore.getState().storageError).toContain("invalid");
    expect(localStorage.getItem(key)).toBe(invalidRecord);
    expect(localStorage.length).toBe(2);
    localStorage.removeItem(key);
    expect((await formBasicSavedFormsService.getForm(form.id))?.id).toBe(form.id);
    expect(useFormBasicSavedFormsStore.getState().storageError).toBeNull();
  },
);

it("detects storage-key identity mismatches and orphan responses", async () => {
  const form = await formBasicSavedFormsService.createForm(createInput());
  const mismatch = `${FORM_BASIC_STORAGE_PREFIX}form:wrong-id`;
  localStorage.setItem(mismatch, JSON.stringify({ version: 1, kind: "form", data: form }));
  await expect(formBasicSavedFormsService.initializeStorage()).rejects.toThrow("storage key");
  localStorage.removeItem(mismatch);
  localStorage.setItem(
    `${FORM_BASIC_STORAGE_PREFIX}response:orphan`,
    JSON.stringify({
      version: 1,
      kind: "response",
      data: { id: "orphan", formId: "missing", submittedAt: form.createdAt, answers: {} },
    }),
  );
  await expect(formBasicSavedFormsService.initializeStorage()).rejects.toThrow("unavailable form");
});

it("handles denied storage access and recovers on retry", async () => {
  const denied = vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Storage access denied", "SecurityError");
  });
  await expect(formBasicSavedFormsService.getForm("missing")).rejects.toThrow("denied");
  expect(useFormBasicSavedFormsStore.getState().storageStatus).toBe("error");
  denied.mockRestore();
  await expect(formBasicSavedFormsService.getForm("missing")).resolves.toBeNull();
  expect(useFormBasicSavedFormsStore.getState().storageStatus).toBe("ready");
});

it("keeps persisted records and draft input on failed writes and allows a successful retry", async () => {
  const form = await formBasicSavedFormsService.createForm(createInput());
  const input = createInput("Another form");
  const failedWrite = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Local storage is full", "QuotaExceededError");
  });
  await expect(formBasicSavedFormsService.createForm(input)).rejects.toThrow("full");
  await expect(
    formBasicSavedFormsService.saveResponse({
      id: "failed-response",
      formId: form.id,
      submittedAt: form.createdAt,
      answers: { email: "person@example.com" },
    }),
  ).rejects.toThrow("full");
  expect(localStorage.length).toBe(1);
  expect(useFormBasicSavedFormsStore.getState().forms.map((item) => item.id)).toEqual([form.id]);
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
  expect(input.settings.title).toBe("Another form");
  failedWrite.mockRestore();
  await formBasicSavedFormsService.createForm(input);
  expect(useFormBasicSavedFormsStore.getState().forms).toHaveLength(2);
});

it("preserves another tab's independent records despite stale in-memory data", async () => {
  await formBasicSavedFormsService.createForm(createInput());
  const external = {
    ...createInput("External tab form"),
    id: "external-form",
    createdAt: "2026-11-18T09:00:00.000Z",
  };
  const externalKey = `${FORM_BASIC_STORAGE_PREFIX}form:${external.id}`;
  localStorage.setItem(
    externalKey,
    JSON.stringify({ version: FORM_BASIC_STORAGE_VERSION, kind: "form", data: external }),
  );
  localStorage.setItem("unrelated-data", "preserve me");
  await formBasicSavedFormsService.createForm(createInput("Third form"));
  expect(useFormBasicSavedFormsStore.getState().forms).toHaveLength(3);
  expect(await formBasicSavedFormsService.getForm(external.id)).toEqual(external);
  expect(localStorage.getItem("unrelated-data")).toBe("preserve me");
});

it("rejects an ID collision without replacing the earlier form", async () => {
  const first = await formBasicSavedFormsService.createForm(createInput());
  vi.spyOn(crypto, "randomUUID").mockReturnValue(first.id as ReturnType<Crypto["randomUUID"]>);
  await expect(formBasicSavedFormsService.createForm(createInput("Replacement"))).rejects.toThrow(
    "already exists",
  );
  expect((await formBasicSavedFormsService.getForm(first.id))?.settings.title).toBe("Contact us");
});

it("retains a different tab's record appended between initialization and a local write", async () => {
  const external = {
    ...createInput("Concurrent form"),
    id: "concurrent-form",
    createdAt: "2026-11-18T09:00:00.000Z",
  };
  const originalSetItem = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(function (key, value) {
    originalSetItem.call(
      localStorage,
      `${FORM_BASIC_STORAGE_PREFIX}form:${external.id}`,
      JSON.stringify({ version: 1, kind: "form", data: external }),
    );
    originalSetItem.call(localStorage, key, value);
  });
  const local = await formBasicSavedFormsService.createForm(createInput());
  resetSavedStore();
  await formBasicSavedFormsService.initializeStorage();
  expect(
    useFormBasicSavedFormsStore
      .getState()
      .forms.map((form) => form.id)
      .sort(),
  ).toEqual([external.id, local.id].sort());
});

it("validates required, email, numeric, and answer-key rules against the persisted definition", async () => {
  const definition = createInput();
  definition.questions.push({
    id: "phone",
    label: "Phone",
    placeholder: "",
    type: "phone-number",
    required: false,
  });
  const form = await formBasicSavedFormsService.createForm(definition);
  const invalidAnswers: Record<string, string>[] = [
    {},
    { email: "" },
    { email: "invalid" },
    { email: "a@b", phone: "text" },
    { email: "a@b", phone: "1e999" },
    { email: "a@b", extra: "unconfigured" },
  ];
  for (const answers of invalidAnswers) {
    await expect(
      formBasicSavedFormsService.submitResponse({ formId: form.id, answers }),
    ).rejects.toThrow();
  }
  await expect(
    formBasicSavedFormsService.submitResponse({
      formId: form.id,
      answers: { email: 123 },
    } as never),
  ).rejects.toThrow();
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
  expect(localStorage.length).toBe(1);
  const response = await formBasicSavedFormsService.submitResponse({
    formId: form.id,
    answers: { email: "a@b" },
  });
  expect(response.answers).toEqual({ email: "a@b", phone: "" });
});

it("saves raw answers with generated metadata and restores multiple isolated submissions", async () => {
  const definition = createInput();
  definition.questions.push({
    id: "phone",
    label: "Phone",
    placeholder: "",
    type: "phone-number",
    required: false,
  });
  const first = await formBasicSavedFormsService.createForm(definition);
  const second = await formBasicSavedFormsService.createForm(createInput("Second form"));
  const submission = { formId: first.id, answers: { email: "one@example.com", phone: "00123" } };
  const firstResponse = await formBasicSavedFormsService.submitResponse(submission);
  const previous = useFormBasicSavedFormsStore.getState().responses;
  submission.answers.email = "changed@example.com";
  firstResponse.answers.phone = "Changed return value";
  await formBasicSavedFormsService.submitResponse({
    formId: second.id,
    answers: { email: "two@example.com" },
  });
  await formBasicSavedFormsService.submitResponse({
    formId: first.id,
    answers: { email: "three@example.com", phone: "-1.2e3" },
  });
  expect(previous).toHaveLength(1);
  expect(previous[0].answers).toEqual({ email: "one@example.com", phone: "00123" });
  resetSavedStore();
  await formBasicSavedFormsService.initializeStorage();
  const { responses } = useFormBasicSavedFormsStore.getState();
  expect(responses).toHaveLength(3);
  expect(responses.filter((response) => response.formId === first.id)).toHaveLength(2);
  expect(responses.filter((response) => response.formId === second.id)).toHaveLength(1);
  expect(new Set(responses.map((response) => response.id)).size).toBe(3);
  responses.forEach((response) =>
    expect(Number.isNaN(Date.parse(response.submittedAt))).toBe(false),
  );
});

it("coalesces equivalent in-flight submissions and releases the guard after failure or completion", async () => {
  const definition = createInput();
  definition.questions.push({
    id: "phone",
    label: "Phone",
    placeholder: "",
    type: "phone-number",
    required: false,
  });
  const form = await formBasicSavedFormsService.createForm(definition);
  const input = { formId: form.id, answers: { email: "one@example.com", phone: "123" } };
  const failedWrite = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Local storage is full", "QuotaExceededError");
  });
  await expect(formBasicSavedFormsService.submitResponse(input)).rejects.toThrow("full");
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
  failedWrite.mockRestore();
  const first = formBasicSavedFormsService.submitResponse(input);
  const duplicate = formBasicSavedFormsService.submitResponse({
    formId: form.id,
    answers: { phone: "123", email: "one@example.com" },
  });
  expect(duplicate).toBe(first);
  const response = await first;
  expect(useFormBasicSavedFormsStore.getState().responses).toHaveLength(1);
  const later = await formBasicSavedFormsService.submitResponse(input);
  expect(later.id).not.toBe(response.id);
  expect(useFormBasicSavedFormsStore.getState().responses).toHaveLength(2);
});

it("rejects submissions for missing forms without creating orphan responses", async () => {
  await expect(
    formBasicSavedFormsService.submitResponse({ formId: "missing", answers: {} }),
  ).rejects.toThrow("unavailable");
  expect(localStorage.length).toBe(0);
  expect(useFormBasicSavedFormsStore.getState().responses).toEqual([]);
});
