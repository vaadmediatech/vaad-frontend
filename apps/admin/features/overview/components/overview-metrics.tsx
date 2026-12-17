"use client"

import { formatCurrency, formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard-section"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
} from "@vaad/ui/components/stat"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"

import { useOverviewSummary } from "../hooks/queries/use-overview-summary"
import type { OverviewSummary } from "../types"
import { MetricsSkeleton } from "./overview-skeletons"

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
          <MetricsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ key, label }) => {
              const metric = query.data[key]
              const change = metric.changePercent
              const tone =
                change === null || change === 0
                  ? "neutral"
                  : change > 0
                    ? "positive"
                    : "negative"
              const Arrow =
                change !== null && change < 0 ? ArrowDownIcon : ArrowUpIcon
              return (
                <Stat key={key}>
                  <StatLabel>{label}</StatLabel>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatValue>
                      {key === "revenue"
                        ? formatCurrency(metric.value, {
                            notation: "compact",
                            maximumFractionDigits: 1,
                          })
                        : formatNumber(metric.value)}
                    </StatValue>
                    {change !== null && (
                      <StatChange tone={tone}>
                        {change > 0 ? "+" : ""}
                        {formatNumber(change)}%
                      </StatChange>
                    )}
                    {change !== null && change !== 0 && (
                      <Arrow
                        aria-hidden="true"
                        className={`ml-auto size-4 ${change > 0 ? "text-success" : "text-destructive"}`}
                      />
                    )}
                  </div>
                  <StatDescription>
                    {change === null
                      ? "No comparison available"
                      : "Compared to last week"}
                  </StatDescription>
                </Stat>
              )
            })}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
