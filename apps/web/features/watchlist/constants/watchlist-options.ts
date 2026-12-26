import type { WatchlistAvailabilityFilter } from "../types"

export const watchlistAvailabilityOptions: {
  value: WatchlistAvailabilityFilter
  label: string
}[] = [
  { value: "all", label: "All availability" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
]

export function isWatchlistAvailabilityFilter(
  value: string
): value is WatchlistAvailabilityFilter {
  return watchlistAvailabilityOptions.some((option) => option.value === value)
}
