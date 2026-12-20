"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SearchInput } from "@vaad/ui/components/search-input"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { useState } from "react"

import { expenseColumns } from "../columns/expense-columns"
import { useExpenseActions } from "../hooks/mutations/use-expense-actions"
import { useExpenses } from "../hooks/queries/use-expenses"
import { useExpenseFilters } from "../hooks/use-expense-filters"
import type { ExpenseRow } from "../types"
import { ExpenseFilters } from "./expense-filters"

export function ExpensesTable() {
  const { values, setValues, filters } = useExpenseFilters()
  const [deleting, setDeleting] = useState<ExpenseRow | null>(null)
  const { remove } = useExpenseActions()
  const query = useExpenses({
    ...filters,
    page: Math.max(1, values.expensePage),
    limit:
      values.expenseLimit > 0 && values.expenseLimit <= 100
        ? values.expenseLimit
        : 10,
  })
  const hasFilters = !!(
    values.expenseSearch ||
    values.expenseMethod ||
    values.expensePartner ||
    (values.expenseRange && values.expenseRange !== "all") ||
    values.expenseFrom ||
    values.expenseTo
  )
  const table = useDataTable({
    columns: expenseColumns(setDeleting),
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    pageKey: "expensePage",
    pageSizeKey: "expenseLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All Expenses"
        className="flex flex-wrap justify-between"
        action={
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <SearchInput
              value={values.expenseSearch}
              onValueChange={(search) =>
                void setValues({
                  expenseSearch: search || null,
                  expensePage: 1,
                })
              }
            />
            <ExpenseFilters />
          </div>
        }
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Expense",
              "Media Partner",
              "Amount",
              "Date",
              "Payment method",
              "Action",
            ]}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{
                title: hasFilters
                  ? "No matching expenses"
                  : "No expenses recorded yet",
                description: hasFilters
                  ? "Try changing your search or filters."
                  : "Expenses recorded by your team will appear here. Start by adding your first expense.",
              }}
            />
            {query.data.count > 0 && (
              <div className="mt-4">
                <DataTableFooter {...table} />
              </div>
            )}
          </>
        )}
      </DashboardSectionContent>
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete expense"
        description={`Remove ${deleting?.title ?? "this expense"} from the expense list? The record will be retained for the books.`}
        confirmLabel="Delete expense"
        onConfirm={async () => {
          if (deleting) await remove.mutateAsync(deleting.expenseId)
        }}
      />
    </DashboardSection>
  )
}
