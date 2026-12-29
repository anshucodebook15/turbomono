import { useId, useRef } from "react";
import type { TodoListProps } from "../types/todo.types";

export function TodoList({ todos, onToggleTodo, onRemoveTodo }: TodoListProps) {
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h2 id={headingId} ref={headingRef} tabIndex={-1} className="text-lg font-medium">
        Tasks
      </h2>
      {todos.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between gap-3 rounded border p-3"
            >
              <label className="flex min-w-0 items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => onToggleTodo(todo.id)}
                />
                <span className={`break-words ${todo.completed ? "line-through" : ""}`}>
                  {todo.title}
                </span>
              </label>
              <button
                type="button"
                aria-label={`Delete ${todo.title}`}
                className="rounded border px-3 py-1 focus-visible:outline-2"
                onClick={() => {
                  if (window.confirm(`Delete "${todo.title}"?`)) {
                    onRemoveTodo(todo.id);
                    headingRef.current?.focus();
                  }
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
