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

import { useTransactionStats } from "../hooks/queries/use-transactions"

const metrics = [
  ["totalRevenue", "Total Revenue"],
  ["successfulPayments", "Successful Payment"],
  ["pendingPayments", "Pending Payment"],
  ["failedPayments", "Failed Payment"],
] as const

export function TransactionMetrics() {
  const query = useTransactionStats()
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
                  key === "totalRevenue"
                    ? formatCurrency(query.data[key].value, {
                        maximumFractionDigits: 0,
                      })
                    : formatNumber(query.data[key].value)
                }
                changePercent={query.data[key].changePercent}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
