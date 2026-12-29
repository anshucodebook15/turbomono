# Question Builder — Development Plan

## 1. Goal

Archive status on 2026-11-18 IST: the feature is preserved in `bin/form-question/`, its contract is [form-question-contract.md](form-question-contract.md), and the former route is in `../route/page.tsx`. `/form-question` is removed from the active app. The original development plan follows as historical reference.

Build a dynamic question management system for the Next.js Form Builder.

Users should be able to add, configure, reorder, delete, and preview questions. Each question type should render its corresponding input component automatically.

### Scope

- Dynamic question creation and editing
- Multiple question types
- Type-specific configuration
- Drag-and-drop question ordering
- Live form preview
- Required-field validation
- Response data collection
- Zustand in-memory state

### Out of Scope

- Backend APIs
- Database integration
- Authentication
- External form submission
- Persistent storage across reloads
- Advanced conditional question logic

---

## 2. Architecture Rules

Follow the existing `src/features/todos/` pattern defined in `feature.md`.

### Read Flow

`Component → useForms() → Zustand selector → Reactive UI`

### Write Flow

`Component → useForms() → formService → Zustand action → Updated UI`

### Responsibilities

| Layer         | Responsibility                             |
| ------------- | ------------------------------------------ |
| Types         | Question, Form, and Response interfaces    |
| Constants     | Question types and default configurations  |
| Store         | Shared state and immutable updates         |
| Service       | Business logic and action coordination     |
| Hook          | Reactive state and exposed service actions |
| Components    | Question editing and rendering             |
| API           | Empty until backend integration            |
| Feature Entry | Compose the form builder interface         |

Components must not directly import the store, service, or API.

---

## 3. Feature Structure

```text
src/features/forms/
├── api/
│   └── form-api.ts
├── components/
│   ├── FormBuilder.tsx
│   ├── FormSettings.tsx
│   ├── QuestionList.tsx
│   ├── QuestionEditor.tsx
│   ├── QuestionRenderer.tsx
│   ├── FormPreview.tsx
│   └── fields/
│       ├── ShortTextField.tsx
│       ├── EmailField.tsx
│       ├── AddressField.tsx
│       └── SelectField.tsx
├── constants/
│   └── form.constant.ts
├── hooks/
│   └── use-form.ts
├── services/
│   └── form.service.ts
├── store/
│   └── form.store.ts
├── types/
│   └── form.types.ts
└── index.tsx
```

Add additional field components only when their question types are implemented.

---

## 4. Question Data Model

Every question should have a common configuration.

```ts
interface Question {
  id: string;
  type: QuestionType;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: QuestionOption[];
}

interface QuestionOption {
  id: string;
  label: string;
  value: string;
}
```

Question IDs must remain stable during editing and reordering.

### Supported Question Types

| Type          | Input                   |
| ------------- | ----------------------- |
| short_text    | Text input              |
| long_text     | Textarea                |
| email         | Email input             |
| name          | First and last name     |
| phone         | Phone input             |
| url           | URL input               |
| number        | Numeric input           |
| dropdown      | Select dropdown         |
| multi_select  | Multiple selections     |
| single_select | Single selection        |
| date          | Date picker             |
| time          | Time picker             |
| datetime      | Date and time picker    |
| rating        | Rating input            |
| password      | Password input          |
| address       | Composite address input |

### Type-Specific Configuration

- Text fields: placeholder
- Select fields: options
- Rating: maximum rating
- Address: predefined subfields
- Name: first and last name

Extend the question type definitions when implementing type-specific settings.

---

## 5. Question Configuration Logic

### Add Question

1. User clicks **Add Question**.
2. Create a question with a unique ID.
3. Assign the default question type.
4. Append the question to the draft.
5. Update the live preview.

### Update Question

1. User changes label, type, placeholder, or required status.
2. Hook exposes the update action.
3. Service forwards the validated update.
4. Zustand updates the matching question immutably.
5. Preview re-renders automatically.

### Change Question Type

1. Update the selected question type.
2. Apply the new type's default configuration.
3. Remove incompatible type-specific settings.
4. Preserve the question ID and applicable common settings.
5. Render the new input component.

### Delete Question

1. User clicks the delete icon.
2. Remove the matching question by ID.
3. Update the question list and preview.

### Reorder Questions

1. User drags a question.
2. Capture its source and destination positions.
3. Reorder the questions array.
4. Preserve question IDs and configurations.
5. Preview reflects the new order.

---

## 6. Dynamic Question Renderer

Create a centralized question-type registry.

### Rendering Flow

`Question → Read type → Resolve component → Render input`

### Rules

- Each question type maps to one field component.
- The renderer receives question configuration through props.
- All field components follow a consistent value/change contract.
- The same renderer is used for live preview and public form.
- Unknown question types must have a safe fallback.

### Composite Questions

An Address question is one question containing multiple inputs:

- Street address
- City
- State / Region
- Postal code
- Country

Its response is stored as one structured object associated with the question ID.

Name questions follow the same composite-field approach.

---

## 7. Form State Design

Use Zustand as the single shared state owner.

### State

```ts
interface FormStore {
  forms: Form[];
  draft: Form | null;
  responses: FormResponse[];
}
```

### Required Actions

| Action           | Purpose               |
| ---------------- | --------------------- |
| addQuestion      | Create question       |
| updateQuestion   | Update configuration  |
| removeQuestion   | Delete question       |
| reorderQuestions | Change order          |
| saveForm         | Save draft into forms |
| submitResponse   | Add a form response   |

