# New Feature Guide — Replicate Todos First

Use `src/features/todos/` as the reference for the feature layers, exports, and state flow. Apply the naming and formatting conventions in [rules.md](./rules.md) when creating files and functions for a new feature.

The Todos examples show the reference structure and state flow with filenames adapted to `rules.md`. Check the repository for the actual source paths.

## Step 1 — Study the Actual Source

### Example

```text
src/features/todos/
  api/
    getTodos.ts  # add when the request is implemented
  components/
  constants/
    todo.constants.ts
  hooks/
    useTodos.ts
  services/
    todo.service.ts
  store/
    todo.store.ts
  types/
    todo.types.ts
  index.tsx

src/app/todo/page.tsx
```

### Rules

- Read every reference file and inspect every folder before scaffolding. Read project context and relevant installed Next.js guides before framework implementation.
- The reference API file is empty, and `components/` has no files.
- The entry renders placeholder UI. Constants are not imported by the hook, service, store, or entry. There is no backend or persistence.
- Record the new feature's scope, actions, state, validation, and persistence before coding.
- Do not present missing functionality as an implemented todos example.

## Step 2 — Replicate the Skeleton Before Development

### Example

| Layer      | Example path                  | Naming/export pattern                            |
| ---------- | ----------------------------- | ------------------------------------------------ |
| API        | `api/getTodos.ts`             | camelCase filename matching the API operation    |
| Components | `components/`                 | Empty; no source component to copy               |
| Constants  | `constants/todo.constants.ts` | Grouped `.constants.ts`; uppercase named objects |
| Hook       | `hooks/useTodos.ts`           | camelCase filename; named `useTodos` function    |
| Service    | `services/todo.service.ts`    | Named `todoService` object                       |
| Store      | `store/todo.store.ts`         | Named `useTodoStore` Zustand hook                |
| Types      | `types/todo.types.ts`         | Named `Todo` and `TodoStore` interfaces          |
| Entry      | `index.tsx`                   | Default-exported `TodoFeature` arrow component   |

### New feature filename examples

```text
src/features/forms/
  api/                         # getForms.ts when a request is needed
  components/                  # FormsTable.tsx when implemented
  constants/form.constants.ts
  hooks/useForms.ts
  services/form.service.ts
  store/form.store.ts
  types/form.types.ts
  index.tsx
```

Use the naming conventions in [rules.md](./rules.md) for additional files, such as `schemas/form.schema.ts`, `utils/form.utils.ts`, and `tests/FormsTable.test.tsx`.

### Naming by responsibility

Use these examples for new feature files. Preserve the guide's default entry export and service facade.

| Responsibility | Example                          | Owns                                  |
| -------------- | -------------------------------- | ------------------------------------- |
| Route          | `page.tsx`                       | Route composition                     |
| Feature entry  | `index.tsx` / `FormsFeature`     | Feature composition                   |
| Component      | `FormCanvas.tsx`                 | UI                                    |
| Hook           | `useFormBuilder.ts`              | React subscriptions and orchestration |
| API            | `getForms.ts`                    | Backend communication                 |
| Service        | `form.service.ts`                | Domain rules and actions              |
| Store          | `form.store.ts` / `useFormStore` | Shared client state and state updates |
| Schema         | `form.schema.ts`                 | Runtime validation                    |
| Types          | `form.types.ts`                  | TypeScript contracts                  |
| Utils          | `form.utils.ts`                  | Pure helpers                          |
| Constants      | `form.constants.ts`              | Fixed reusable values                 |
| Test           | `FormCanvas.test.tsx`            | Source behavior verification          |

### Rules

- Start with the equivalent feature layers and `index.tsx`. Add API operation files and components as their behavior is implemented.
- Use a plural kebab-case feature folder and a singular resource stem for grouped dot-notation files. Use kebab-case for multiword grouped stems.
- Preserve `api`, `components`, `constants`, `hooks`, `services`, `store`, and `types` exactly.
- Use `.constants.ts` for grouped constants, camelCase operation filenames such as `getForms.ts`, and camelCase hook filenames such as `useForms.ts`.
- For a new Forms feature, default-export `FormsFeature` from `index.tsx`. Use named exports such as `useForms`, `formService`, and `useFormStore`.
- Keep the API and component responsibilities in their existing layers. Git tracks these directories once they contain implementation files.
- Add files for actual feature requirements and tests later without replacing this baseline.
- Use short relative imports internally and the configured `@/src/features/` alias from routes, as todos does.

