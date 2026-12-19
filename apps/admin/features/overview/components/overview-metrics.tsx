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

import { useOverviewSummary } from "../hooks/queries/use-overview-summary"
import type { OverviewSummary } from "../types"

const metrics = [
  { key: "totalBillboards", label: "Total billboards" },
  { key: "activeCampaigns", label: "Active campaigns" },
  { key: "pendingBookings", label: "Pending bookings" },
  { key: "revenue", label: "Revenue" },
] as const satisfies { key: keyof OverviewSummary; label: string }[]

export function OverviewMetrics() {
  const query = useOverviewSummary()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ key, label }) => (
              <MetricCard
                key={key}
                label={label}
                changePercent={query.data[key]?.changePercent ?? null}
                value={
                  query.data[key]?.value == null
                    ? "—"
                    : key === "revenue"
                      ? formatCurrency(query.data[key].value, {
                          notation: "compact",
                          maximumFractionDigits: 1,
                        })
                      : formatNumber(query.data[key].value)
                }
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
