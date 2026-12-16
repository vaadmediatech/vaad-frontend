"use client"

import {
  isLocationCoordinate,
  type LocationAttribution,
  type LocationCoordinate,
} from "@vaad/location/schemas"
import { cn } from "cn"
import {
  type ComponentType,
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useRef,
  useState,
} from "react"

export type LocationMapRendererProps = {
  attribution?: readonly LocationAttribution[]
  coordinates: LocationCoordinate
  label: string
  theme?: "light" | "dark"
  editable?: boolean
  onCoordinateChange?: (coordinates: LocationCoordinate) => void
  onMarkerClick?: () => void
}

export type LocationMapProps = {
  coordinates?: LocationCoordinate | null
  address?: string
  title?: string
  attribution?: readonly LocationAttribution[]
  theme?: "light" | "dark"
  renderer?: ComponentType<LocationMapRendererProps>
  editable?: boolean
  onCoordinateChange?: (coordinates: LocationCoordinate) => void
  className?: string
  children: ReactNode
}

type LocationMapContextValue = Omit<
  LocationMapProps,
  "children" | "className" | "coordinates"
> & {
  coordinates: LocationCoordinate | null
  expanded: boolean
  setExpanded: (expanded: boolean) => void
  detailsOpen: boolean
  openDetails: () => void
  closeDetails: () => void
  expandButton: RefObject<HTMLButtonElement | null>
}

const LocationMapContext = createContext<LocationMapContextValue | null>(null)

export function useLocationMap() {
  const map = use(LocationMapContext)
  if (!map)
    throw new Error("Location map components must be inside LocationMap.")
  return map
}

export function LocationMap({
  coordinates,
  children,
  className,
  title = "Location",
  editable = false,
  ...props
}: LocationMapProps) {
  const [expanded, setExpanded] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const expandButton = useRef<HTMLButtonElement>(null)
  const value: LocationMapContextValue = {
    ...props,
    editable,
    title,
    coordinates: isLocationCoordinate(coordinates) ? coordinates : null,
    expanded,
    setExpanded,
    detailsOpen,
    expandButton,
    openDetails: () => {
      setExpanded(true)
      setDetailsOpen(true)
    },
    closeDetails: () => {
      setDetailsOpen(false)
      expandButton.current?.focus()
    },
  }
  return (
    <LocationMapContext value={value}>
      <section
        className={cn("min-w-0 space-y-3", className)}
        aria-label={title}
      >
        {children}
      </section>
    </LocationMapContext>
  )
}

export function LocationMapHeader() {
  const { title, address } = useLocationMap()
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      {address && (
        <p className="mt-1 text-sm text-muted-foreground">{address}</p>
      )}
    </div>
  )
}
