import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { TransactionStatus } from "../types"

export const transactionStatusDefinitions = {
  PAID: { label: "Paid", tone: "success" },
  PENDING: { label: "Pending", tone: "warning" },
  FAILED: { label: "Failed", tone: "danger" },
  REFUNDED: { label: "Refunded", tone: "neutral" },
  PARTIALLY_REFUNDED: { label: "Partially refunded", tone: "neutral" },
} satisfies Record<TransactionStatus, StatusDefinition>

export const transactionStatusOptions = [
  { value: "PAID", label: "Paid" },
  { value: "PENDING", label: "Pending" },
  { value: "FAILED", label: "Failed" },
]
