import { FormBasicActions } from "../components/FormBasicActions";
import { FormBasicPreview } from "../components/FormBasicPreview";
import { FormBasicDataFlowTest } from "../components/FormBasicDataFlowTest";
import { FormBasicSettings } from "../components/FormBasicSettings";
import { FormBasicQuestionPanel } from "../components/FormBasicQuestionPanel";
import type { FormBuilderScreenProps } from "../types/form-basic.types";

export default function FormBuilderScreen({
  title,
  description,
  buttonTitle,
  displayTitle,
  displayButtonTitle,
  questions,
  addQuestion,
  updateQuestion,
  removeQuestion,
  updateTitle,
  updateDescription,
  updateButtonTitle,
  hasUnsavedChanges,
  isStorageLoading,
  storageError,
  onCreateForm,
  onCancel,
}: FormBuilderScreenProps) {
  return (
    <main className="form-basic">
      <div className="fb-container">
        <header className="fb-panel flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h1 className="fb-title">Form basic</h1>
            <p className="fb-description">
              Build your form and see your changes in the live preview.
            </p>
          </div>
        </header>
        <div className="fb-layout">
          <div className="fb-editor-column">
            <FormBasicSettings
              title={title}
              description={description}
              buttonTitle={buttonTitle}
              onButtonTitleChange={updateButtonTitle}
              onTitleChange={updateTitle}
              onDescriptionChange={updateDescription}
            />
            <FormBasicQuestionPanel
              questions={questions}
              onAddQuestion={addQuestion}
              onUpdateQuestion={updateQuestion}
              onRemoveQuestion={removeQuestion}
            />
          </div>
          <div className="min-w-0">
            <FormBasicPreview
              questions={questions}
              title={displayTitle}
              description={description}
              buttonTitle={displayButtonTitle}
            />
          </div>
        </div>
        <FormBasicDataFlowTest
          settings={{ title, description, buttonTitle }}
          questions={questions}
        />

        <FormBasicActions
          settings={{ title, description, buttonTitle }}
          questions={questions}
          hasUnsavedChanges={hasUnsavedChanges}
          isStorageLoading={isStorageLoading}
          storageError={storageError}
          onCreateForm={onCreateForm}
          onCancel={onCancel}
        />

        <footer className="fb-description">
          Draft edits reset on reload. Created forms are saved in this browser.
        </footer>
      </div>
    </main>
  );
}
