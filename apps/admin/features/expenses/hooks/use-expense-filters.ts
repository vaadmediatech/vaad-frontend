"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

const parsers = {
  expensePage: parseAsInteger.withDefault(1),
  expenseLimit: parseAsInteger.withDefault(10),
  expenseSearch: parseAsString.withDefault(""),
  expenseMethod: parseAsStringLiteral([
    "BANK_TRANSFER",
    "CASH",
    "CARD",
    "CHEQUE",
    "POS",
    "OTHER",
  ]),
  expensePartner: parseAsString,
  expenseRange: parseAsStringLiteral([
    "all",
    "last7days",
    "last30days",
    "custom",
  ]),
  expenseFrom: parseAsString,
  expenseTo: parseAsString,
}

export function useExpenseFilters() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.expenseSearch)
  return {
    values,
    setValues,
    filters: {
      search: search || undefined,
      paymentMethod: values.expenseMethod ?? undefined,
      mediaPartnerId: values.expensePartner ?? undefined,
      range:
        values.expenseRange === "custom"
          ? undefined
          : (values.expenseRange ?? undefined),
      from: values.expenseFrom ?? undefined,
      to: values.expenseTo ?? undefined,
    },
  }
}
