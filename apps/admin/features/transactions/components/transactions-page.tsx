import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { TransactionExportButton } from "./transaction-export-button"
import { TransactionMetrics } from "./transaction-metrics"
import { TransactionsTable } from "./transactions-table"

export function TransactionsPage() {
  return (
    <>
      <DashboardPageHeader
        title="Transactions"
        actions={<TransactionExportButton />}
      />
      <TransactionMetrics />
      <TransactionsTable />
    </>
  )
}
