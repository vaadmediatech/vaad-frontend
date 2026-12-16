"use client"

import { copyToClipboard } from "@vaad/lib/clipboard"
import { useLocationMap } from "@vaad/location/components/location-map"
import { Button, buttonVariants } from "@vaad/ui/components/button"
import { ArrowUpRightIcon, CopyIcon } from "lucide-react"
import { useState } from "react"

export function LocationMapActions() {
  const { coordinates } = useLocationMap()
  const [status, setStatus] = useState("")
  if (!coordinates) return null
  const copy = async () => {
    try {
      await copyToClipboard(`${coordinates.latitude}, ${coordinates.longitude}`)
      setStatus("Coordinates copied.")
    } catch {
      setStatus("Could not copy. Please copy the coordinates shown below.")
    }
  }
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <a
          className={buttonVariants({ variant: "outline", size: "sm" })}
          href={`https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`}
          target="_blank"
          rel="noreferrer"
        >
          Directions
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
        <Button type="button" variant="ghost" size="sm" onClick={copy}>
          <CopyIcon aria-hidden="true" />
          Copy coordinates
        </Button>
        <span className="text-xs text-muted-foreground">
          {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
        </span>
      </div>
      {status && (
        <p role="status" className="text-xs text-muted-foreground">
          {status}
        </p>
      )}
    </div>
  )
}
