import Link from "next/link";
import { DEFAULT_FORM_BASIC_BUTTON_TITLE } from "../constants/form-basic.constants";
import { getFormBasicDisplayTitle } from "../utils/form-basic.utils";
import type { FormBasicTableListProps } from "../types/form-basic.types";

const createdAtFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default function FormBasicTableList({ forms }: FormBasicTableListProps) {
  return (
    <div
      role="region"
      aria-label="Saved forms table"
      tabIndex={0}
      className="max-w-full overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <table className="w-full min-w-5xl table-fixed border-collapse text-left">
        <caption className="pb-3 text-left font-medium">Saved forms</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="px-3 py-2">
              Form ID
            </th>
            <th scope="col" className="px-3 py-2">
              Title
            </th>
            <th scope="col" className="px-3 py-2">
              Description
            </th>
            <th scope="col" className="px-3 py-2">
              Button title
            </th>
            <th scope="col" className="px-3 py-2">
              Questions
            </th>
            <th scope="col" className="px-3 py-2">
              Created
            </th>
          </tr>
        </thead>
        <tbody>
          {forms.map((form) => (
            <tr key={form.id} className="border-b align-top">
              <td className="px-3 py-2 [overflow-wrap:anywhere]">{form.id}</td>
              <td className="px-3 py-2 [overflow-wrap:anywhere]">
                <Link
                  className="rounded-sm underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  href={`/forms/${encodeURIComponent(form.id)}`}
                >
                  {getFormBasicDisplayTitle(form.settings.title)}
                </Link>
              </td>
              <td className="px-3 py-2 [overflow-wrap:anywhere] whitespace-pre-wrap">
                {form.settings.description.trim() ? form.settings.description : "—"}
              </td>
              <td className="px-3 py-2 [overflow-wrap:anywhere]">
                {form.settings.buttonTitle.trim() || DEFAULT_FORM_BASIC_BUTTON_TITLE}
              </td>
              <td className="px-3 py-2">{form.questions.length}</td>
              <td className="px-3 py-2">
                <time dateTime={form.createdAt}>
                  {createdAtFormatter.format(new Date(form.createdAt))} IST
                </time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
