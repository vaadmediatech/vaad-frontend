"use client"

import { formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import {
  MetricCard,
  MetricCardsSkeleton,
} from "@vaad/ui/components/metric-card"
import { SectionError } from "@vaad/ui/components/section-error"

import { usePartnerStats } from "../hooks/queries/use-partners"

const metrics = [
  ["totalPartners", "Total partners"],
  ["activePartners", "Active partners"],
  ["pendingRequests", "Pending requests"],
  ["suspendedPartners", "Suspended partners"],
] as const

export function PartnerMetrics() {
  const query = usePartnerStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(([key, label]) => (
              <MetricCard
                key={key}
                label={label}
                value={formatNumber(query.data[key].value)}
                changePercent={query.data[key].changePercent}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
