import type { FormBasicDataFlowTestProps } from "../types/form-basic.types";

export function FormBasicDataFlowTest({ settings, questions }: FormBasicDataFlowTestProps) {
  return (
    <section aria-label="Data flow test" className="fb-panel min-w-0">
      <header className="fb-box-header">
        <h2 className="fb-heading">Data flow test</h2>
        <p className="fb-description">
          Edit settings or add, edit, and delete questions to inspect the live form data. Preview
          answers stay local to the preview fields.
        </p>
      </header>
      <pre className="max-h-96 overflow-auto rounded-lg border border-[var(--fb-border)] bg-[var(--fb-background)] p-4 text-sm [overflow-wrap:anywhere] whitespace-pre-wrap">
        <code>{JSON.stringify({ settings, questions }, null, 2)}</code>
      </pre>
    </section>
  );
}
