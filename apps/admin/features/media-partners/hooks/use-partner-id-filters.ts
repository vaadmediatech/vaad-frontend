"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

export function usePartnerIdFilters() {
  const [values, setValues] = useQueryStates(
    {
      partnerIdPage: parseAsInteger.withDefault(1),
      partnerIdLimit: parseAsInteger.withDefault(10),
      partnerIdSearch: parseAsString.withDefault(""),
      partnerIdStatus: parseAsStringLiteral(["ASSIGNED", "UNASSIGNED"]),
    },
    { history: "replace", shallow: true }
  )
  const search = useDebouncedSearch(values.partnerIdSearch)
  return {
    values,
    setValues,
    filters: {
      search: search || undefined,
      status:
        values.partnerIdStatus === "ASSIGNED" ||
        values.partnerIdStatus === "UNASSIGNED"
          ? values.partnerIdStatus
          : undefined,
    },
  }
}
