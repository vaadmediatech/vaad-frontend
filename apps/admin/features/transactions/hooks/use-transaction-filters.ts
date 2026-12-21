"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

const parsers = {
  transactionPage: parseAsInteger.withDefault(1),
  transactionLimit: parseAsInteger.withDefault(10),
  transactionSearch: parseAsString.withDefault(""),
  transactionStatus: parseAsStringLiteral(["PAID", "PENDING", "FAILED"]),
  transactionMethod: parseAsStringLiteral([
    "CARD",
    "BANK_TRANSFER",
    "BANK",
    "USSD",
    "MOBILE_MONEY",
    "QR",
    "OTHER",
  ]),
  transactionRange: parseAsStringLiteral([
    "all",
    "last7days",
    "last30days",
    "custom",
  ]),
  transactionFrom: parseAsString,
  transactionTo: parseAsString,
}

export function useTransactionFilters() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.transactionSearch)
  return {
    values,
    setValues,
    filters: {
      search: search || undefined,
      status: values.transactionStatus ?? undefined,
      method: values.transactionMethod ?? undefined,
      range:
        values.transactionRange === "custom"
          ? undefined
          : (values.transactionRange ?? undefined),
      from: values.transactionFrom ?? undefined,
      to: values.transactionTo ?? undefined,
    },
  }
}
