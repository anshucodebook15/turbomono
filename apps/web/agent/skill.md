---
name: step-by-step-task-workflow
description: Runs every coding or content task through a fixed pipeline. Load the matching reference guide, apply the limits, execute only what was asked, then log the result with category, description, solution and timestamp. Use for requests like "create a Next.js component".
---

# Step-by-Step Task Workflow

Follow these steps **in order**. Do not skip, merge, or reorder them.
Do not add steps that are not listed here.

```
User prompt
   │
   ▼
[1] Read SKILL.md ──► [2] Load reference ──► [3] Load limit.md ──► [4] Execute ──► [5] Log ──► [6] Report
```

---

## Step 1: Read this file and classify the task

1. Read the user's prompt completely.
2. Pick exactly one **task category** from the list below.
3. Write one line to yourself: `Category: <category> | Goal: <one-sentence goal>`

| Category           | Example prompt                      | Reference to load               |
| ------------------ | ----------------------------------- | ------------------------------- |
| `nextjs-component` | "Create a Next.js pricing card"     | `reference/nextjs-guide.md`     |
| `nextjs-page`      | "Create an /about page"             | `reference/nextjs-guide.md`     |
| `nextjs-api`       | "Add an API route for contact form" | `reference/nextjs-guide.md`     |
| `other`            | Anything not listed                 | Ask the user which guide to use |

If the category is `other` and no reference exists, **stop and ask** the user. Do not guess.

---

## Step 2: Load the reference guide

1. Open **only** the reference file mapped to the category in Step 1.
2. Extract the conventions that apply: file structure, naming, patterns, imports.
3. Do not read other reference files "just in case".

> To support a new category, add `reference/<name>.md` and a new row to the table in Step 1.

---

## Step 3: Load `limit.md` (hard constraints)

1. Open `limit.md`.
2. Treat every rule in it as **mandatory**. If a rule conflicts with the user prompt or the reference, `limit.md` wins.
3. In short: do only the specific task requested and follow only the steps given here.

---

## Step 4: Execute the task

1. Make a short checklist (max 5 items) of what the prompt actually asks for.
2. Build exactly that checklist. Nothing extra.
3. Follow the reference guide's conventions and the limits from Step 3.
4. Verify before moving on:
   - [ ] Every checklist item is done
   - [ ] No file or feature was added beyond the request
   - [ ] No rule in `limit.md` was broken
5. If you are blocked or the request is ambiguous, ask one short question. Do not improvise.

---

## Step 5: Log the task

Append **one entry** to `task-log.md` using this exact format.
Get the timestamp from the system clock (e.g. `date -Iseconds`). Never invent it.

```markdown
## <YYYY-MM-DD HH:MM:SS +TZ>

- **Category:** <task category from Step 1>
- **Task description:** <what the user asked, one or two sentences>
- **Solution:** <what was built or done, files created or changed, key decisions>
- **Status:** <done | partial | blocked>
```

Rules for logging:

- Append only. Never edit or delete previous entries.
- One entry per task, written after execution, not before.
- If the task failed or is partial, still log it with the matching status.

---

## Step 6: Report to the user

Reply with:

1. What was done (one or two sentences).
2. The files created or changed.
3. Confirmation that the log entry was written.

Stop there. Do not propose extra work unless the user asks.
