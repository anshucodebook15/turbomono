import { useId, useState } from "react";
import type { TodoFormProps } from "../types/todo.types";

export function TodoForm({ onAddTodo }: TodoFormProps) {
  const inputId = useId();
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          onAddTodo(title);
          setTitle("");
          setError("");
        } catch (error) {
          setError(error instanceof Error ? error.message : "Could not add the task.");
        }
      }}
    >
      <label htmlFor={inputId}>Task title</label>
      <div className="flex flex-wrap gap-2">
        <input
          id={inputId}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className="min-w-0 flex-1 rounded border p-2 focus-visible:outline-2"
        />
        <button className="rounded border px-4 py-2 focus-visible:outline-2" type="submit">
          Add task
        </button>
      </div>
      {error && (
        <p id={`${inputId}-error`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
