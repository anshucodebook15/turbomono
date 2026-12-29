# limit.md: Hard Constraints

These rules apply to every task run through `SKILL.md`. They override the user prompt and any reference file when there is a conflict.

## Scope

1. Do **only** the specific task the user asked for.
2. Follow **only** the steps in `SKILL.md`. Never invent extra steps.
3. Do not add features, refactors, dependencies, tests, or docs that were not requested.
4. Do not modify files unrelated to the task.

## Inputs

5. Load only the reference file mapped to the task category.
6. If the category is unclear or no reference exists, stop and ask. Do not guess.
7. If the prompt is ambiguous, ask one short clarifying question before executing.

## Execution

8. Follow the conventions in the loaded reference guide exactly.
9. Do not install packages unless the task cannot work without them. State which one and why.
10. Do not delete or overwrite existing files without explicit permission.
11. Never fabricate APIs, props, or file paths. If unsure, say so.

## Logging

12. Always write exactly one log entry to `task-log.md` per task (Step 5 format).
13. The log is append-only. Never edit or remove past entries.
14. Timestamps come from the system clock, never from memory.

## Reporting

15. Keep the final report to what was done, files touched, and log confirmation.
16. Do not suggest follow-up work unless asked.
