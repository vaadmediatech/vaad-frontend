"use client"

import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"
import { paymentStatusDefinitions } from "@/constants/payment-status"

import { BookingStatusSelect } from "../components/booking-status-select"
import type { BookingRow } from "../types"

const column = createTableColumns<BookingRow>()
export const bookingColumns = column.columns([
  column.accessor("reference", {
    header: "Booking ID",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("customer", {
    header: "Customer name",
    cell: ({ getValue }) => getValue()?.name || "—",
  }),
  column.accessor("mediaType", {
    header: "Media type",
    cell: ({ row }) => (
      <div>
        {row.original.mediaType || "—"}
        <p className="text-xs text-muted-foreground">{row.original.size}</p>
      </div>
    ),
  }),
  column.accessor("expiresInDays", {
    header: "Expires in",
    cell: ({ getValue }) => {
      const days = getValue()
      return days == null
        ? "—"
        : days < 0
          ? "Expired"
          : days === 0
            ? "Today"
            : `${days} ${days === 1 ? "day" : "days"} to go`
    },
  }),
  column.accessor("paymentStatus", {
    header: "Payment status",
    cell: ({ getValue }) => (
      <StatusBadge
        appearance="text"
        status={getValue() || "unknown"}
        definitions={paymentStatusDefinitions}
      />
    ),
  }),
  column.accessor("bookingStatus", {
    header: "Booking status",
    cell: ({ row }) => (
      <BookingStatusSelect booking={row.original} menuClassName="w-40" />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link href={adminRoutes.bookingDetails(row.original.bookingId)} />
        }
        aria-label={`View booking ${row.original.reference}`}
      />
    ),
  }),
])
