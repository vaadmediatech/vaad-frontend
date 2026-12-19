"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

const parsers = {
  customerPage: parseAsInteger.withDefault(1),
  customerLimit: parseAsInteger.withDefault(10),
  customerSearch: parseAsString.withDefault(""),
  customerStatus: parseAsStringLiteral([
    "ACTIVE",
    "DEACTIVATED",
    "AWAITING_EMAIL_VERIFICATION",
  ]),
  customerRange: parseAsStringLiteral([
    "all",
    "last7days",
    "last30days",
    "custom",
  ]),
  customerFrom: parseAsString,
  customerTo: parseAsString,
}

export function useCustomerFilters() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.customerSearch)
  const filters = {
    search: search || undefined,
    status: values.customerStatus ?? undefined,
    range:
      values.customerRange === "custom" ||
      values.customerFrom ||
      values.customerTo
        ? undefined
        : (values.customerRange ?? undefined),
    from: values.customerFrom ?? undefined,
    to: values.customerTo ?? undefined,
  }
  return { values, setValues, filters }
}
