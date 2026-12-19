import { format, isValid } from "date-fns"

export function formatDiscountDate(value: string | null | undefined) {
  if (!value) return "—"
  const date = new Date(value)
  return isValid(date) ? format(date, "MMMM dd, yyyy") : "—"
}