## Step 3 — Define Resource and Store Interfaces

### Example

Source: `src/features/todos/types/todo.types.ts`.

```ts
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export interface TodoStore {
  todos: Todo[];
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
}
```

### Rules

- Define interfaces in `.types.ts` before implementing their store.
- Keep state shape and action signatures explicit. Match action names and arguments across all layers.
- Use PascalCase for types, interfaces, classes, components, and component filenames. Use camelCase for variables, functions, and actions. Name actions with verbs, use prefixes such as `is` or `has` for booleans, and pair event handlers such as `handlePublish` with callback props such as `onPublish`. Use `import type` for type-only dependencies.
- Keep JSX, HTTP requests, and state mutation out of type files.

## Step 4 — Implement the Zustand State Owner

### Example

Source: `src/features/todos/store/todo.store.ts`.

```ts
import { create } from "zustand";
import { TodoStore } from "../types/todo.types";

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [
    {
      id: crypto.randomUUID(),
      title: "Learn Zustand",
      completed: false,
    },
  ],

  addTodo: (title) =>
    set((state) => ({
      todos: [
        ...state.todos,
        {
          id: crypto.randomUUID(),
          title,
          completed: false,
        },
      ],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),
}));
```

### Rules

- Use typed Zustand `create`, exporting `use` + singular resource + `Store`.
- Store actions own immutable state updates through functional `set` callbacks.
- Append with spread; update with `map` and object spread; remove with `filter`.
- Generate new item IDs inside the add action. The reference also generates a seed ID at module initialization; use seed data only when required and follow installed Next.js rendering guidance.
- Keep shared resource data in this store instead of duplicating the collection in hook state.
- The store must not import its service, UI, or API layer.
- This source has no persistence middleware, loading/error state, or validation. Add required behaviors deliberately; do not claim they exist already.
- The sample preserves the original normal interface import. New code should use `import type` as required by project TypeScript standards.

## Step 5 — Implement the Service Facade

### Example

Source: `src/features/todos/services/todo.service.ts`.

```ts
import { useTodoStore } from "../store/todo.store";

export const todoService = {
  get todos() {
    return useTodoStore.getState().todos;
  },

  addTodo(title: string) {
    useTodoStore.getState().addTodo(title);
  },

  toggleTodo(id: string) {
    useTodoStore.getState().toggleTodo(id);
  },
};
```

### Rules

- Export a camelCase resource service object and retain this facade even for simple shared-state actions.
- Invoke store actions with `getState()`; do not call React hooks inside service methods.
- Keep immutable updates in the store. Add feature domain decisions to service methods as required.
- The getter returns an imperative snapshot; it does not subscribe React to updates.
- Todos does not expose removal through the service. Add required actions through every layer when developing the new feature.
- Do not bypass the service for simple shared-state mutations. This follows todos exactly and supersedes older optional-service guidance.

## Step 6 — Subscribe and Expose Actions Through the Hook

### Example

Todos hook example using `hooks/useTodos.ts`.

```ts
"use client";
import { todoService } from "../services/todo.service";
import { useTodoStore } from "../store/todo.store";

export function useTodos() {
  const todos = useTodoStore((state) => state.todos);

  return {
    todos,
    addTodo: todoService.addTodo,
    toggleTodo: todoService.toggleTodo,
  };
}
```

### Hook filenames for new features

Match the camelCase filename to the named hook export. Add each hook when its responsibility is needed.

```text
useForms.ts
useFormBuilder.ts
useFormActions.ts
```

### Rules

- Keep the client directive first. Match the camelCase filename to the named hook export, as in `useForms.ts` and `useForms`.
- Read reactive state with Zustand selectors; return selected data and service method references as one object.
- Keep mutations out of the hook; expose the service facade.
- Do not substitute a service getter or bare `getState()` read for a subscription.
- Todos exposes only add/toggle here. Store actions do not automatically become public hook actions.

## Step 7 — Preserve Constants and API Locations

### Example

Todos constants example using `constants/todo.constants.ts`.

```ts
export const TODO_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const TODO_FILTER = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};
```

The reference API file is empty. Add `api/getTodos.ts` when implementing the list request.

### API filenames for new features

Use one camelCase file per operation and match its exported function to the filename. Add files for the requests the feature implements.

```text
api/
  getForms.ts
  getForm.ts
  createForm.ts
  updateForm.ts
  publishForm.ts
```

