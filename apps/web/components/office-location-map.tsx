"use client"

import { LocationMap } from "@vaad/location/components/location-map"
import { LocationMapCanvas } from "@vaad/location/components/location-map-canvas"
import { Button } from "@vaad/ui/components/button"
import { ArrowUpRight, MapPin, X } from "lucide-react"
import { useState } from "react"

const office = {
  title: "Find us here",
  address:
    "1b, Awayewaserere Street, Off Lateef Jakande Road, Agidingbi, Ikeja, Lagos.",
  coordinates: { latitude: 6.6370688, longitude: 3.317978 },
}

export function OfficeLocationMap() {
  const [showLocation, setShowLocation] = useState(true)
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(office.address)}`

  return (
    <LocationMap
      title={office.title}
      address={office.address}
      coordinates={office.coordinates}
      className="relative"
    >
      <LocationMapCanvas className="my-12 h-112 md:my-20 md:h-120 **:[[role=region]]:rounded-3xl">
        {showLocation && (
          <aside className="absolute top-4 left-4 z-10 max-w-64 rounded-2xl border bg-background p-5 shadow-md sm:top-6 sm:left-6">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute top-2 right-2"
              aria-label="Hide location details"
              onClick={() => setShowLocation(false)}
            >
              <X aria-hidden="true" />
            </Button>
            <span className="mb-3 flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin aria-hidden="true" className="size-4" />
            </span>
            <h2 className="font-semibold">{office.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {office.address}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Get directions
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </aside>
        )}
        {!showLocation && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="absolute top-4 left-4 z-10 sm:top-6 sm:left-6"
            aria-label="Show location details"
            onClick={() => setShowLocation(true)}
          >
            <MapPin aria-hidden="true" />
          </Button>
        )}
      </LocationMapCanvas>
    </LocationMap>
  )
}
