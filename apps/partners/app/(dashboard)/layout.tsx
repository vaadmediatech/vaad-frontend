import type { ReactNode } from "react"

import { PartnersDashboard } from "@/features/dashboard/components/partners-dashboard"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <PartnersDashboard>{children}</PartnersDashboard>
}
