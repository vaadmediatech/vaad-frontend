import { formatCurrency } from "@vaad/lib"

import type { BookingSummary, Order } from "../schemas/checkout"

export function money(amount: number) {
  return formatCurrency(amount, { maximumFractionDigits: 2 })
}

export function dateLabel(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export type SummaryRow = {
  name: string
  startDate: string
  endDate: string
  durationInMonths: number
  amount: number
}

export function summaryRows(summary: BookingSummary): SummaryRow[] {
  return summary.items
}

export function orderRows(order: Order): SummaryRow[] {
  return order.bookings.map((booking) => ({
    ...booking,
    name:
      typeof booking.billboard === "string"
        ? "Billboard"
        : booking.billboard.mediaType ||
          booking.billboard.productType ||
          "Billboard",
  }))
}
