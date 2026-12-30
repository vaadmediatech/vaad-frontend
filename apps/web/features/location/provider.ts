"use client"

import { geoapifyAttribution } from "@vaad/location/providers"
import type { LocationSearchProvider } from "@vaad/location/schemas"

import { searchLocations } from "./actions"

export const locationSearchProvider: Pick<
  LocationSearchProvider,
  "id" | "attribution" | "search"
> = {
  id: "geoapify:ng",
  attribution: geoapifyAttribution,
  search: searchLocations,
}
