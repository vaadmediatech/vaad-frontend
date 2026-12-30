"use client"

import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"

import { useCustomerDashboardStats } from "../hooks/queries/use-customer-overview"

export function OverviewMetrics({ userId }: { userId: string }) {
  const stats = useCustomerDashboardStats(Boolean(userId))

  return (
    <section
      aria-label="Dashboard statistics"
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
    >
      {[
        ["Total Bookings", stats.data?.totalBookings],
        ["Active Campaigns", stats.data?.activeCampaigns],
        ["Pending Requests", stats.data?.pendingConfirmation],
        ["Completed", stats.data?.completed],
      ].map(([label, value]) => (
        <Stat key={String(label)}>
          <StatLabel>{label}</StatLabel>
          {stats.isPending ? (
            <div className="h-8 animate-pulse rounded bg-muted" />
          ) : (
            <StatValue>{value ?? "—"}</StatValue>
          )}
        </Stat>
      ))}
      {stats.isError && (
        <p
          role="alert"
          className="text-sm text-destructive sm:col-span-2 xl:col-span-4"
        >
          Dashboard statistics could not be loaded.
        </p>
      )}
    </section>
  )
}
