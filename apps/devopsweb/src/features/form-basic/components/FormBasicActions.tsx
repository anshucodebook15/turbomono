import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ZodError } from "zod";
import type { FormBasicActionsProps } from "../types/form-basic.types";

export function FormBasicActions({
  settings,
  questions,
  hasUnsavedChanges,
  isStorageLoading,
  storageError,
  onCreateForm,
  onCancel,
}: FormBasicActionsProps) {
  const [isCreating, setIsCreating] = useState(false);
  const creating = useRef(false);
  const errorSummary = useRef<HTMLDivElement>(null);
  const linkInput = useRef<HTMLInputElement>(null);
  const [failure, setFailure] = useState<{ definition: string; messages: string[] } | null>(null);
  const [createdForm, setCreatedForm] = useState<{
    definition: string;
    title: string;
    path: string;
    url: string;
  } | null>(null);
  const [copyMessage, setCopyMessage] = useState("");
  const definition = JSON.stringify({ settings, questions });
  const messages = failure?.definition === definition ? failure.messages : [];
  const isAlreadyCreated = createdForm?.definition === definition;

  useEffect(() => {
    if (failure) errorSummary.current?.focus();
  }, [failure]);

  async function handleCreate() {
    if (creating.current || isStorageLoading || isAlreadyCreated) return;
    creating.current = true;
    setIsCreating(true);
    setFailure(null);
    setCopyMessage("");
    try {
      const saved = await onCreateForm({ settings, questions });
      const path = `/f/${encodeURIComponent(saved.id)}`;
      setCreatedForm({
        definition,
        title: saved.settings.title,
        path,
        url: new URL(path, window.location.origin).href,
      });
    } catch (error) {
      const messages =
        error instanceof ZodError
          ? error.issues.map((issue) =>
              issue.path[0] === "questions" && typeof issue.path[1] === "number"
                ? `Question ${issue.path[1] + 1} — ${issue.message}`
                : issue.message,
            )
          : [error instanceof Error ? error.message : "Could not create the form. Please retry."];
      setFailure({ definition, messages });
    } finally {
      creating.current = false;
      setIsCreating(false);
    }
  }

  function handleCancel() {
    if (creating.current) return;
    if (hasUnsavedChanges && !window.confirm("Discard this draft and return to the home page?")) {
      return;
    }
    setCreatedForm(null);
    setFailure(null);
    onCancel();
  }

  async function handleCopyLink() {
    if (!createdForm) return;
    try {
      await navigator.clipboard.writeText(createdForm.url);
      setCopyMessage("Link copied.");
    } catch {
      setCopyMessage("Copy the selected link manually.");
      linkInput.current?.focus();
      linkInput.current?.select();
    }
  }

  return (
    <section aria-label="Form actions" className="fb-panel min-w-0">
      <div className="flex flex-wrap justify-end gap-3" aria-busy={isCreating}>
        <button
          type="button"
          className="fb-button fb-secondary-button"
          onClick={handleCancel}
          disabled={isCreating}
        >
          Cancel
        </button>
        <button
          type="button"
          className="fb-button"
          onClick={handleCreate}
          disabled={isCreating || isStorageLoading || isAlreadyCreated}
        >
          {isCreating ? "Creating form…" : "Create form"}
        </button>
      </div>
      {isStorageLoading && <p role="status">Loading saved forms…</p>}
      {messages.length > 0 ? (
        <div ref={errorSummary} role="alert" tabIndex={-1} className="fb-error fb-action-feedback">
          <p>Review the form and try again.</p>
          <ul className="list-inside list-disc">
            {messages.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </div>
      ) : (
        storageError && (
          <p role="alert" className="fb-error">
            {storageError}
          </p>
        )
      )}
      {createdForm && (
        <div className="min-w-0 space-y-3">
          <p role="status" className="fb-label [overflow-wrap:anywhere]">
            Form created — {createdForm.title}
          </p>
          <p className="fb-description">
            This link opens in the browser profile where you created the form.
          </p>
          <label className="fb-label" htmlFor="form-basic-created-link">
            Form link
          </label>
          <input
            ref={linkInput}
            id="form-basic-created-link"
            className="fb-control"
            readOnly
            value={createdForm.url}
            onFocus={(event) => event.currentTarget.select()}
          />
          <div className="flex flex-wrap gap-3">
            <Link href={createdForm.path} prefetch={false} className="fb-button">
              Open form
            </Link>
            <button
              type="button"
              className="fb-button fb-secondary-button"
              onClick={handleCopyLink}
            >
              Copy link
            </button>
          </div>
          <p role="status" className="fb-description">
            {copyMessage}
          </p>
        </div>
      )}
    </section>
  );
}
