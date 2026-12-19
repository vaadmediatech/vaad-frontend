"use client"

import type { RowData } from "@tanstack/react-table"
import type { PaginatedResponse } from "@vaad/types"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  type DataTableOptions,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { usePagination } from "@vaad/ui/hooks/use-pagination"

import {
  customerBookingColumns,
  customerPaymentColumns,
} from "../../columns/customer-history-columns"
import {
  useCustomerBookings,
  useCustomerPayments,
} from "../../hooks/queries/use-customers"

type HistoryTableProps<T extends RowData> = {
  title: string
  columns: DataTableOptions<T>["columns"]
  labels: string[]
  pageKey: string
  limitKey: string
  data?: PaginatedResponse<T>
  isPending: boolean
  isError: boolean
  onRetry: () => void
}

function HistoryTable<T extends RowData>({
  title,
  columns,
  labels,
  pageKey,
  limitKey,
  data,
  isPending,
  isError,
  onRetry,
}: HistoryTableProps<T>) {
  const table = useDataTable({
    columns,
    data: data?.foundItems ?? [],
    server: { total: data?.count ?? 0 },
    pageKey,
    pageSizeKey: limitKey,
    defaultPageSize: 5,
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title={title} />
      <DashboardSectionContent>
        {isPending ? (
          <TableSkeleton columns={labels} />
        ) : isError ? (
          <SectionError onRetry={onRetry} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{ title: `No ${title.toLowerCase()} yet` }}
            />
            {!!data?.foundItems.length && (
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

function CustomerBookingHistory({ id }: { id: string }) {
  const pagination = usePagination({
    pageKey: "customerBookingPage",
    pageSizeKey: "customerBookingLimit",
    defaultPageSize: 5,
  })
  const query = useCustomerBookings(
    id,
    pagination.page,
    Math.min(pagination.pageSize, 100)
  )
  return (
    <HistoryTable
      title="Booking history"
      columns={customerBookingColumns}
      labels={[
        "Booking ID",
        "Billboard",
        "Campaign period",
        "Status",
        "Action",
      ]}
      pageKey="customerBookingPage"
      limitKey="customerBookingLimit"
      data={query.data}
      isPending={query.isPending}
      isError={query.isError}
      onRetry={() => void query.refetch()}
    />
  )
}

function CustomerPaymentHistory({ id }: { id: string }) {
  const pagination = usePagination({
    pageKey: "customerPaymentPage",
    pageSizeKey: "customerPaymentLimit",
    defaultPageSize: 5,
  })
  const query = useCustomerPayments(
    id,
    pagination.page,
    Math.min(pagination.pageSize, 100)
  )
  return (
    <HistoryTable
      title="Payment history"
      columns={customerPaymentColumns}
      labels={["Transaction ID", "Amount", "Date", "Status", "Action"]}
      pageKey="customerPaymentPage"
      limitKey="customerPaymentLimit"
      data={query.data}
      isPending={query.isPending}
      isError={query.isError}
      onRetry={() => void query.refetch()}
    />
  )
}

export function CustomerHistory({ id }: { id: string }) {
  return (
    <>
      <CustomerBookingHistory id={id} />
      <CustomerPaymentHistory id={id} />
    </>
  )
}
