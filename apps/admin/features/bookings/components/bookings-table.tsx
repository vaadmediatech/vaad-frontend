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
import { Tabs, TabsList, TabsTrigger } from "@vaad/ui/components/tabs"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { bookingColumns } from "../columns/booking-columns"
import { bookingStatuses } from "../constants/status"
import { useBookings } from "../hooks/queries/use-bookings"

const parsers = {
  bookingTab: parseAsStringLiteral(["new", "renewed"]).withDefault("new"),
  bookingPage: parseAsInteger.withDefault(1),
  bookingLimit: parseAsInteger.withDefault(10),
  bookingSearch: parseAsString.withDefault(""),
  bookingStatus: parseAsStringLiteral([
    "PENDING",
    "CHECKING",
    "RESERVED",
    "CONFIRMED",
    "CANCELLED",
  ]),
  paymentStatus: parseAsStringLiteral(["PAID", "AWAITING_PAYMENT", "REFUNDED"]),
  mediaType: parseAsString,
}

const filters = [
  {
    id: "bookingStatus",
    label: "Booking status",
    allLabel: "All booking statuses",
    options: bookingStatuses,
  },
  {
    id: "paymentStatus",
    label: "Payment status",
    allLabel: "All payment statuses",
    options: [
      { value: "PAID", label: "Paid" },
      { value: "AWAITING_PAYMENT", label: "Awaiting payment" },
      { value: "REFUNDED", label: "Refunded" },
    ],
  },
]

export function BookingsTable() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.bookingSearch)
  const query = useBookings({
    tab: values.bookingTab,
    page: Math.max(1, values.bookingPage),
    limit: values.bookingLimit > 0 ? values.bookingLimit : 10,
    search: search || undefined,
    status: values.bookingStatus ?? undefined,
    paymentStatus: values.paymentStatus ?? undefined,
    mediaType: values.mediaType || undefined,
  })
  const table = useDataTable({
    columns: bookingColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "bookingSearch", placeholder: "Search bookings" },
    filters,
    pageKey: "bookingPage",
    pageSizeKey: "bookingLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All bookings & orders"
        className="flex flex-wrap justify-between"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Tabs
            value={values.bookingTab}
            onValueChange={(tab) =>
              void setValues({
                bookingTab: tab as typeof values.bookingTab,
                bookingPage: 1,
              })
            }
          >
            <TabsList variant="line">
              <TabsTrigger value="new">New bookings</TabsTrigger>
              <TabsTrigger value="renewed">Renewed campaigns</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Booking ID",
              "Customer name",
              "Media type",
              "Expires in",
              "Payment status",
              "Booking status",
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
                title: "No bookings yet",
                description:
                  "Bookings and orders will appear here once customers make a booking.",
              }}
            />
            {!!query.data?.foundItems?.length && (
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
