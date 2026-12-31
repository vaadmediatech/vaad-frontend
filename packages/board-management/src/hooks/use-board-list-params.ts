"use client"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import type { BoardParams } from "../types"
const parsers = {
  boardPage: parseAsInteger.withDefault(1),
  boardLimit: parseAsInteger.withDefault(10),
  boardSearch: parseAsString.withDefault(""),
  boardAvailability: parseAsStringLiteral(["available", "unavailable"]),
}

export function useBoardListParams(): BoardParams {
  const [values] = useQueryStates(parsers)
  const search = useDebouncedSearch(values.boardSearch)

  return {
    page: Math.max(1, values.boardPage),
    limit: values.boardLimit > 0 ? values.boardLimit : 10,
    locationAddress: search || undefined,
    availability: values.boardAvailability
      ? [values.boardAvailability]
      : undefined,
  }
}
