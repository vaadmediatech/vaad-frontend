"use client"

import { createParser, parseAsString, useQueryStates } from "nuqs"

import type { WatchlistAvailabilityFilter } from "../types"

export type { WatchlistAvailabilityFilter } from "../types"

const availabilityParser = createParser<WatchlistAvailabilityFilter>({
  parse: (value) =>
    value === "available" || value === "unavailable" ? value : "all",
  serialize: (value) => value,
}).withDefault("all")

export function useWatchlistParams() {
  return useQueryStates(
    {
      search: parseAsString.withDefault(""),
      availability: availabilityParser,
    },
    { history: "replace", shallow: true }
  )
}
