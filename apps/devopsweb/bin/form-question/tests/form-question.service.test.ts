import { beforeEach, describe, expect, it } from "vitest";
import { formQuestionService as service } from "../services/form-question.service";
import { useFormQuestionStore as store } from "../store/form-question.store";

beforeEach(() => store.setState(store.getInitialState(), true));

describe("question foundation", () => {
  it("adds unique IDs and updates/reorders/removes without mutating previous data", () => {
    service.createForm();
    service.addQuestion();
    service.addQuestion();
    const before = store.getState().draft!;
    const [first, second] = before.questions;
    expect(first.id).not.toBe(second.id);
    service.updateQuestion(first.id, { label: "Full name" });
    expect(before.questions[0].label).toBe("Short text");
    expect(store.getState().draft!.questions[1]).toEqual(second);
    service.reorderQuestions(first.id, second.id);
    expect(store.getState().draft!.questions.map((question) => question.id)).toEqual([
      second.id,
      first.id,
    ]);
    service.removeQuestion(first.id);
    expect(store.getState().draft!.questions).toEqual([second]);
  });
  it("preserves identity/common settings and replaces incompatible type configuration", () => {
    service.createForm();
    service.addQuestion();
    const id = store.getState().draft!.questions[0].id;
    service.updateQuestion(id, { label: "Pick a city", required: true, placeholder: "Example" });
    service.changeQuestionType(id, "dropdown");
    const choice = store.getState().draft!.questions[0];
    expect(choice).toMatchObject({ id, type: "dropdown", label: "Pick a city", required: true });
    expect(choice.placeholder).toBeUndefined();
    expect(choice.options).toHaveLength(2);
    service.changeQuestionType(id, "address");
    expect(store.getState().draft!.questions[0].options).toBeUndefined();
  });

  it("saves and loads deep snapshots while preserving saved definitions and old responses", () => {
    service.createForm();
    service.addQuestion();
    const id = store.getState().draft!.questions[0].id;
    service.changeQuestionType(id, "dropdown");
    expect(service.saveForm()).toEqual({ success: true });
    const saved = store.getState().forms[0];
    const value = saved.questions[0].options![0].value;
    expect(service.submitResponse(saved.id, { [id]: value })).toEqual({ success: true });
    service.updateQuestion(id, {
      label: "Draft only",
      options: saved.questions[0].options!.map((option) => ({ ...option, label: "Changed" })),
    });
    expect(store.getState().forms[0]).toEqual(saved);
    expect(store.getState().responses[0].definition).toEqual(saved);
    expect(service.loadForm(saved.id)).toEqual({ success: true });
    expect(store.getState().draft).toEqual(saved);
    expect(store.getState().draft).not.toBe(saved);
    expect(store.getState().draft!.questions[0].options).not.toBe(saved.questions[0].options);
  });

  it("blocks invalid definitions and answers without changing saved data", () => {
    expect(service.saveForm().success).toBe(false);
    service.createForm();
    expect(service.saveForm().success).toBe(false);
    service.addQuestion();
    const id = store.getState().draft!.questions[0].id;
    service.changeQuestionType(id, "email");
    service.updateQuestion(id, { required: true });
    expect(service.saveForm().success).toBe(true);
    const formId = store.getState().draft!.id;
    expect(service.submitResponse(formId, {}).success).toBe(false);
    expect(service.submitResponse(formId, { [id]: "invalid" }).success).toBe(false);
    expect(store.getState().responses).toHaveLength(0);
    expect(
      service.submitResponse(formId, { [id]: "alex@example.com", unexpected: "discard" }).success,
    ).toBe(true);
    expect(store.getState().responses[0].answers).toEqual({ [id]: "alex@example.com" });
    expect(store.getState().responses[0].formId).toBe(formId);
  });

  it("collects a required address as one structured answer", () => {
    service.createForm();
    service.addQuestion();
    const id = store.getState().draft!.questions[0].id;
    service.changeQuestionType(id, "address");
    service.updateQuestion(id, { required: true });
    service.saveForm();
    const formId = store.getState().draft!.id;
    expect(service.submitResponse(formId, { [id]: { city: "Pune" } }).success).toBe(false);
    const address = {
      street: "1 Main Road",
      city: "Pune",
      region: "Maharashtra",
      postalCode: "411001",
      country: "India",
    };
    expect(service.submitResponse(formId, { [id]: address }).success).toBe(true);
    expect(store.getState().responses[0].answers[id]).toEqual(address);
  });
});
