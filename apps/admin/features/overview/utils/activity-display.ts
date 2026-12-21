import { formatEnumLabel } from "@vaad/lib"

export function activityStatus(status: string | null | undefined) {
  return (status && formatEnumLabel(status)) || "unknown"
}

export function activityDateLabel(
  value: string | null | undefined,
  withTime = false
) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return withTime
    ? date.toLocaleString("en-GB")
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
}
