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

import { useCustomerBookings } from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"

import { bookingColumns } from "./booking-columns"
import { bookingStatusOptions, paymentStatusOptions } from "./status-options"

const filters = [
  {
    id: "bookingStatus",
    label: "Booking status",
    allLabel: "All booking statuses",
    options: bookingStatusOptions,
  },
  {
    id: "paymentStatus",
    label: "Payment status",
    allLabel: "All payment statuses",
    options: paymentStatusOptions,
  },
]

export function BookingsTable() {
  const [values] = useQueryStates(
    {
      bookingSearch: parseAsString.withDefault(""),
      bookingStatus: parseAsString,
      paymentStatus: parseAsString,
      bookingPage: parseAsInteger.withDefault(1),
      bookingLimit: parseAsInteger.withDefault(10),
    },
    { history: "replace", shallow: true }
  )
  const search = useDebouncedSearch(values.bookingSearch)
  const page = Math.max(1, values.bookingPage)
  const limit = Math.min(50, Math.max(1, values.bookingLimit))
  const query = useCustomerBookings({
    page,
    limit,
    search: search || undefined,
    status: bookingStatusOptions.find(
      ({ value }) => value === values.bookingStatus
    )?.value,
    paymentStatus: paymentStatusOptions.find(
      ({ value }) => value === values.paymentStatus
    )?.value,
  })
  const table = useDataTable({
    columns: bookingColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: {
      key: "bookingSearch",
      placeholder: "Search bookings",
      maxLength: 100,
    },
    filters,
    pageKey: "bookingPage",
    pageSizeKey: "bookingLimit",
  })
  const hasFilters = Boolean(
    table.searchValue || values.bookingStatus || values.paymentStatus
  )

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All Bookings"
        className="flex flex-wrap justify-between"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Product Name",
              "Media Type",
              "Booking Amount",
              "Expires In",
              "Payment Status",
              "Booking Status",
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
                  ? "No matching bookings"
                  : "Your Bookings Will Appear Here",
                description: hasFilters
                  ? "Try changing your search or filters."
                  : "You haven’t made any billboard bookings yet. Once you book a billboard, your booking details and updates will appear here.",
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
