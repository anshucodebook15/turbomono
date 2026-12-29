import Link from "next/link";
import type { FormResponsesScreenProps } from "../types/form-basic.types";

export default function FormResponsesScreen({ formId }: FormResponsesScreenProps) {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Form Responses</h1>
      {formId && <p>Form ID: {formId}</p>}
      <p>Response management and public link controls will appear here.</p>
      {formId && (
        <Link className="underline" href={`/forms/${encodeURIComponent(formId)}/edit`}>
          Edit Form
        </Link>
      )}
    </main>
  );
}
