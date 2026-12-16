"use client"

import { Dialog } from "@base-ui/react/dialog"
import { useLocationMap } from "@vaad/location/components/location-map"
import { MapLibreLocationRenderer } from "@vaad/location/components/maplibre-location-renderer"
import { Button } from "@vaad/ui/components/button"
import { cn } from "cn"
import { ExpandIcon, MapPinIcon, MinimizeIcon } from "lucide-react"
import { type ReactNode, useState } from "react"

export type LocationMapCanvasProps = {
  children?: ReactNode
  className?: string
  markerAction?: "expand" | "details"
}

export function LocationMapCanvas({
  children,
  className,
  markerAction = "expand",
}: LocationMapCanvasProps) {
  const {
    coordinates,
    attribution,
    address,
    title,
    renderer,
    expanded,
    setExpanded,
    detailsOpen,
    closeDetails,
    openDetails,
    expandButton,
    theme,
    editable,
    onCoordinateChange,
  } = useLocationMap()
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const Renderer = renderer ?? MapLibreLocationRenderer
  if (!coordinates)
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-2 rounded-2xl border bg-muted/30 p-6 text-center">
        <MapPinIcon aria-hidden="true" />
        <p>Location unavailable</p>
        <p className="text-sm text-muted-foreground">
          {address || "No coordinates have been supplied for this location."}
        </p>
      </div>
    )
  return (
    <div ref={setContainer} className={cn("h-96 min-w-0", className)}>
      <Dialog.Root
        open
        modal={expanded}
        disablePointerDismissal
        onOpenChange={(next, event) => {
          if (next || !expanded) return
          if (detailsOpen && event.reason === "escape-key") closeDetails()
          else {
            setExpanded(false)
            expandButton.current?.focus()
          }
        }}
      >
        {container && (
          <Dialog.Portal container={container} className="size-full">
            <Dialog.Popup
              initialFocus={false}
              finalFocus={false}
              role={expanded ? "dialog" : "region"}
              aria-label={`${title} map`}
              aria-modal={expanded || undefined}
              className={cn(
                "isolate overflow-hidden border bg-background text-foreground outline-none",
                expanded
                  ? "fixed inset-0 z-50 h-dvh w-dvw"
                  : "relative size-full rounded-2xl"
              )}
            >
              <Renderer
                attribution={attribution}
                coordinates={coordinates}
                label={address || title || "Location"}
                theme={theme}
                editable={editable && Boolean(onCoordinateChange)}
                onCoordinateChange={editable ? onCoordinateChange : undefined}
                onMarkerClick={
                  markerAction === "details"
                    ? openDetails
                    : () => setExpanded(true)
                }
              />
              <Button
                ref={expandButton}
                type="button"
                variant="outline"
                size="icon"
                className="absolute top-4 left-4 rounded-full bg-background shadow-sm"
                aria-label={expanded ? "Collapse map" : "Expand map"}
                onClick={() => {
                  closeDetails()
                  setExpanded(!expanded)
                }}
              >
                {expanded ? <MinimizeIcon /> : <ExpandIcon />}
              </Button>
              {editable && onCoordinateChange && (
                <p className="absolute top-16 left-4 max-w-56 rounded-lg border bg-background px-3 py-2 text-xs shadow-sm">
                  Click the map or move the pin to adjust the location.
                </p>
              )}
              {children}
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </div>
  )
}
