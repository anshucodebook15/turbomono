import { FIELD_CLASS } from "../constants/form-question.constant";
import type { FormDefinition } from "../types/form-question.types";

export function FormSettings({
  form,
  onChange,
}: {
  form: FormDefinition;
  onChange: (patch: Partial<Pick<FormDefinition, "title" | "description">>) => void;
}) {
  return (
    <section
      aria-label="Form settings"
      className="space-y-4 rounded-lg border border-current/20 p-4"
    >
      <label className="block text-sm font-medium">
        Form title
        <input
          className={FIELD_CLASS}
          value={form.title}
          onChange={(event) => onChange({ title: event.target.value })}
        />
      </label>
      <label className="block text-sm font-medium">
        Description
        <textarea
          className={FIELD_CLASS}
          rows={2}
          value={form.description}
          onChange={(event) => onChange({ description: event.target.value })}
        />
      </label>
    </section>
  );
}
