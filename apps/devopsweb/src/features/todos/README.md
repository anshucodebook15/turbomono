# Todos

Open `/todo` to add tasks, toggle completion, and delete after confirmation. Blank titles are rejected and surrounding whitespace is trimmed. Tasks stay in memory; a full reload clears them.

Read: UI -> `useTodos` -> store selector. Write: UI -> hook-exposed service -> immutable store action. Components receive props and own temporary UI state. There is no backend/API placeholder.

See `context/todos-contract.md`, `agents/feature.md`, and `agents/testing.md` for behavior, layer structure, and validation commands.
