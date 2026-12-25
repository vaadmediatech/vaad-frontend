import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { SubscriptionExportButton } from "./subscription-export-button"
import { SubscriptionMetrics } from "./subscription-metrics"
import { SubscriptionsTable } from "./subscriptions-table"

export function SubscriptionsPage() {
  return (
    <>
      <DashboardPageHeader
        title="Subscribers"
        actions={<SubscriptionExportButton />}
      />
      <SubscriptionMetrics />
      <SubscriptionsTable />
    </>
  )
}
