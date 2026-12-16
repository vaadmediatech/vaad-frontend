import { z } from "zod"

export const locationSearchQuerySchema = z.string().trim().min(3).max(200)

export const locationCoordinateSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
})

export type LocationCoordinate = z.infer<typeof locationCoordinateSchema>

export const locationValueSchema = locationCoordinateSchema.extend({
  id: z.string().min(1),
  address: z.string().min(1),
  provider: z.string().min(1),
})

export type LocationValue = z.infer<typeof locationValueSchema>

export type LocationAttribution = { label: string; href: string }

/** Lookup providers normalize their results here; forms never depend on vendor payloads. */
export interface LocationSearchProvider {
  id: string
  attribution: readonly LocationAttribution[]
  search(query: string): Promise<LocationValue[]>
  reverse(coordinates: LocationCoordinate): Promise<LocationValue | null>
}

export function isLocationCoordinate(
  value: unknown
): value is LocationCoordinate {
  return locationCoordinateSchema.safeParse(value).success
}

export const locationCountryCodeSchema = z
  .string()
  .regex(/^[a-z]{2}$/i)
  .transform((value) => value.toLowerCase())

export const geoapifyResultSchema = z
  .object({
    place_id: z.string().min(1),
    formatted: z.string().min(1),
    lat: locationCoordinateSchema.shape.latitude,
    lon: locationCoordinateSchema.shape.longitude,
  })
  .transform(({ place_id, formatted, lat, lon }) => ({
    id: place_id,
    address: formatted,
    latitude: lat,
    longitude: lon,
    provider: "geoapify",
  }))
export const geoapifyResponseSchema = z.object({
  results: z.array(z.unknown()),
})

export const locationSelectionSchema = z.object({
  location: locationValueSchema.nullable(),
})
export type LocationSelection = z.infer<typeof locationSelectionSchema>
