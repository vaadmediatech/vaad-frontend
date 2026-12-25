"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { subscriptionStatuses } from "../constants/status"

const parsers = {
  subscriptionPage: parseAsInteger.withDefault(1),
  subscriptionLimit: parseAsInteger.withDefault(10),
  subscriptionRange: parseAsStringLiteral([
    "all",
    "last7days",
    "last30days",
    "custom",
  ]),
  subscriptionFrom: parseAsString,
  subscriptionTo: parseAsString,
  subscriptionSearch: parseAsString.withDefault(""),
  subscriptionStatus: parseAsStringLiteral(subscriptionStatuses),
}

export function useSubscriptionFilters() {
  const [values, setValues] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.subscriptionSearch)
  const filters = {
    search: search || undefined,
    status: values.subscriptionStatus ?? undefined,
    range:
      values.subscriptionRange === "custom" ||
      values.subscriptionFrom ||
      values.subscriptionTo
        ? undefined
        : (values.subscriptionRange ?? undefined),
    from: values.subscriptionFrom ?? undefined,
    to: values.subscriptionTo ?? undefined,
  }

  return { values, setValues, filters }
}
