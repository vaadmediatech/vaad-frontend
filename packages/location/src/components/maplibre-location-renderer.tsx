"use client"

import "maplibre-gl/dist/maplibre-gl.css"

import type { LocationMapRendererProps } from "@vaad/location/components/location-map"
import { LocationMapControls } from "@vaad/location/components/location-map-controls"
import {
  isLocationCoordinate,
  type LocationAttribution,
} from "@vaad/location/schemas"
import { Button } from "@vaad/ui/components/button"
import type {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
} from "maplibre-gl"
import { useEffect, useEffectEvent, useRef, useState } from "react"

export function MapLibreLocationRenderer({
  coordinates,
  attribution,
  label,
  editable,
  onCoordinateChange,
  onMarkerClick,
  theme = "light",
}: LocationMapRendererProps) {
  const container = useRef<HTMLDivElement>(null)
  const map = useRef<MapLibreMap | null>(null)
  const marker = useRef<Marker | null>(null)
  const credits = useRef<AttributionControl | null>(null)
  const currentSettings = useEffectEvent(() => ({
    coordinates,
    attribution,
    onCoordinateChange,
    onMarkerClick,
    label,
    editable,
  }))
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!container.current) return
    let cancelled = false
    let instance: MapLibreMap | undefined
    let pin: Marker | undefined
    let observer: ResizeObserver | undefined
    let loaded = false
    const host = container.current
    const timeout = setTimeout(() => setStatus("error"), 15000)
    void import("maplibre-gl")
      .then((library) => {
        if (cancelled) return
        library.setWorkerUrl(
          new URL(
            "maplibre-gl/dist/maplibre-gl-worker.mjs",
            import.meta.url
          ).toString()
        )
        setStatus("loading")
        const point = currentSettings().coordinates
        instance = new library.Map({
          container: host,
          style:
            theme === "dark"
              ? "https://tiles.openfreemap.org/styles/dark"
              : "https://tiles.openfreemap.org/styles/positron",
          center: [point.longitude, point.latitude],
          zoom: 15,
          attributionControl: false,
          dragRotate: false,
          pitchWithRotate: false,
        })
        map.current = instance
        credits.current = new library.AttributionControl({
          compact: true,
          customAttribution: attributionLinks(currentSettings().attribution),
        })
        instance.addControl(credits.current)
        const element = document.createElement("button")
        element.type = "button"
        element.className =
          "flex size-11 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        element.textContent = "●"
        element.setAttribute("aria-label", currentSettings().label)
        element.addEventListener("click", () =>
          currentSettings().onMarkerClick?.()
        )
        pin = new library.Marker({
          element,
          draggable: currentSettings().editable,
        })
          .setLngLat([point.longitude, point.latitude])
          .addTo(instance)
        marker.current = pin
        pin.on("dragend", () => {
          const position = pin!.getLngLat()
          const next = { latitude: position.lat, longitude: position.lng }
          if (isLocationCoordinate(next))
            currentSettings().onCoordinateChange?.(next)
        })
        instance.on("click", (event) => {
          if (
            !currentSettings().editable ||
            (event.originalEvent.target instanceof Element &&
              event.originalEvent.target.closest(".maplibregl-marker"))
          )
            return
          const next = {
            latitude: event.lngLat.lat,
            longitude: event.lngLat.lng,
          }
          if (isLocationCoordinate(next))
            currentSettings().onCoordinateChange?.(next)
        })
        instance.on("load", () => {
          loaded = true
          clearTimeout(timeout)
          if (!cancelled) setStatus("ready")
        })
        instance.on("error", () => {
          if (!cancelled && !loaded) setStatus("error")
        })
        observer = new ResizeObserver(() => instance?.resize())
        observer.observe(host)
      })
      .catch(() => {
        clearTimeout(timeout)
        if (!cancelled) setStatus("error")
      })
    return () => {
      cancelled = true
      clearTimeout(timeout)
      observer?.disconnect()
      pin?.remove()
      instance?.remove()
      map.current = null
      marker.current = null
      credits.current = null
    }
  }, [theme, attempt])

  useEffect(() => {
    const instance = map.current
    if (!instance) return
    let cancelled = false
    void import("maplibre-gl").then((library) => {
      if (cancelled || map.current !== instance) return
      if (credits.current) instance.removeControl(credits.current)
      credits.current = new library.AttributionControl({
        compact: true,
        customAttribution: attributionLinks(attribution),
      })
      instance.addControl(credits.current)
    })
    return () => {
      cancelled = true
    }
  }, [attribution])

  useEffect(() => {
    marker.current?.setLngLat([coordinates.longitude, coordinates.latitude])
    marker.current?.setDraggable(Boolean(editable))
    marker.current?.getElement().setAttribute("aria-label", label)
    map.current?.easeTo({
      center: [coordinates.longitude, coordinates.latitude],
      duration: 0,
    })
  }, [coordinates.latitude, coordinates.longitude, editable, label])

  return (
    <div className="relative size-full">
      <div ref={container} className="size-full" aria-label={label} />
      {status !== "ready" && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-background/95 p-6 text-center text-sm"
          role="status"
        >
          <p>
            {status === "error"
              ? "The map could not load. Check your connection and try again."
              : "Loading location map…"}
          </p>
          {status === "error" && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setStatus("loading")
                setAttempt((value) => value + 1)
              }}
            >
              Retry map
            </Button>
          )}
        </div>
      )}
      <LocationMapControls
        onZoomIn={() => map.current?.zoomIn({ duration: 0 })}
        onZoomOut={() => map.current?.zoomOut({ duration: 0 })}
        onRecenter={() =>
          map.current?.easeTo({
            center: [coordinates.longitude, coordinates.latitude],
            zoom: 15,
            duration: 0,
          })
        }
      />
    </div>
  )
}

function attributionLinks(items?: readonly LocationAttribution[]) {
  return items?.map((item) => {
    const link = document.createElement("a")
    link.href = item.href
    link.textContent = item.label
    link.target = "_blank"
    link.rel = "noreferrer"
    return link.outerHTML
  })
}
