"use client"

import { formatCurrency } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { MetricCardsSkeleton } from "@vaad/ui/components/metric-card"
import { SectionError } from "@vaad/ui/components/section-error"
import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"

import { useCustomerTransactionStats } from "../hooks/queries/use-customer-transactions"

export function TransactionMetrics({ userId }: { userId: string }) {
  const query = useCustomerTransactionStats(userId)

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton count={2} />
        ) : query.isError || !query.data ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat>
              <StatLabel>Total Paid</StatLabel>
              <StatValue>
                {formatCurrency(query.data.totalPaid, {
                  maximumFractionDigits: 0,
                })}
              </StatValue>
            </Stat>
            <Stat>
              <StatLabel>Outstanding</StatLabel>
              <StatValue>
                {formatCurrency(query.data.outstanding, {
                  maximumFractionDigits: 0,
                })}
              </StatValue>
            </Stat>
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
