/** Keep booking dates in local calendar time when saving to the cart. */
export function formatBookingDate(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-")
}

export function parseBookingDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  return new Date(year!, month! - 1, day!)
}

/** Returns whether a saved booking date is before today's local calendar date. */
export function isBookingDateInPast(value: string) {
  return value < formatBookingDate(new Date())
}