Implement actions through the store, service, and hook layers.

Keep question editing state in the draft. Do not mutate the saved form until Save is triggered.

---

## 8. Live Preview Logic

The preview subscribes to the current draft.

### Flow

`Question Editor → Zustand draft update → Form Preview → Question Renderer`

### Requirements

- Show changes immediately.
- Reflect question order.
- Display required indicators.
- Display placeholders and options.
- Render composite fields correctly.
- Do not save preview input as a submitted response.

---

## 9. Response Data Structure

Keep question definitions separate from submitted answers.

```ts
interface FormResponse {
  id: string;
  formId: string;
  submittedAt: string;
  answers: Record<string, AnswerValue>;
}
```

Define `AnswerValue` to support strings, numbers, arrays, and structured objects.

### Answer Mapping

| Type                    | Value    |
| ----------------------- | -------- |
| Text, email, phone      | string   |
| Number, rating          | number   |
| Dropdown, single select | string   |
| Multi select            | string[] |
| Address                 | object   |
| Name                    | object   |
| Date, time, datetime    | string   |

Use question IDs as answer keys.

---

## 10. Validation Rules

Implement validation based on question configuration.

- Required questions cannot be empty.
- Email must have a valid email format.
- URL must have a valid URL format.
- Number must contain a valid numeric value.
- Dropdown selections must match configured options.
- Multi-select values must match configured options.
- Composite fields must validate their required subfields.
- Show validation errors before submission.

Validation should be reusable between the preview and public form.

---

## 11. Development Phases

### Phase 1 — Foundation

**Goal:** Establish question data and state architecture.

- [x] Inspect the existing todos feature.
- [x] Replicate the required feature skeleton.
- [x] Define question and response types.
- [x] Define question-type constants.
- [x] Create Zustand store.
- [x] Create service facade.
- [x] Create `useForms()` hook.

**Completion:** Question state and actions work without UI.

### Phase 2 — Question Management

**Goal:** Create the question editor.

- [x] Build QuestionList.
- [x] Build QuestionEditor.
- [x] Implement Add Question.
- [x] Implement label editing.
- [x] Implement type selection.
- [x] Implement required toggle.
- [x] Implement placeholder editing.
- [x] Implement Delete Question.
- [x] Implement drag-and-drop reordering.

**Completion:** Questions can be created, configured, deleted, and reordered.

### Phase 3 — Basic Question Types

**Goal:** Implement the dynamic rendering system.

Start with:

- [x] Short text
- [x] Email
- [x] Dropdown
- [x] Address

Build the question renderer and type registry.

**Completion:** Each supported type renders correctly from configuration.

### Phase 4 — Live Preview

**Goal:** Connect the editor to the preview.

- [x] Build FormPreview.
- [x] Subscribe to the draft.
- [x] Render questions in their configured order.
- [x] Reflect label and type changes.
- [x] Reflect required settings.
- [x] Render composite fields.

**Completion:** Every question configuration change appears immediately.

### Phase 5 — Form Save and Responses

**Goal:** Complete the question lifecycle.

- [x] Save form definitions to Zustand memory.
- [x] Load saved forms for editing.
- [x] Render saved form questions.
- [x] Collect input values.
- [x] Validate submitted answers.
- [x] Store responses in memory.
- [x] Display submission success state.

**Completion:** A form can be configured, saved, filled, and submitted in the same running application.

### Phase 6 — Remaining Question Types

**Goal:** Complete the question-type catalog.

- [ ] Long text
- [ ] Name
- [ ] Phone
- [ ] URL
- [ ] Number
- [ ] Multi select
- [ ] Single select
- [ ] Date
- [ ] Time
- [ ] Date & time
- [ ] Rating
- [ ] Password

**Completion:** All 16 question types render, validate, and collect values correctly.

---

## 12. Testing and Acceptance Criteria

Verify:

- Adding a question generates a unique ID.
- Updating a question does not affect other questions.
- Changing a question type updates the rendered component.
- Deleting a question updates the preview.
- Reordering preserves question data.
- Required validation blocks invalid submissions.
- Composite answers retain their structured values.
- Saving a form preserves its configuration in memory.
- Responses are associated with the correct form and question IDs.
- Client-side navigation retains the current in-memory state.

Follow `agents/testing.md` for test locations and commands.

Run the project's TypeScript, ESLint, formatting, and relevant test checks.

Update `context/progress-tracker.md` after meaningful changes.

---

## 13. Development Constraints

1. Follow `feature.md` naming and architecture.
2. Implement one phase at a time.
3. Do not introduce backend APIs or database dependencies.
4. Keep API files empty until backend functionality is required.
5. Keep state mutations inside Zustand.
6. Route shared-state mutations through the service facade.
7. Use hooks for reactive state subscriptions.
8. Keep question components reusable.
9. Do not duplicate question data across components.
10. Do not introduce advanced features outside the defined scope.

**Persistence limitation:** Zustand without persistence middleware stores data only in the current JavaScript runtime. Full reloads or new sessions lose the data. Cross-user public forms and durable submissions require a later persistence layer.

---

## Final Deliverable

A reusable dynamic question builder supporting configuration, rendering, live preview, validation, and in-memory response collection.

Implement the foundation and four initial question types first. Complete the remaining types only after the core question lifecycle works.
