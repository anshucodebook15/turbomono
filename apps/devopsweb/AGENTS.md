<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Application Building Context

Read the following files in order before implementing or making any architectural decision:

1. `agents/rules.md` — features rules, naming conventions, and others
2. `agents/feature.md` — feature develop structure and flow map
3. `agents/testing.md` — testing setup, test locations, and validation commands
4. `agents/git_workflow.md` — follow the project’s Git workflow and contribution requirements

Before developing a new feature, follow `agents/flow.md` to record its contract and phased checkpoints, then establish the todos-based structure described in `agents/feature.md` before behavior implementation. `agents/rules.md` owns coding and naming conventions; `agents/feature.md`

Update `context/progress-tracker.md` after each meaningful implementation change.

If implementation changes the architecture, scope, or standards documented in the context files, update the relevant file before continuing.
