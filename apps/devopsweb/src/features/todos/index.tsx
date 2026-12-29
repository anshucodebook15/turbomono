"use client";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

const TodosFeature = () => {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();
  return (
    <main className="mx-auto max-w-xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Todos</h1>
      <p>Tasks stay in memory and reset when you reload.</p>
      <TodoForm onAddTodo={addTodo} />
      <TodoList todos={todos} onToggleTodo={toggleTodo} onRemoveTodo={removeTodo} />
    </main>
  );
};

export default TodosFeature;
