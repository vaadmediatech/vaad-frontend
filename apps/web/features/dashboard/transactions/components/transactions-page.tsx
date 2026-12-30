"use client"

import { useSession } from "@vaad/auth/client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { TransactionMetrics } from "./transaction-metrics"
import { TransactionsTable } from "./transactions-table"

export function TransactionsPage() {
  const { data: session } = useSession()
  const userId = session?.user?.id ?? ""

  return (
    <div className="space-y-4">
      <DashboardPageHeader title="Transaction" />
      <TransactionMetrics userId={userId} />
      <TransactionsTable userId={userId} />
    </div>
  )
}
