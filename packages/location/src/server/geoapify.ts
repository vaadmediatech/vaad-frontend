import "server-only"

import {
  geoapifyResponseSchema,
  geoapifyResultSchema,
  type LocationCoordinate,
  locationCoordinateSchema,
  locationCountryCodeSchema,
  locationSearchQuerySchema,
} from "@vaad/location/schemas"

export type GeoapifySearchOptions = {
  apiKey: string
  countryCode?: string
  fetch?: typeof globalThis.fetch
}

async function requestGeoapifyLocations(
  path: "autocomplete" | "reverse",
  parameters: Record<string, string>,
  { apiKey, fetch: request = globalThis.fetch }: GeoapifySearchOptions
) {
  const url = new URL(`https://api.geoapify.com/v1/geocode/${path}`)
  url.search = new URLSearchParams({
    ...parameters,
    format: "json",
    apiKey,
  }).toString()
  let response: Response
  try {
    response = await request(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
  } catch {
    // Provider URLs can contain credentials; do not propagate transport errors with those URLs.
    throw new Error("Location search is unavailable. Please try again.")
  }
  if (!response.ok)
    throw new Error(
      `Location search failed (${response.status}). Please try again.`
    )
  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new Error("Location search returned an invalid response.")
  }
  const parsed = geoapifyResponseSchema.safeParse(payload)
  if (!parsed.success)
    throw new Error("Location search returned an invalid response.")
  return parsed.data.results.flatMap((result) => {
    const item = geoapifyResultSchema.safeParse(result)
    return item.success ? [item.data] : []
  })
}

export async function searchGeoapifyLocations(
  query: string,
  options: GeoapifySearchOptions
) {
  const text = locationSearchQuerySchema.parse(query)
  const country = locationCountryCodeSchema.parse(options.countryCode ?? "ng")
  return requestGeoapifyLocations(
    "autocomplete",
    { text, limit: "5", filter: `countrycode:${country}` },
    options
  )
}

export async function reverseGeoapifyLocation(
  coordinates: LocationCoordinate,
  options: GeoapifySearchOptions
) {
  const point = locationCoordinateSchema.parse(coordinates)
  const results = await requestGeoapifyLocations(
    "reverse",
    { lat: String(point.latitude), lon: String(point.longitude), limit: "1" },
    options
  )
  return results[0] ? { ...results[0], ...point } : null
}
