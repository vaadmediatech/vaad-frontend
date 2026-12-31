import { Loading } from "@vaad/ui/components/loading"
import { type ReactNode, Suspense } from "react"

import { PartnersDashboard } from "@/features/dashboard/components/partners-dashboard"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<Loading label="Loading dashboard…" />}>
      <PartnersDashboard>{children}</PartnersDashboard>
    </Suspense>
  )
}
