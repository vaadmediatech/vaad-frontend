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

import { useExpenseStats } from "../hooks/queries/use-expenses"

export function ExpenseMetrics() {
  const query = useExpenseStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton count={2} />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard
              label="Total Expenses"
              value={formatCurrency(query.data.totalExpenses.value, {
                maximumFractionDigits: 0,
              })}
              changePercent={query.data.totalExpenses.changePercent}
            />
            <MetricCard
              label="Total transaction"
              value={formatNumber(query.data.totalTransactions.value)}
              changePercent={query.data.totalTransactions.changePercent}
            />
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
