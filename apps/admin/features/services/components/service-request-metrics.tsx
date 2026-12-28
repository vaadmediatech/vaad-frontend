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

import { useServiceRequestStats } from "../hooks/queries/use-service-requests"

const metrics = [
  ["allServices", "All services"],
  ["print", "Print"],
  ["television", "Television"],
  ["radio", "Radio"],
  ["digitalMarketing", "Digital marketing"],
  ["arconVetting", "ARCON vetting"],
] as const

export function ServiceRequestMetrics() {
  const query = useServiceRequestStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton count={6} columns={3} />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {metrics.map(([key, label]) => {
              const metric = query.data[key]
              return (
                <MetricCard
                  key={key}
                  label={label}
                  value={formatNumber(metric.value)}
                  changePercent={metric.changePercent}
                />
              )
            })}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
