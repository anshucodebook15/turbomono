# Feature Development Guide — Todos Reference

> **Purpose:** Follow this file to create a feature and maintain its coding structure. Follow `agents/rules.md` for coding and naming conventions.

Use `src/features/todos/` as a working reference for client state, service actions, hook subscriptions, and prop-driven components. This template applies to new features. Preserve existing feature conventions and documented contract exceptions unless migration is requested.

## 1. Inspect and define the contract

Read the required project instructions, actual reference files, and relevant installed Next.js guides before framework implementation. Record scope, actions, state ownership, validation, persistence, and acceptance criteria before coding. The todos contract is `context/todos-contract.md`.

## 2. Establish the feature structure

The current reference is:

```text
src/features/todos/
  components/TodoForm.tsx
  components/TodoList.tsx
  constants/todo.constants.ts
  hooks/useTodos.ts
  services/todo.service.ts
  store/todo.store.ts
  types/todo.types.ts
  tests/TodosFeature.test.tsx
  tests/todo.service.test.ts
  index.tsx
src/app/todo/page.tsx
```

- Use plural kebab-case feature folders and singular resource stems for grouped files.
- Preserve layer names: `api`, `components`, `constants`, `hooks`, `services`, `store`, and `types`. Create folders only when implementation files are needed.
- Use camelCase hook filenames matching exports, such as `useTodos.ts` and `useTodos`.
- Use `.constants.ts`, `.service.ts`, `.store.ts`, and `.types.ts` grouped filenames.
- Default-export a PascalCase feature entry: `TodosFeature` or `FormsFeature`.
- Add schemas, utilities, and tests for real requirements. Do not add empty API placeholders.
- Keep internal imports short and relative; routes import the public entry through `@/src/features/`.

## 3. Define types and validation

Define data types and action/store contracts before implementing state. Infer data types from schemas when they describe the same contract. Use `import type` for type-only dependencies. Todos shares `TodoActions` between its store and service, and defines component props in `todo.types.ts`.

## 4. Implement the state owner

Stores own immutable state transitions. Todos starts with an empty array; IDs are generated inside `addTodo`, never during rendering or module initialization. Add uses spread, toggle uses map, and removal uses filter. Stores must not import services, UI, or API functions. Keep temporary input and error state local to components.

## 5. Implement the service facade

Expose every required shared-state action through a camelCase service object. Services call store actions through `getState()` and own validation and coordinated operations. Todos trims titles and rejects blank input before mutation; add, toggle, and remove all delegate to the store. Services never call React hooks or import UI.

## 6. Subscribe through the hook

Use Zustand selectors for reactive reads. Return selected data and service method references. `useTodos` exposes `todos`, `addTodo`, `toggleTodo`, and `removeTodo`. A service getter or `getState()` snapshot does not replace a React subscription.

## 7. Add constants and API operations when needed

Todos uses `EMPTY_TODO_TITLE_MESSAGE` from `todo.constants.ts`. Use uppercase exports for shared fixed values and camelCase for local variables. Add operation-named API files such as `getTodos.ts` only when transport is implemented. Services coordinate API calls; API files handle requests, responses, and transport errors without store mutation or UI logic. Todos has no backend or durable persistence.

## 8. Compose prop-driven UI

The client entry calls `useTodos` and passes data/callbacks to `TodoForm` and `TodoList`. Components and entry do not import stores, services, or API functions directly. The form owns input/error state. The list owns deletion confirmation and restores focus after successful removal. Use accessible labels, keyboard-operable controls, and stable item keys. Remove debug logging and unused bindings.

## 9. Mount through a thin route

```tsx
import TodosFeature from "@/src/features/todos";

const Page = () => <TodosFeature />;

export default Page;
```

The route remains a Server Component; the feature entry establishes the interactive client boundary.

## 10. Trace the runtime flow

```text
Read: UI -> useTodos -> store selector -> reactive UI
Add: TodoForm -> hook-exposed service -> trim/validate -> store add -> reactive UI
Toggle: TodoList -> hook-exposed service -> store toggle -> reactive UI
Delete: TodoList confirmation -> hook-exposed service -> store remove -> reactive UI
Remote, when required: UI -> hook-exposed service -> API -> backend
```

Keep dependencies one-way. Stores never call their services. Complete required actions across every layer. Full reload resets todos; client navigation retains the module-level store while the runtime remains active.

## 11. Implement and verify one interaction at a time

1. Establish the required skeleton, contract, and types.
2. Implement store transitions, service methods, and hook exposure.
3. Connect components, entry, and route.
4. Test observable interactions, validation failures, independent records, immutable snapshots, and declared persistence behavior.
5. Run relevant tests, TypeScript, ESLint, formatting, and diff checks following `agents/testing.md`.
6. Report actual results and unavailable checks. Verify browser layout and reload behavior separately.
7. Update `context/progress-tracker.md` after meaningful changes and update affected contracts/guides when behavior or standards change.

Todos tests demonstrate the service boundary and full add/toggle/delete interaction flow. Do not refactor unrelated features merely to adopt this template.
