import { paymentStatusDefinitions } from "@/constants/payment-status"

export { refundStatusDefinitions } from "@/constants/payment-status"

import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { TransactionMethod, TransactionStatus } from "../types"

export const transactionStatusDefinitions = {
  PAID: paymentStatusDefinitions.PAID,
  PENDING: paymentStatusDefinitions.PENDING,
  FAILED: paymentStatusDefinitions.FAILED,
} satisfies Record<TransactionStatus, StatusDefinition>

export const transactionStatuses = Object.entries(
  transactionStatusDefinitions
).map(([value, { label }]) => ({ value, label }))

export const transactionMethodLabels = {
  CARD: "Card",
  BANK_TRANSFER: "Bank transfer",
  BANK: "Bank",
  USSD: "USSD",
  MOBILE_MONEY: "Mobile money",
  QR: "QR",
  OTHER: "Other",
} satisfies Record<TransactionMethod, string>

export const transactionMethods = Object.entries(transactionMethodLabels).map(
  ([value, label]) => ({ value, label })
)
