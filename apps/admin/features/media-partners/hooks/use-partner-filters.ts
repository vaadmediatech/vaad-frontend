"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

const parsers = {
  partnerPage: parseAsInteger.withDefault(1),
  partnerLimit: parseAsInteger.withDefault(10),
  partnerSearch: parseAsString.withDefault(""),
  partnerStatus: parseAsStringLiteral([
    "ACTIVE",
    "PENDING",
    "INCOMPLETE",
    "DECLINED",
    "SUSPENDED",
  ]),
  partnerRange: parseAsStringLiteral([
    "all",
    "last7days",
    "last30days",
    "custom",
  ]),
  partnerFrom: parseAsString,
  partnerTo: parseAsString,
}

export function usePartnerFilters() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.partnerSearch)
  return {
    values,
    setValues,
    filters: {
      search: search || undefined,
      status: values.partnerStatus ?? undefined,
      range:
        values.partnerRange === "custom"
          ? undefined
          : (values.partnerRange ?? undefined),
      from: values.partnerFrom ?? undefined,
      to: values.partnerTo ?? undefined,
    },
  }
}
