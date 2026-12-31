"use client"
import { BoardDetailsLocation as Location } from "@vaad/board-management/components/board-details-location"

import { locationSearchProvider } from "@/features/location/provider"
export function BoardDetailsLocation({ address }: { address: string }) {
  return (
    <Location
      address={address}
      locationSearchProvider={locationSearchProvider}
    />
  )
}
