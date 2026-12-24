import { formatCurrency } from "@vaad/lib"

import {
  transactionMethodLabels,
  transactionStatusDefinitions,
} from "../constants/status"
import type {
  TransactionDetails,
  TransactionMethod,
  TransactionStatus,
} from "../types"

export function transactionPaymentDate(value: string | null) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Lagos",
  }).format(date)
}

export function transactionReceiptData(payment: TransactionDetails) {
  return {
    reference: payment.reference || "—",
    paymentReference: payment.paymentReference || "—",
    amount: formatCurrency(payment.amount, {
      currency: payment.currency || "NGN",
    }),
    method: payment.method
      ? (transactionMethodLabels[payment.method as TransactionMethod] ??
        payment.method)
      : "—",
    date: transactionPaymentDate(payment.paidAt),
    status:
      transactionStatusDefinitions[payment.status as TransactionStatus]
        ?.label ?? payment.status,
  }
}

export type TransactionReceiptData = Omit<
  ReturnType<typeof transactionReceiptData>,
  "paymentReference"
> & { paymentReference: string | null }
