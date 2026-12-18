import { addDays, isValid, parseISO, startOfDay } from "date-fns"

export function parseActivityDate(value: string) {
  const date = parseISO(value)
  return isValid(date) ? date : undefined
}

/** Include both selected dates; the backend's to boundary is exclusive. */
export function getActivityDateParams(from: string, to: string) {
  const start = parseActivityDate(from)
  const end = parseActivityDate(to)
  return {
    from: start ? startOfDay(start).toISOString() : undefined,
    to: end ? addDays(startOfDay(end), 1).toISOString() : undefined,
  }
}
