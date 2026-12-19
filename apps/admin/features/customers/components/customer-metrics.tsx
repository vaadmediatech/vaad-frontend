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

import { useCustomerStats } from "../hooks/queries/use-customers"

const metrics = [
  ["totalCustomers", "Total customers"],
  ["activeCustomers", "Active customers"],
  ["inactiveCustomers", "Inactive customers"],
  ["newThisMonth", "New this month"],
] as const

export function CustomerMetrics() {
  const query = useCustomerStats()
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
                value={
                  query.data[key] ? formatNumber(query.data[key].value) : "—"
                }
                changePercent={query.data[key]?.changePercent ?? null}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
