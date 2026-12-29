import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { FormBasicActions } from "../components/FormBasicActions";
import type { FormBasicSavedForm } from "../types/form-basic.types";

it("guards repeated activation and cancellation while creation is pending", async () => {
  const user = userEvent.setup();
  let completeCreation!: (form: FormBasicSavedForm) => void;
  const onCreateForm = vi.fn(
    () =>
      new Promise<FormBasicSavedForm>((resolve) => {
        completeCreation = resolve;
      }),
  );
  const onCancel = vi.fn();
  const settings = { title: "Contact", description: "", buttonTitle: "Submit" };
  const questions = [
    { id: "name", label: "Name", placeholder: "", type: "short-text" as const, required: false },
  ];
  render(
    <FormBasicActions
      settings={settings}
      questions={questions}
      hasUnsavedChanges
      isStorageLoading={false}
      storageError={null}
      onCreateForm={onCreateForm}
      onCancel={onCancel}
    />,
  );
  await user.dblClick(screen.getByRole("button", { name: "Create form" }));
  expect(onCreateForm).toHaveBeenCalledOnce();
  expect(screen.getByRole("button", { name: "Creating form…" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onCancel).not.toHaveBeenCalled();
  await act(async () =>
    completeCreation({ settings, questions, id: "saved", createdAt: "2026-11-18T09:00:00.000Z" }),
  );
  expect(screen.getByText("Form created — Contact")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Create form" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Cancel" })).toBeEnabled();
});
