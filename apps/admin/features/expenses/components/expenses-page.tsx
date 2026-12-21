import { DashboardPageHeader } from "@vaad/ui/components/dashboard"

import { ExpenseDialog } from "./expense-dialog"
import { ExpenseMetrics } from "./expense-metrics"
import { ExpensesTable } from "./expenses-table"

export function ExpensesPage() {
  return (
    <>
      <DashboardPageHeader title="Transactions" actions={<ExpenseDialog />} />
      <ExpenseMetrics />
      <ExpensesTable />
    </>
  )
}
