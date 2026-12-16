# @vaad/location

Shared address search and interactive location maps for Vaad apps. Supports address suggestions, pin adjustment, address lookup from coordinates, directions and copying coordinates.

## Setup

- Set `GEOAPIFY_API_KEY` in the consuming app’s `.env.local`. Keep it server-only.
- Connect the provider through an authenticated Server Action. See the [admin adapter](../../apps/admin/features/location).
- Render address search inside the app’s existing React Query provider.

## Display a location

```tsx
import { LocationMap, LocationMapHeader } from "@vaad/location/components/location-map"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import { LocationMapActions } from "@vaad/location/components/location-map-actions"

const location = {
  latitude: 6.4281,
  longitude: 3.4219,
  address: "Victoria Island, Lagos",
}

<LocationMap coordinates={location} address={location.address}>
  <LocationMapHeader />
  <LocationMapCanvas />
  <LocationMapActions />
</LocationMap>
```

Only latitude and longitude are needed to place a pin. The address is a display label.

## Select an address

Use `LocationSearch` inside a React Hook Form `Controller`:

```tsx
import { LocationSearch } from "@vaad/location/components/location-search"

;<LocationSearch
  provider={locationSearchProvider}
  value={field.value}
  onChange={field.onChange}
  onBlur={field.onBlur}
/>
```

Initialize the field to `null`. Selecting a suggestion returns its address and coordinates; editing the text clears the previous selection.

## Customize

- Compose `LocationMapSummary` and `LocationMapDetails` inside the canvas for custom content. Set `markerAction="details"` to open details from the pin.
- Maps are read-only by default. Enable pin editing with `editable` and `onCoordinateChange`.
- Reverse lookup is also off by default. Opt in with `locationQueries.reverse(provider, coordinates, { enabled: true })` when an editing flow needs address updates.
- Replace lookup by implementing `LocationSearchProvider`. Replace map rendering through the `renderer` prop.
- Pass lookup-provider `attribution` to the map; required credits appear in its built-in control.

See the [overview preview](../../apps/admin/features/overview/components/location-preview.tsx) for a complete example.

The overview preview is read-only. For an editing demo, use `<LocationPreview editable reverseGeocode />`; omit `reverseGeocode` to adjust coordinates without address requests.
