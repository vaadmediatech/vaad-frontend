"use client"

import { useQuery } from "@tanstack/react-query"
import { locationQueries } from "@vaad/location/client/location-queries"
import { LocationMap } from "@vaad/location/components/location-map"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import type { LocationSearchProvider } from "@vaad/location/schemas"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"

export function BoardDetailsLocation({
  address,
  locationSearchProvider,
}: {
  address: string
  locationSearchProvider: LocationSearchProvider
}) {
  const query = useQuery({
    ...locationQueries.search(locationSearchProvider, address ?? ""),
    enabled: Boolean(address?.trim().length >= 3 && address.length <= 200),
  })
  const coordinates = query.data?.[0]

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Location Map Pin" />
      <DashboardSectionContent>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {address || "No address provided."}
          </p>
          {query.isLoading ? (
            <Loading
              variant="spinner"
              label="Loading map…"
              className="min-h-64"
            />
          ) : coordinates && !query.isError ? (
            <LocationMap
              coordinates={coordinates}
              address={address}
              attribution={locationSearchProvider.attribution}
            >
              <LocationMapCanvas />
            </LocationMap>
          ) : (
            <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              Map unavailable for this address.
            </p>
          )}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
