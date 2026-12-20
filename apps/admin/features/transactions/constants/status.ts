import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { TransactionMethod, TransactionStatus } from "../types"

export const transactionStatusDefinitions = {
  PAID: { label: "Paid", tone: "success" },
  PENDING: { label: "Pending", tone: "warning" },
  FAILED: { label: "Failed", tone: "danger" },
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

export const refundStatusDefinitions = {
  REFUND_PENDING: { label: "Refund pending", tone: "warning" },
  PARTIALLY_REFUNDED: { label: "Partially refunded", tone: "neutral" },
  REFUNDED: { label: "Refunded", tone: "neutral" },
  REFUND_FAILED: { label: "Refund failed", tone: "danger" },
} satisfies Record<string, StatusDefinition>
