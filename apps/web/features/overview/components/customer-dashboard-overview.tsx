"use client"

import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { ActiveCampaignsSection } from "./active-campaigns-section"
import { OutstandingPayment } from "./outstanding-payment"
import { OverviewMetrics } from "./overview-metrics"
import { RecentActivitiesSection } from "./recent-activities-section"
import { WatchBoardList } from "./watch-board-list"

export function CustomerDashboardOverview({ userId }: { userId: string }) {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Dashboard" />
      <OverviewMetrics userId={userId} />
      <OutstandingPayment userId={userId} />
      <ActiveCampaignsSection userId={userId} />
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentActivitiesSection userId={userId} />
        <WatchBoardList userId={userId} />
      </div>
    </div>
  )
}
