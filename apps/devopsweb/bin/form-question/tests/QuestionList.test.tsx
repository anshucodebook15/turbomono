import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { QuestionList } from "../components/QuestionList";
import { useFormQuestions } from "../hooks/useFormQuestions";
import { formQuestionService as service } from "../services/form-question.service";
import { useFormQuestionStore as store } from "../store/form-question.store";

function Harness() {
  const builder = useFormQuestions();
  return (
    <>
      <button onClick={builder.addQuestion}>Add Question</button>
      <QuestionList
        questions={builder.draft!.questions}
        onUpdate={builder.updateQuestion}
        onTypeChange={builder.changeQuestionType}
        onAddOption={builder.addOption}
        onRemove={builder.removeQuestion}
        onReorder={builder.reorderQuestions}
      />
    </>
  );
}
beforeEach(() => {
  store.setState(store.getInitialState(), true);
  service.createForm();
});
afterEach(() => vi.restoreAllMocks());

it("edits questions, reorders with buttons, and confirms deletion", async () => {
  const user = userEvent.setup();
  render(<Harness />);
  await user.click(screen.getByRole("button", { name: "Add Question" }));
  const first = within(screen.getByRole("region", { name: "Question 1 settings" }));
  await user.clear(first.getByRole("textbox", { name: "Question label" }));
  await user.type(first.getByRole("textbox", { name: "Question label" }), "City");
  await user.selectOptions(first.getByRole("combobox", { name: "Question type" }), "dropdown");
  await user.click(first.getByRole("checkbox", { name: "Required" }));
  expect(first.getByRole("textbox", { name: "Option 1" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Add Question" }));
  await user.click(screen.getByRole("button", { name: "Move question 2 up" }));
  expect(store.getState().draft!.questions[1]).toMatchObject({
    label: "City",
    type: "dropdown",
    required: true,
  });
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  await user.click(screen.getByRole("button", { name: "Delete question 1" }));
  expect(store.getState().draft!.questions).toHaveLength(2);
  confirm.mockReturnValue(true);
  await user.click(screen.getByRole("button", { name: "Delete question 1" }));
  expect(store.getState().draft!.questions).toHaveLength(1);
});

it("passes drag IDs through the UI to reorder without losing question data", () => {
  service.addQuestion();
  service.addQuestion();
  const before = store.getState().draft!.questions;
  render(<Harness />);
  const transfer = { setData: vi.fn(), getData: () => before[0].id, effectAllowed: "" };
  fireEvent.dragStart(screen.getByRole("button", { name: "Drag question 1" }), {
    dataTransfer: transfer,
  });
  fireEvent.drop(screen.getAllByRole("listitem")[1], { dataTransfer: transfer });
  expect(transfer.setData).toHaveBeenCalledWith("text/plain", before[0].id);
  expect(store.getState().draft!.questions).toEqual([before[1], before[0]]);
});
