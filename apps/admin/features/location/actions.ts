"use server"

import type { LocationCoordinate } from "@vaad/location/schemas"
import {
  reverseGeoapifyLocation,
  searchGeoapifyLocations,
} from "@vaad/location/server/geoapify"

import { auth } from "@/auth"
import { env } from "@/env"

export async function searchLocations(query: string) {
  const session = await auth()
  if (!session?.user) throw new Error("Sign in to search locations.")
  return searchGeoapifyLocations(query, { apiKey: env.GEOAPIFY_API_KEY })
}

export async function reverseLocation(coordinates: LocationCoordinate) {
  const session = await auth()
  if (!session?.user) throw new Error("Sign in to look up this address.")
  return reverseGeoapifyLocation(coordinates, { apiKey: env.GEOAPIFY_API_KEY })
}
