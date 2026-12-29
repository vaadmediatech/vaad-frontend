import { formatCurrency } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import type { CustomerBookingRow } from "../../types"
import { formatBookingExpiration } from "./format-booking-expiration"
import {
  bookingStatusDefinitions,
  paymentStatusDefinitions,
} from "./status-options"

const column = createTableColumns<CustomerBookingRow>()

export const bookingColumns = column.columns([
  column.accessor("productName", {
    header: "Product Name",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("mediaType", {
    header: "Media Type",
    cell: ({ row }) => (
      <div>
        {row.original.mediaType || "—"}
        <p className="text-xs text-muted-foreground">{row.original.size}</p>
      </div>
    ),
  }),
  column.accessor("amount", {
    header: "Booking Amount",
    cell: ({ getValue }) => formatCurrency(getValue()),
  }),
  column.accessor("expiresInDays", {
    header: "Expires In",
    cell: ({ getValue }) => formatBookingExpiration(getValue()),
  }),
  column.accessor("paymentStatus", {
    header: "Payment Status",
    cell: ({ getValue }) => (
      <StatusBadge status={getValue()} definitions={paymentStatusDefinitions} />
    ),
  }),
  column.accessor("bookingStatus", {
    header: "Booking Status",
    cell: ({ getValue }) => (
      <StatusBadge status={getValue()} definitions={bookingStatusDefinitions} />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link
            href={`/dashboard/bookings/${encodeURIComponent(row.original.bookingId)}`}
          />
        }
        aria-label={`View booking ${row.original.reference}`}
      />
    ),
  }),
])
