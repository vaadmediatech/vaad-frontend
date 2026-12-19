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

import { useBoardStats } from "@/features/boards/hooks/queries/use-boards"

export function BoardMetrics() {
  const query = useBoardStats()
  const data = query.data
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton />
        ) : query.isError || !data ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(
              [
                ["Total boards", data.total],
                ["Available", data.available],
                ["Reserved", data.reserved],
                ["Live", data.live],
              ] as const
            ).map(([label, metric]) => (
              <MetricCard
                key={label}
                label={label}
                value={formatNumber(metric.count)}
                changePercent={metric.changePercent}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
