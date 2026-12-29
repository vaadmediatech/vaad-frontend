export function formatBookingExpiration(days: number | null) {
  if (days == null) return "—"
  if (days < 0) return "Expired"
  if (days === 0) return "Today"
  return `${days} ${days === 1 ? "day" : "days"} to go`
}
