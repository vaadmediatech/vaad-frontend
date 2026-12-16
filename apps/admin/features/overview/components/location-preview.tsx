"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { locationQueries } from "@vaad/location/client/location-queries"
import {
  LocationMap,
  LocationMapHeader,
} from "@vaad/location/components/location-map"
import { LocationMapActions } from "@vaad/location/components/location-map-actions"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import {
  LocationMapDetails,
  LocationMapDetailsTrigger,
  LocationMapSummary,
} from "@vaad/location/components/location-map-panel"
import { LocationSearch } from "@vaad/location/components/location-search"
import {
  type LocationSelection,
  locationSelectionSchema,
} from "@vaad/location/schemas"
import { Badge } from "@vaad/ui/components/badge"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import { Field, FieldDescription, FieldLabel } from "@vaad/ui/components/field"
import { useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { locationSearchProvider } from "@/features/location/provider"

const sampleCoordinates = { latitude: 6.4281, longitude: 3.4219 }

export type LocationPreviewProps = {
  editable?: boolean
  reverseGeocode?: boolean
}

export function LocationPreview({
  editable = false,
  reverseGeocode = false,
}: LocationPreviewProps) {
  const [searchVersion, setSearchVersion] = useState(0)
  const [adjustedCoordinates, setAdjustedCoordinates] = useState<
    typeof sampleCoordinates | null
  >(null)
  const form = useForm<LocationSelection>({
    resolver: zodResolver(locationSelectionSchema),
    defaultValues: { location: null },
  })
  const location = useWatch({ control: form.control, name: "location" })
  const reverseLookup = useQuery(
    locationQueries.reverse(locationSearchProvider, adjustedCoordinates, {
      enabled: editable && reverseGeocode,
    })
  )
  const lookupAddress =
    editable && reverseGeocode && adjustedCoordinates !== null
  const address = lookupAddress
    ? reverseLookup.isPending
      ? "Finding address…"
      : reverseLookup.isError
        ? "Couldn’t look up this address. Try again."
        : (reverseLookup.data?.address ??
          "No street address found for this pin.")
    : (location?.address ?? "Victoria Island, Lagos — sample location")
  const hasProviderAddress = Boolean(
    lookupAddress ? reverseLookup.data : location
  )

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Location map preview"
        action={<Badge variant="secondary">Preview</Badge>}
      />
      <DashboardSectionContent>
        <div className="space-y-5">
          <Controller
            control={form.control}
            name="location"
            render={({ field }) => (
              <Field>
                <FieldLabel htmlFor="preview-location">
                  Find a location
                </FieldLabel>
                <LocationSearch
                  key={searchVersion}
                  id="preview-location"
                  name={field.name}
                  onBlur={field.onBlur}
                  provider={locationSearchProvider}
                  value={field.value}
                  onChange={(value) => {
                    setAdjustedCoordinates(null)
                    field.onChange(value)
                  }}
                />
                <FieldDescription>
                  Select an address to show it on the map. This preview does not
                  save a board.
                </FieldDescription>
              </Field>
            )}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                form.reset()
                setSearchVersion((version) => version + 1)
                setAdjustedCoordinates(null)
              }}
            >
              Reset preview
            </Button>
          </div>
          <LocationMap
            coordinates={adjustedCoordinates ?? location ?? sampleCoordinates}
            address={address}
            title="Location Map Pin"
            attribution={
              hasProviderAddress
                ? locationSearchProvider.attribution
                : undefined
            }
            editable={editable}
            onCoordinateChange={editable ? setAdjustedCoordinates : undefined}
          >
            <LocationMapHeader />
            {lookupAddress && reverseLookup.isError && (
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => void reverseLookup.refetch()}
              >
                Retry address lookup
              </Button>
            )}
            <LocationMapCanvas markerAction="details">
              <LocationMapSummary>
                <p className="text-sm font-medium">
                  {adjustedCoordinates
                    ? "Pinned location"
                    : location
                      ? "Selected location"
                      : "Sample location"}
                </p>
                <p className="text-sm text-muted-foreground">{address}</p>
                <LocationMapDetailsTrigger />
              </LocationMapSummary>
              <LocationMapDetails>
                <p className="mb-4 text-sm">{address}</p>
                <LocationMapActions />
              </LocationMapDetails>
            </LocationMapCanvas>
            <LocationMapActions />
          </LocationMap>
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
