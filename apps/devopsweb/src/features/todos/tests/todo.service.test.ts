import { beforeEach, expect, it } from "vitest";
import { todoService } from "../services/todo.service";
import { useTodoStore } from "../store/todo.store";

beforeEach(() => useTodoStore.setState(useTodoStore.getInitialState(), true));

it("rejects blank titles before mutation and trims accepted titles", () => {
  const previous = useTodoStore.getState();
  expect(() => todoService.addTodo("   ")).toThrow("Enter a task title.");
  expect(useTodoStore.getState()).toBe(previous);
  todoService.addTodo("  First task  ");
  expect(useTodoStore.getState().todos[0].title).toBe("First task");
  expect(previous.todos).toEqual([]);
});

it("preserves IDs, unrelated tasks, and earlier snapshots across mutations", () => {
  todoService.addTodo("First");
  todoService.addTodo("Second");
  const previous = useTodoStore.getState().todos;
  const [first, second] = previous;
  expect(first.id).not.toBe(second.id);
  todoService.toggleTodo(first.id);
  expect(useTodoStore.getState().todos[0]).toEqual({ ...first, completed: true });
  expect(useTodoStore.getState().todos[1]).toBe(second);
  expect(previous[0].completed).toBe(false);
  todoService.removeTodo(first.id);
  expect(useTodoStore.getState().todos).toEqual([second]);
});
