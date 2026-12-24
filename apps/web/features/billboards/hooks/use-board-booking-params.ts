"use client"

import { createParser, useQueryStates } from "nuqs"

const durationParser = createParser({
  parse(value) {
    if (!/^\d+$/.test(value)) return null
    const months = Number(value)
    return Number.isSafeInteger(months) && months >= 1 ? months : null
  },
  serialize: String,
}).withDefault(1)

const startDateParser = createParser({
  parse(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
    const date = new Date(value + "T00:00:00Z")
    return Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
      ? value
      : null
  },
  serialize: String,
})

const bookingParsers = {
  duration: durationParser,
  startDate: startDateParser,
}

/** Keep board booking selections in the URL for sharing and navigation. */
export function useBoardBookingParams() {
  return useQueryStates(bookingParsers, { history: "push", shallow: true })
}
