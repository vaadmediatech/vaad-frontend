const numberFormatter = new Intl.NumberFormat("en-NG")
const currencyFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
})

/** Format numbers consistently across apps; options can customize notation and precision. */
export function formatNumber(
  value: number,
  options?: Intl.NumberFormatOptions
) {
  return options
    ? new Intl.NumberFormat("en-NG", options).format(value)
    : numberFormatter.format(value)
}

/** Format Naira amounts, with optional currency, notation and precision overrides. */
export function formatCurrency(
  value: number,
  options?: Intl.NumberFormatOptions
) {
  return options
    ? new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        ...options,
      }).format(value)
    : currencyFormatter.format(value)
}

/** Convert an API enum value into a readable lowercase label. */
export function formatEnumLabel(value: string) {
  return value.trim().replace(/_+/g, " ").toLowerCase()
}
