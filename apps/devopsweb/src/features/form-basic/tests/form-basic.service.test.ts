import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { useFormBasic } from "../hooks/useFormBasic";
import { formBasicQuestionSchema } from "../schemas/form-basic.schema";
import { formBasicService } from "../services/form-basic.service";
import { useFormBasicStore } from "../store/form-basic.store";

beforeEach(() => useFormBasicStore.setState(useFormBasicStore.getInitialState(), true));

it("starts empty and appends independent valid questions without changing settings or snapshots", () => {
  const initialState = useFormBasicStore.getState();
  expect(initialState.questions).toEqual([]);
  formBasicService.addQuestion();
  const firstSnapshot = useFormBasicStore.getState().questions;
  formBasicService.addQuestion();
  const { questions, settings } = useFormBasicStore.getState();

  expect(questions).toHaveLength(2);
  expect(questions[0]).toMatchObject({
    label: "Untitled question",
    placeholder: "",
    type: "short-text",
    required: false,
  });
  expect(questions[0].id).not.toBe(questions[1].id);
  questions.forEach((question) =>
    expect(formBasicQuestionSchema.safeParse(question).success).toBe(true),
  );
  expect(firstSnapshot).toHaveLength(1);
  expect(initialState.questions).toEqual([]);
  expect(settings).toBe(initialState.settings);
});

it("edits all settings independently, preserves IDs, and removes only the matching question", () => {
  formBasicService.addQuestion();
  formBasicService.addQuestion();
  const previous = useFormBasicStore.getState();
  const [first, second] = previous.questions;
  const updates = {
    id: "replacement",
    label: "Email address",
    placeholder: "you@example.com",
    type: "email" as const,
    required: true,
  };
  formBasicService.updateQuestion(first.id, updates);
  const edited = useFormBasicStore.getState();

  expect(edited.questions[0]).toEqual({ ...updates, id: first.id });
  expect(edited.questions[1]).toBe(second);
  expect(first.label).toBe("Untitled question");
  expect(edited.settings).toBe(previous.settings);
  formBasicService.updateQuestion(first.id, { label: "", placeholder: "", required: false });
  expect(useFormBasicStore.getState().questions[0]).toMatchObject({
    label: "",
    placeholder: "",
    required: false,
    type: "email",
  });

  formBasicService.removeQuestion(first.id);
  expect(useFormBasicStore.getState().questions).toEqual([second]);
  expect(edited.questions).toHaveLength(2);
  expect(useFormBasicStore.getState().settings).toBe(previous.settings);
});

it("leaves state unchanged for missing IDs and rejects unsupported field types", () => {
  formBasicService.addQuestion();
  const previous = useFormBasicStore.getState();
  formBasicService.updateQuestion("missing", { label: "Ignored" });
  formBasicService.removeQuestion("missing");
  expect(useFormBasicStore.getState()).toBe(previous);
  expect(
    formBasicQuestionSchema.safeParse({ ...previous.questions[0], type: "checkbox" }).success,
  ).toBe(false);
  expect(() =>
    formBasicService.updateQuestion(previous.questions[0].id, { required: "yes" } as never),
  ).toThrow();
  expect(useFormBasicStore.getState()).toBe(previous);
});

it("exposes reactive questions and working service actions through the hook", () => {
  const { result } = renderHook(() => useFormBasic());
  expect(result.current.questions).toEqual([]);
  act(() => result.current.addQuestion());
  const questionId = result.current.questions[0].id;
  for (const type of ["short-text", "long-text", "phone-number", "email"] as const) {
    act(() => result.current.updateQuestion(questionId, { type }));
    expect(result.current.questions[0].type).toBe(type);
  }
  act(() => result.current.removeQuestion(questionId));
  expect(result.current.questions).toEqual([]);
});
