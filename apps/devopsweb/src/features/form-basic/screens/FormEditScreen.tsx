import type { FormEditScreenProps } from "../types/form-basic.types";

export default function FormEditScreen({ formId }: FormEditScreenProps) {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Edit Form</h1>
      {formId && <p>Form ID: {formId}</p>}
      <p>Editing an existing form will be available here.</p>
    </main>
  );
}
