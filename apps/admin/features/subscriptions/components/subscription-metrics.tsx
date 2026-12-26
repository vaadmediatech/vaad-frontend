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

import { useSubscriptionStats } from "../hooks/queries/use-subscriptions"

const metrics = [
  ["totalSubscribers", "Total subscribers"],
  ["activeSubscribers", "Active subscribers"],
  ["expiredSubscribers", "Expired subscribers"],
] as const

export function SubscriptionMetrics() {
  const query = useSubscriptionStats()

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
