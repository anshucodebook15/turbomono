import FormBasicDashboard from "@/src/features/form-basic/components/FormBasicDashboard";
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <FormBasicDashboard>{children}</FormBasicDashboard>;
}
