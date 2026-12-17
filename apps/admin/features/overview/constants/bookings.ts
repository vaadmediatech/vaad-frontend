export const bookingSegments = [
  {
    key: "confirmed",
    label: "Confirmed",
    variant: "success",
    color: "var(--success)",
  },
  {
    key: "pending",
    label: "Pending",
    variant: "warning",
    color: "var(--warning)",
  },
  {
    key: "other",
    label: "Other statuses",
    variant: "neutral",
    color: "var(--muted-foreground)",
  },
] as const
