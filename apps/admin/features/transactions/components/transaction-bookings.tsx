"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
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
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { TransactionDetails } from "../types"

type Booking = TransactionDetails["bookings"][number]
const column = createTableColumns<Booking>()
function bookingColumns(currency: string) {
  return column.columns([
    column.accessor("reference", { header: "Booking ID" }),
    column.accessor("board", {
      header: "Board",
      cell: ({ getValue }) => getValue() || "—",
    }),
    column.accessor("startDate", {
      header: "Start date",
      cell: ({ getValue }) => (getValue() ? formatDate(getValue()!) : "—"),
    }),
    column.accessor("amount", {
      header: "Booking amount",
      cell: ({ getValue }) =>
        getValue() == null ? "—" : formatCurrency(getValue()!, { currency }),
    }),
    column.display({
      id: "action",
      header: "Action",
      cell: ({ row }) =>
        row.original.bookingId ? (
          <ViewButton
            nativeButton={false}
            render={
              <Link href={adminRoutes.bookingDetails(row.original.bookingId)} />
            }
            aria-label={`View booking ${row.original.reference}`}
          />
        ) : (
          "—"
        ),
    }),
  ])
}

export function TransactionBookings({
  bookings,
  currency,
}: {
  bookings: Booking[]
  currency: string
}) {
  const table = useDataTable({
    columns: bookingColumns(currency),
    data: bookings,
    mode: "local",
    defaultPageSize: 5,
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Associated Booking" />
      <DashboardSectionContent>
        <DataTableBody
          table={table.table}
          emptyState={{ title: "No associated bookings" }}
        />
        {!!bookings.length && (
          <div className="mt-4">
            <DataTableFooter {...table} />
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
