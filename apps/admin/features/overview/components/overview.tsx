import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import { IconButton } from "@vaad/ui/components/icon-button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { ActivityHistory } from "./activity-history"
import { BookingSummary } from "./booking-summary"
import { CampaignDeployments } from "./campaign-deployments"
import { NeedsAttention } from "./needs-attention"
import { OverviewMetrics } from "./overview-metrics"

export function Overview() {
  return (
    <>
      <DashboardPageHeader
        title="Dashboard"
        actions={
          <IconButton
            icon={<PlusIcon />}
            nativeButton={false}
            render={<Link href={adminRoutes.createBoard} />}
          >
            Add board
          </IconButton>
        }
      />
      <OverviewMetrics />
      <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 grid-cols-1 gap-6">
          <BookingSummary />
          <NeedsAttention />
        </div>
        <CampaignDeployments />
      </div>
      <ActivityHistory />
    </>
  )
}
