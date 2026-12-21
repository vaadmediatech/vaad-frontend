/** Splits a display name into the first name and the remaining surname. */
export function splitCustomerName(name: string | null) {
  const [firstName = "", ...surname] = (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return { firstName, surname: surname.join(" ") }
}
