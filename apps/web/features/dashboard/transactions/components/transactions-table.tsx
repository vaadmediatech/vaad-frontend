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
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { env } from "@/env"
import { PaymentDetailsDialog } from "@/features/dashboard/payments/components/payment-details-dialog"

import { getTransactionColumns } from "../columns/transaction-columns"
import { transactionStatusOptions } from "../constants/status"
import { useCustomerTransactions } from "../hooks/queries/use-customer-transactions"
import { useTransactionFilters } from "../hooks/use-transaction-filters"
import { TransactionDateFilter } from "./transaction-date-filter"

const filters = [
  {
    id: "transactionStatus",
    label: "Status",
    allLabel: "All statuses",
    options: transactionStatusOptions,
  },
]

export function TransactionsTable({ userId }: { userId: string }) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [{ transactionFrom, transactionTo }] = useTransactionFilters()
  const [tableValues] = useQueryStates(
    {
      transactionSearch: parseAsString.withDefault(""),
      transactionStatus: parseAsString,
      transactionPage: parseAsInteger.withDefault(1),
      transactionLimit: parseAsInteger.withDefault(10),
    },
    { history: "replace", shallow: true }
  )
  const search = useDebouncedSearch(tableValues.transactionSearch)
  const page = Math.max(1, tableValues.transactionPage)
  const limit = Math.min(50, Math.max(1, tableValues.transactionLimit))
  const status = tableValues.transactionStatus
  const query = useCustomerTransactions(userId, {
    page,
    limit,
    search: search || undefined,
    status:
      status === "PAID" || status === "PENDING" || status === "FAILED"
        ? status
        : undefined,
    from: transactionFrom ?? undefined,
    to: transactionTo ?? undefined,
  })
  const table = useDataTable({
    columns: getTransactionColumns(setSelectedOrderId),
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: {
      key: "transactionSearch",
      placeholder: "Search transactions",
      maxLength: 100,
    },
    filters,
    pageKey: "transactionPage",
    pageSizeKey: "transactionLimit",
  })
  const hasFilters = Boolean(
    table.searchValue ||
    table.values.transactionStatus ||
    transactionFrom ||
    transactionTo
  )

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Transaction History"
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
              "Board",
              "Date",
              "Amount",
              "Status",
              "",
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
                  : "No Transactions Yet",
                description: hasFilters
                  ? "Try changing your search or filters."
                  : "Your transaction history will appear here after you make a payment.",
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
      <PaymentDetailsDialog
        orderId={selectedOrderId ?? ""}
        userId={userId}
        open={selectedOrderId !== null}
        redirectUrl={
          new URL(dashboardRoutes.transactions, env.NEXT_PUBLIC_SITE_URL).href
        }
        cancelUrl={
          new URL(dashboardRoutes.transactions, env.NEXT_PUBLIC_SITE_URL).href
        }
        onOpenChange={(open) => {
          if (!open) setSelectedOrderId(null)
        }}
      />
    </DashboardSection>
  )
}
