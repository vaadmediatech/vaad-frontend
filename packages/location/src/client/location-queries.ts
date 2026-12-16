import { queryOptions } from "@tanstack/react-query"
import type {
  LocationCoordinate,
  LocationSearchProvider,
} from "@vaad/location/schemas"

export const locationQueries = {
  all: ["locations"] as const,
  search(
    provider: Pick<LocationSearchProvider, "id" | "search">,
    query: string
  ) {
    const text = query.trim()
    return queryOptions({
      queryKey: [...locationQueries.all, provider.id, text],
      queryFn: () => provider.search(text),
      enabled: text.length >= 3,
      staleTime: 60_000,
      retry: false,
      refetchOnWindowFocus: false,
    })
  },
  reverse(
    provider: Pick<LocationSearchProvider, "id" | "reverse">,
    coordinates: LocationCoordinate | null,
    { enabled = false }: { enabled?: boolean } = {}
  ) {
    return queryOptions({
      queryKey: [
        ...locationQueries.all,
        "reverse",
        provider.id,
        coordinates?.latitude,
        coordinates?.longitude,
      ],
      queryFn: () => {
        if (!coordinates) throw new Error("Coordinates are required.")
        return provider.reverse(coordinates)
      },
      enabled: enabled && coordinates !== null,
      staleTime: 60_000,
      retry: false,
      refetchOnWindowFocus: false,
    })
  },
}
