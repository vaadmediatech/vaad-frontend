import { differenceInCalendarDays, isValid, parseISO } from "date-fns"

/** Returns the number of calendar days until a date, or null for an invalid date. */
export function daysUntilDate(
  value: string | null | undefined,
  now = new Date()
) {
  if (!value) return null
  const date = parseISO(value)
  if (!isValid(date)) return null
  return Math.max(0, differenceInCalendarDays(date, now))
}
