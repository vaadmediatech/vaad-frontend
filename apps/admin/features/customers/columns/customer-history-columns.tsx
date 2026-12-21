"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { campaignStatusDefinitions } from "@/constants/campaign-status"
import { adminRoutes } from "@/constants/navigation"
import { paymentStatusDefinitions } from "@/constants/payment-status"
import { bookingStatusDefinitions } from "@/features/bookings/constants/status"

import type { CustomerBooking, CustomerPayment } from "../types"

const bookingColumn = createTableColumns<CustomerBooking>()
const paymentColumn = createTableColumns<CustomerPayment>()

const bookingDefinitions = {
  ...bookingStatusDefinitions,
  ...campaignStatusDefinitions,
}

export const customerBookingColumns = bookingColumn.columns([
  bookingColumn.accessor("reference", { header: "Booking ID" }),
  bookingColumn.accessor("billboard", {
    header: "Billboard",
    cell: ({ getValue }) => getValue()?.name || "—",
  }),
  bookingColumn.display({
    id: "period",
    header: "Campaign period",
    cell: ({ row }) =>
      `${formatDate(row.original.startDate)} – ${formatDate(row.original.endDate)}`,
  }),
  bookingColumn.display({
    id: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.deploymentStatus || row.original.bookingStatus}
        definitions={bookingDefinitions}
      />
    ),
  }),
  bookingColumn.display({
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

export const customerPaymentColumns = paymentColumn.columns([
  paymentColumn.accessor("reference", { header: "Transaction ID" }),
  paymentColumn.accessor("amount", {
    header: "Amount",
    cell: ({ getValue }) =>
      formatCurrency(getValue(), { maximumFractionDigits: 0 }),
  }),
  paymentColumn.accessor("date", {
    header: "Date",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  paymentColumn.display({
    id: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.refundStatus || row.original.status}
        definitions={paymentStatusDefinitions}
      />
    ),
  }),
  paymentColumn.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link
            href={adminRoutes.transactionDetails(row.original.transactionId)}
          />
        }
        aria-label={`View payment ${row.original.reference}`}
      />
    ),
  }),
])
