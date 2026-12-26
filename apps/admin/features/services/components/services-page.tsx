import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { ServiceRequestMetrics } from "./service-request-metrics"
import { ServiceRequestsTable } from "./service-requests-table"

export function ServicesPage() {
  return (
    <>
      <DashboardPageHeader title="Service Request" />
      <ServiceRequestMetrics />
      <ServiceRequestsTable />
    </>
  )
}
