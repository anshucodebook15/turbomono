import { useTodoStore } from "../store/todo.store";
import { EMPTY_TODO_TITLE_MESSAGE } from "../constants/todo.constants";
import type { TodoActions } from "../types/todo.types";

export const todoService: TodoActions = {
  addTodo(title: string) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) throw new Error(EMPTY_TODO_TITLE_MESSAGE);
    useTodoStore.getState().addTodo(trimmedTitle);
  },

  toggleTodo(id: string) {
    useTodoStore.getState().toggleTodo(id);
  },
  removeTodo(id: string) {
    useTodoStore.getState().removeTodo(id);
  },
};
