"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  DataTableToolbar,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"

import { transactionColumns } from "../columns/transaction-columns"
import { transactionMethods, transactionStatuses } from "../constants/status"
import { useTransactions } from "../hooks/queries/use-transactions"
import { useTransactionFilters } from "../hooks/use-transaction-filters"
import { TransactionDateFilter } from "./transaction-date-filter"

const filters = [
  {
    id: "transactionStatus",
    label: "Status",
    allLabel: "All statuses",
    options: transactionStatuses,
  },
  {
    id: "transactionMethod",
    label: "Payment method",
    allLabel: "All methods",
    options: transactionMethods,
  },
]

export function TransactionsTable() {
  const { values, filters: requestFilters } = useTransactionFilters()
  const query = useTransactions({
    ...requestFilters,
    page: Math.max(1, values.transactionPage),
    limit:
      values.transactionLimit > 0 && values.transactionLimit <= 100
        ? values.transactionLimit
        : 10,
  })
  const hasFilters = !!(
    values.transactionSearch ||
    values.transactionStatus ||
    values.transactionMethod ||
    (values.transactionRange && values.transactionRange !== "all") ||
    values.transactionFrom ||
    values.transactionTo
  )
  const table = useDataTable({
    columns: transactionColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "transactionSearch", placeholder: "Search" },
    filters,
    pageKey: "transactionPage",
    pageSizeKey: "transactionLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All Transactions"
        className="flex flex-wrap justify-between"
        action={
          <DataTableToolbar {...table}>
            <TransactionDateFilter />
          </DataTableToolbar>
        }
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Transaction ID",
              "Customer name",
              "Amount",
              "Payment method",
              "Date",
              "Status",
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
                  ? "No matching transactions"
                  : "No transactions yet",
                description: hasFilters
                  ? "Try changing your search or filters."
                  : "Transactions will appear here when payments are made.",
              }}
            />
            {!!query.data.foundItems.length && (
              <div className="mt-4">
                <DataTableFooter {...table} />
              </div>
            )}
          </>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
