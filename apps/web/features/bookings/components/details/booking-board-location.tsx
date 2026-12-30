import { useQuery } from "@tanstack/react-query"
import { locationQueries } from "@vaad/location/client/location-queries"
import { LocationMap } from "@vaad/location/components/location-map"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"

import { locationSearchProvider } from "@/features/location/provider"

export function BookingBoardLocation({
  address,
  location,
}: {
  address: string
  location: string
}) {
  const hasAddress = Boolean(address.trim())
  const searchAddress = [address, location, "Nigeria"]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(", ")
  const query = useQuery({
    ...locationQueries.search(locationSearchProvider, searchAddress),
    enabled:
      hasAddress && searchAddress.length >= 3 && searchAddress.length <= 200,
  })
  const coordinates = query.data?.[0]

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Location map pin" />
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
          ) : hasAddress ? (
            <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              Map unavailable for this address.
            </p>
          ) : (
            <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              No board address is available.
            </p>
          )}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
