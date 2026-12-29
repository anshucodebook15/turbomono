# Todos feature contract

- Route `/todo`; default entry `TodosFeature`; hook `useTodos`.
- Scope: add tasks, toggle completion, and confirmed deletion. No backend or persistence.
- Start empty; IDs are generated inside add actions. State lives in `useTodoStore`.
- Reads: UI -> hook -> store selectors. Writes: UI -> hook-exposed service -> immutable store actions.
- Service trims titles and rejects blanks. Input and error state remain local to the form.
- Components receive props; deletion confirmation belongs to UI. Cancellation preserves state.
- Client navigation retains runtime state; full reload resets it.
- Acceptance: stable independent IDs, immutable updates, reactive UI, blank rejection, completion, and confirmed/cancelled deletion.
