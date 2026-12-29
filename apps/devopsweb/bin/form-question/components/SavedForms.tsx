import { useState } from "react";
import { BUTTON_CLASS, FIELD_CLASS } from "../constants/form-question.constant";
import { FormPreview } from "./FormPreview";
import type {
  ActionResult,
  Answers,
  FormDefinition,
  FormResponse,
} from "../types/form-question.types";

interface SavedFormsProps {
  forms: FormDefinition[];
  responses: FormResponse[];
  onLoad: (id: string) => void;
  onSubmit: (id: string, answers: Answers) => ActionResult;
}

export function SavedForms({ forms, responses, onLoad, onSubmit }: SavedFormsProps) {
  const [selectedId, setSelectedId] = useState("");
  const selected = forms.find((form) => form.id === selectedId) ?? forms[0];
  return (
    <section aria-label="Saved forms" className="space-y-5 border-t border-current/20 pt-8">
      <div>
        <h2 className="text-xl font-semibold">Saved forms & responses</h2>
        <p className="mt-2 text-sm opacity-65">
          Fill the saved version here. Draft changes only appear after saving again.
        </p>
      </div>
      {!selected ? (
        <p className="text-sm opacity-65">Save a form to start collecting responses.</p>
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <label className="min-w-48 flex-1 text-sm">
              Saved form
              <select
                className={FIELD_CLASS}
                value={selected.id}
                onChange={(event) => setSelectedId(event.target.value)}
              >
                {forms.map((form) => (
                  <option key={form.id} value={form.id}>
                    {form.title}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className={BUTTON_CLASS} onClick={() => onLoad(selected.id)}>
              Edit saved form
            </button>
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <FormPreview
              key={JSON.stringify(selected)}
              form={selected}
              onSubmit={(answers) => onSubmit(selected.id, answers)}
            />
            <section
              aria-label="Responses"
              className="space-y-4 rounded-lg border border-current/20 p-5"
            >
              <h3 className="font-semibold">
                Responses ({responses.filter((response) => response.formId === selected.id).length})
              </h3>
              {responses
                .filter((response) => response.formId === selected.id)
                .map((response, index) => (
                  <details key={response.id} className="rounded-lg border border-current/20 p-3">
                    <summary className="cursor-pointer text-sm">
                      Response {index + 1} ·{" "}
                      {new Date(response.submittedAt).toLocaleString("en-IN")}
                    </summary>
                    <dl className="mt-3 space-y-3 text-sm">
                      {response.definition.questions.map((question) => {
                        const answer = response.answers[question.id];
                        const display =
                          question.type === "password" && answer
                            ? "••••••"
                            : question.options
                              ? (Array.isArray(answer) ? answer : [answer])
                                  .map(
                                    (value) =>
                                      question.options!.find((option) => option.value === value)
                                        ?.label ?? "No answer",
                                  )
                                  .join(", ")
                              : answer === undefined
                                ? "No answer"
                                : typeof answer === "object"
                                  ? JSON.stringify(answer)
                                  : String(answer);
                        return (
                          <div key={question.id}>
                            <dt className="font-medium">{question.label}</dt>
                            <dd className="break-words opacity-70">{display}</dd>
                          </div>
                        );
                      })}
                    </dl>
                  </details>
                ))}
            </section>
          </div>
        </>
      )}
    </section>
  );
}
