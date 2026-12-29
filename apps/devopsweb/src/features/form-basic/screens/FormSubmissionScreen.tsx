import { FormBasicRespondentForm } from "../components/FormBasicRespondentForm";
import type { FormSubmissionScreenProps } from "../types/form-basic.types";

export default function FormSubmissionScreen({
  form,
  isLoading,
  storageError,
  onRetry,
  onSubmitResponse,
}: FormSubmissionScreenProps) {
  return (
    <main className="form-basic">
      <div className="fb-container max-w-2xl">
        {isLoading ? (
          <section className="fb-panel" aria-busy="true">
            <p role="status" className="fb-description">
              Loading form…
            </p>
          </section>
        ) : (
          <>
            {storageError && (
              <section className="fb-panel">
                <p role="alert" className="fb-error">
                  {storageError}
                </p>
                <button
                  type="button"
                  className="fb-button"
                  onClick={() => {
                    void onRetry().catch(() => undefined);
                  }}
                >
                  Retry loading form
                </button>
              </section>
            )}
            {form ? (
              <FormBasicRespondentForm
                key={form.id}
                form={form}
                onSubmitResponse={onSubmitResponse}
              />
            ) : (
              !storageError && (
                <section className="fb-panel">
                  <h1 className="fb-title">Form unavailable</h1>
                  <p className="fb-description">
                    This form could not be found in this browser. Open the link on the same site and
                    browser profile used to create it.
                  </p>
                </section>
              )
            )}
          </>
        )}
      </div>
    </main>
  );
}
