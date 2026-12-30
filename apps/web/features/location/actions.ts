"use server"

import { requireAuthSession } from "@vaad/auth/server"
import { searchGeoapifyLocations } from "@vaad/location/server/geoapify"

import { auth, renewSession } from "@/auth"
import { env } from "@/env"

function getGeoapifyApiKey() {
  if (!env.GEOAPIFY_API_KEY)
    throw new Error(
      "Location search is not configured. Please try again later."
    )
  return env.GEOAPIFY_API_KEY
}

export async function searchLocations(query: string) {
  await requireAuthSession(auth, "users", renewSession)
  return searchGeoapifyLocations(query, { apiKey: getGeoapifyApiKey() })
}
