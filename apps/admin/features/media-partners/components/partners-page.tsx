import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { PartnerExportButton } from "./partner-export-button"
import { PartnerMetrics } from "./partner-metrics"
import { PartnersTable } from "./partners-table"

export function PartnersPage() {
  return (
    <>
      <DashboardPageHeader
        title="Media Partners"
        actions={<PartnerExportButton />}
      />
      <PartnerMetrics />
      <PartnersTable />
    </>
  )
}
