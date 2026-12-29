import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import TodosFeature from "../index";
import { useTodoStore } from "../store/todo.store";

beforeEach(() => {
  vi.restoreAllMocks();
  useTodoStore.setState(useTodoStore.getInitialState(), true);
});

it("adds and completes tasks through the UI and confirms removal", async () => {
  const user = userEvent.setup();
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  render(<TodosFeature />);
  expect(screen.getByText("No tasks yet.")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Add task" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Enter a task title.");
  const input = screen.getByRole("textbox", { name: "Task title" });
  await user.type(input, "Learn Zustand");
  await user.keyboard("{Enter}");
  expect(input).toHaveValue("");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  const checkbox = screen.getByRole("checkbox", { name: "Learn Zustand" });
  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  await user.click(screen.getByRole("button", { name: "Delete Learn Zustand" }));
  expect(checkbox).toBeInTheDocument();
  confirm.mockReturnValue(true);
  await user.click(screen.getByRole("button", { name: "Delete Learn Zustand" }));
  expect(screen.getByText("No tasks yet.")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Tasks" })).toHaveFocus();
});
