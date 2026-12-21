"use client"

import { Button } from "@vaad/ui/components/button"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { BookingStatusSelect } from "../components/booking-status-select"
import type { BookingRow } from "../types"

const column = createTableColumns<BookingRow>()
const paymentDefinitions = {
  PAID: { label: "Paid", tone: "success" },
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "warning" },
  REFUNDED: { label: "Refunded", tone: "neutral" },
} as const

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
        definitions={paymentDefinitions}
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
      <Button
        variant="ghost"
        size="icon-sm"
        nativeButton={false}
        render={
          <Link href={adminRoutes.bookingDetails(row.original.bookingId)} />
        }
        aria-label={`View booking ${row.original.reference}`}
      >
        <EyeIcon />
      </Button>
    ),
  }),
])
