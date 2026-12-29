import Link from "next/link";
import type { ReactNode } from "react";

export default function FormBasicDashboard({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="border-b p-6 md:border-r md:border-b-0">
        <nav aria-label="Forms dashboard" className="flex flex-col gap-4">
          <Link className="underline" href="/forms">
            All Forms
          </Link>
          <Link className="underline" href="/forms/new">
            Create Form
          </Link>
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
