import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { FORM_BASIC_STORAGE_PREFIX } from "../constants/form-basic.constants";
import { useFormBasicSavedForms } from "../hooks/useFormBasicSavedForms";
import { useFormBasicSavedFormsStore } from "../store/form-basic-saved-forms.store";

beforeEach(() => {
  localStorage.clear();
  useFormBasicSavedFormsStore.setState(useFormBasicSavedFormsStore.getInitialState(), true);
});

const input = {
  settings: { title: "Contact", description: "", buttonTitle: "Submit" },
  questions: [
    { id: "email", label: "Email", placeholder: "", type: "email" as const, required: true },
  ],
};

it("initializes on mount and exposes reactive persisted forms and responses", async () => {
  const { result } = renderHook(() => useFormBasicSavedForms());
  await waitFor(() => expect(result.current.storageStatus).toBe("ready"));
  expect(result.current.forms).toEqual([]);
  await act(async () => {
    const form = await result.current.createForm(input);
    await result.current.submitResponse({
      formId: form.id,
      answers: { email: "person@example.com" },
    });
  });
  expect(result.current.forms).toHaveLength(1);
  expect(result.current.responses).toHaveLength(1);
  expect(result.current.storageError).toBeNull();
});

it("refreshes external storage changes and exposes restoration errors with recovery", async () => {
  const { result, unmount } = renderHook(() => useFormBasicSavedForms());
  const form = { ...input, id: "external", createdAt: "2026-11-18T09:00:00.000Z" };
  const key = `${FORM_BASIC_STORAGE_PREFIX}form:${form.id}`;
  localStorage.setItem(key, JSON.stringify({ version: 1, kind: "form", data: form }));
  act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
  expect(result.current.forms).toEqual([form]);
  localStorage.setItem(key, "broken");
  act(() => window.dispatchEvent(new StorageEvent("storage", { key })));
  expect(result.current.storageStatus).toBe("error");
  expect(result.current.storageError).toContain("invalid");
  expect(result.current.forms).toEqual([form]);
  localStorage.setItem(key, JSON.stringify({ version: 1, kind: "form", data: form }));
  await act(async () => result.current.initializeStorage());
  expect(result.current.storageStatus).toBe("ready");
  expect(result.current.storageError).toBeNull();

  localStorage.clear();
  act(() => window.dispatchEvent(new StorageEvent("storage", { key: null })));
  expect(result.current.forms).toEqual([]);
  unmount();
  const previous = useFormBasicSavedFormsStore.getState();
  window.dispatchEvent(new StorageEvent("storage", { key }));
  expect(useFormBasicSavedFormsStore.getState()).toBe(previous);
});
