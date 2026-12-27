import { StatusBadge } from "@vaad/ui/components/status-badge"

import type { BoardAvailabilityProps } from "../types"

export function BoardAvailability({ board }: BoardAvailabilityProps) {
  const days = board.availableInDays ?? 0
  const later = days > 0 && board.status !== "available"
  const status = later
    ? "scheduled"
    : board.status === "available"
      ? "available"
      : "unavailable"

  return (
    <StatusBadge
      size="default"
      status={status}
      definitions={{
        available: { label: "Available", tone: "success-soft" },
        scheduled: {
          label: `Available in ${days} ${days === 1 ? "day" : "days"}`,
          tone: "neutral",
        },
        unavailable: { label: "Unavailable", tone: "warning-soft" },
      }}
    />
  )
}
