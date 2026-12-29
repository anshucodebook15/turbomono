export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export interface TodoActions {
  addTodo: (title: string) => void;

  toggleTodo: (id: string) => void;

  removeTodo: (id: string) => void;
}

export interface TodoStore extends TodoActions {
  todos: Todo[];
}

export interface TodoFormProps {
  onAddTodo: TodoActions["addTodo"];
}

export interface TodoListProps {
  todos: Todo[];
  onToggleTodo: TodoActions["toggleTodo"];
  onRemoveTodo: TodoActions["removeTodo"];
}