### Rules

- Keep fixed values in a grouped `.constants.ts` file such as `form.constants.ts`. Use UPPER_SNAKE_CASE for exported fixed values and camelCase for ordinary local variables.

- Define values appropriate to the new feature rather than copying unrelated todo priorities.
- Put transport code in operation-named files when backend behavior is required. Match the export to the filename, as in `getForms` in `getForms.ts`.
- Todos has no API imports, requests, response contracts, or remote runtime path. Do not invent one as a copied example.
- For required backend work, extend the service to coordinate the API; define validation, pending/error handling, and persistence explicitly. Do not put requests in UI or stores.

## Step 8 — Compose the Entry and Components

### Example

Source: `src/features/todos/index.tsx`.

```tsx
"use client";
import { useTodos } from "./hooks/useTodos";
const TodoFeature = () => {
  const { todos, addTodo, toggleTodo } = useTodos();

  console.log("Todos from store", todos);

  return <div>Lets Create a Feature For a todo App</div>;
};

export default TodoFeature;
```

### Rules

- Keep `index.tsx` as a client entry with a PascalCase `Feature` arrow component and default export, such as `FormsFeature` for the Forms feature.
- Call the feature hook and destructure its public interface here.
- Develop requested presentation components inside `components/` and compose them from the entry with data/callback props.
- Components and entry must not import services, stores, or API functions directly.
- The reference has no component files to demonstrate their names or implementation. Apply the project's PascalCase component convention when adding real components.
- The log and placeholder above document the exact source. Replace them with requested UI; omit debugging and unused action bindings in completed code.

## Step 9 — Mount the Feature Through Its Public Entry

### Example

Source: `src/app/todo/page.tsx` (inactive commented import omitted).

```tsx
import TodoFeature from "@/src/features/todos";

const Page = () => {
  return (
    <div>
      <TodoFeature />
    </div>
  );
};

export default Page;
```

### Rules

- Import the default feature entry through the configured root alias.
- Keep the route thin; shared state and domain behavior stay inside the feature layers.
- Keep the interactive boundary in the entry. A route does not need a client directive merely to mount a client feature.

## Step 10 — Trace the Exact Runtime Flow

### Example

```text
READ
TodoFeature -> useTodos -> useTodoStore(state => state.todos)
-> subscribed todos returned to TodoFeature

ADD (when UI invokes the exposed action)
UI -> hook's addTodo -> todoService.addTodo(title)
-> useTodoStore.getState().addTodo(title)
-> set + array spread -> selector subscription -> updated UI

TOGGLE (when UI invokes the exposed action)
UI -> hook's toggleTodo -> todoService.toggleTodo(id)
-> useTodoStore.getState().toggleTodo(id)
-> set + map -> selector subscription -> updated UI

REMOVE IN CURRENT SOURCE
TodoStore contract -> store filter implementation
No service method -> no hook action -> no UI interaction

API / CONSTANTS IN CURRENT SOURCE
Present structurally; disconnected from runtime
```

### Rules

- Preserve writes through UI -> hook -> service -> store action -> immutable update -> subscribed UI.
- Preserve reads through UI -> hook -> store selector.
- Dependencies stay one-way: stores must not call their services.
- Complete every required action through all layers; an implementation in the store alone does not make it usable from UI.
- The current placeholder entry does not invoke the exposed actions. The add/toggle paths above describe what happens when those callbacks are invoked.
- In-memory state updates do not provide persistence or backend saving.

## Step 11 — Develop and Verify After Replication

### Example

```text
Inspect todos -> replicate folders/files/exports
-> define types -> implement store -> service -> hook
-> constants/API when needed -> components/entry -> route
-> verify requested interactions and declared persistence behavior
```

### Rules

- Finish the skeleton first, then implement one requested interaction at a time in dependency order.
- Preserve the reference facade, exports, and store ownership. Apply the naming and formatting conventions in `agents/rules.md` throughout development.
- Apply product validation and error requirements; missing todos behavior is not an exemption from correctness.
- Follow agents/testing.md for test locations and commands. Todos has no tests to copy as source examples.
- Verify immutable transitions, reactive rendering, exposed actions, user interactions, and reload behavior.
- Run relevant tests, TypeScript, ESLint, and formatting checks. Report actual outcomes and unavailable checks.
- Update context/progress-tracker.md after meaningful changes. Do not refactor existing features merely to adopt this template.
