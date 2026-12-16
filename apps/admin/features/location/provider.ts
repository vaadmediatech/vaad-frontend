"use client"

import { geoapifyAttribution } from "@vaad/location/providers"
import type { LocationSearchProvider } from "@vaad/location/schemas"

import { reverseLocation, searchLocations } from "./actions"

export const locationSearchProvider: LocationSearchProvider = {
  id: "geoapify:ng",
  attribution: geoapifyAttribution,
  search: searchLocations,
  reverse: reverseLocation,
}
