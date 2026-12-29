"use client";

import Link from "next/link";
import FormBasicTableList from "../components/FormBasicTableList";
import { useFormBasicSavedForms } from "../hooks/useFormBasicSavedForms";

export default function FormsListScreen() {
  const { forms, storageStatus, storageError, initializeStorage } = useFormBasicSavedForms();
  const hasForms = forms.length > 0;
  const isLoading = storageStatus === "idle" || storageStatus === "loading";
  const hasStorageError = storageStatus === "error" || storageError !== null;

  return (
    <main className="min-w-0 space-y-4 p-6">
      <h1 className="text-2xl font-semibold">All Forms</h1>
      <Link
        className="inline-block rounded-sm underline focus-visible:outline-2 focus-visible:outline-offset-4"
        href="/forms/new"
      >
        Create Form
      </Link>
      {isLoading && (
        <p role="status">{hasForms ? "Refreshing saved forms…" : "Loading saved forms…"}</p>
      )}
      {hasStorageError && (
        <section className="space-y-3 rounded-md border p-4">
          <div role="alert">
            <h2 className="font-semibold">Could not load saved forms</h2>
            <p>{storageError || "Local form storage is unavailable. Please retry."}</p>
            {hasForms && <p>Showing the last successfully loaded forms.</p>}
          </div>
          <button
            type="button"
            className="rounded-md border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50"
            disabled={isLoading}
            onClick={() => {
              // The saved-data hook exposes retry failures through storageError.
              void initializeStorage().catch(() => undefined);
            }}
          >
            Retry loading forms
          </button>
        </section>
      )}
      {storageStatus === "ready" && !hasForms && !hasStorageError && (
        <p role="status">No saved forms yet. Select Create Form to make your first form.</p>
      )}
      {hasForms && <FormBasicTableList forms={forms} />}
    </main>
  );
}
