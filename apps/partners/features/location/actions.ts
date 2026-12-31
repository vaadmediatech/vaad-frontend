"use server"

import { requireAuthSession } from "@vaad/auth/server"
import type { LocationCoordinate } from "@vaad/location/schemas"
import {
  reverseGeoapifyLocation,
  searchGeoapifyLocations,
} from "@vaad/location/server/geoapify"

import { auth, renewSession } from "@/auth"
import { env } from "@/env"

export async function searchLocations(query: string) {
  await requireAuthSession(auth, "media-partners", renewSession)
  return searchGeoapifyLocations(query, { apiKey: env.GEOAPIFY_API_KEY })
}

export async function reverseLocation(coordinates: LocationCoordinate) {
  await requireAuthSession(auth, "media-partners", renewSession)
  return reverseGeoapifyLocation(coordinates, { apiKey: env.GEOAPIFY_API_KEY })
}
