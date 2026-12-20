# @vaad/location

Shared address search and map composition for VAAD apps. Lookup providers return normalized location values. The default map renderer uses MapLibre.

## Connect address search

Mount the search under a React Query provider and supply a `LocationSearchProvider`. The controlled value is null until a suggestion is selected. Editing the selected address clears the selection.

```tsx
import { LocationSearch } from "@vaad/location/components/location-search"
import type {
  LocationSearchProvider,
  LocationValue,
} from "@vaad/location/schemas"

type AddressFieldProps = {
  provider: LocationSearchProvider
  value: LocationValue | null
  onChange: (value: LocationValue | null) => void
}

function AddressField(props: AddressFieldProps) {
  return <LocationSearch {...props} />
}
```

The provider supplies `id`, `attribution`, `search` and `reverse`. Keep credentials on the server. The [admin adapter](../../apps/admin/features/location) calls authenticated Server Actions; those actions invoke the Geoapify implementation with `GEOAPIFY_API_KEY` from the app's environment schema.

Search begins at three trimmed characters and is debounced. `locationQueries` supplies React Query options for search and reverse lookup.

## Display a map

```tsx
import {
  LocationMap,
  LocationMapHeader,
} from "@vaad/location/components/location-map"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import { LocationMapActions } from "@vaad/location/components/location-map-actions"

;<LocationMap
  coordinates={{ latitude: 6.4281, longitude: 3.4219 }}
  address="Victoria Island, Lagos"
>
  <LocationMapHeader />
  <LocationMapCanvas />
  <LocationMapActions />
</LocationMap>
```

Maps are read-only by default. To allow pin movement, pass `editable` and `onCoordinateChange` to `LocationMap`. Reverse lookup is a separate query and is disabled by default. Enable it when the caller needs an address for the new coordinates.

Pass provider attribution to the map and preserve the map renderer's required credits. Supply a `renderer` component to replace MapLibre. See [board details location](../../apps/admin/features/boards/components/board/details/board-details-location.tsx) for a read-only integration.
