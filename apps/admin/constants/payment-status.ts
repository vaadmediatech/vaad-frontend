import type { StatusDefinition } from "@vaad/ui/components/status-badge"

export const paymentStatusDefinitions = {
  PAID: { label: "Paid", tone: "success" },
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "warning" },
  PENDING: { label: "Pending", tone: "warning" },
  FAILED: { label: "Failed", tone: "danger" },
  REFUND_PENDING: { label: "Refund pending", tone: "warning" },
  PARTIALLY_REFUNDED: { label: "Partially refunded", tone: "neutral" },
  REFUNDED: { label: "Refunded", tone: "neutral" },
  REFUND_FAILED: { label: "Refund failed", tone: "danger" },
} satisfies Record<string, StatusDefinition>

export const refundStatusDefinitions = {
  REFUND_PENDING: paymentStatusDefinitions.REFUND_PENDING,
  PARTIALLY_REFUNDED: paymentStatusDefinitions.PARTIALLY_REFUNDED,
  REFUNDED: paymentStatusDefinitions.REFUNDED,
  REFUND_FAILED: paymentStatusDefinitions.REFUND_FAILED,
} satisfies Record<string, StatusDefinition>
