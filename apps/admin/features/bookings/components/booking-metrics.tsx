"use client"

import { formatCurrency, formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import {
  MetricCard,
  MetricCardsSkeleton,
} from "@vaad/ui/components/metric-card"
import { SectionError } from "@vaad/ui/components/section-error"

import { useBookingStats } from "../hooks/queries/use-bookings"

const metrics = [
  ["totalBookings", "Total bookings"],
  ["pendingBookings", "Pending bookings"],
  ["liveCampaigns", "Live campaigns"],
  ["totalRevenue", "Total revenue"],
] as const

export function BookingMetrics() {
  const query = useBookingStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(([key, label]) => {
              const metric = query.data?.[key]
              return (
                <MetricCard
                  key={key}
                  label={label}
                  changePercent={metric?.changePercent ?? null}
                  value={
                    metric?.value == null
                      ? "—"
                      : key === "totalRevenue"
                        ? formatCurrency(metric.value, {
                            notation: "compact",
                            maximumFractionDigits: 1,
                          })
                        : formatNumber(metric.value)
                  }
                />
              )
            })}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
