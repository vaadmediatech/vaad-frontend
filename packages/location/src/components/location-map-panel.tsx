"use client"

import { useLocationMap } from "@vaad/location/components/location-map"
import { Button } from "@vaad/ui/components/button"
import { cn } from "cn"
import { ArrowUpRightIcon, XIcon } from "lucide-react"
import type { ReactNode } from "react"

export type LocationMapPanelProps = { children: ReactNode; className?: string }

export function LocationMapSummary({
  children,
  className,
}: LocationMapPanelProps) {
  const { detailsOpen } = useLocationMap()
  if (detailsOpen) return null
  return (
    <div
      className={cn(
        "absolute right-4 bottom-10 left-4 rounded-xl border bg-background p-4 shadow-lg sm:left-auto sm:w-72",
        className
      )}
    >
      {children}
    </div>
  )
}

export function LocationMapDetailsTrigger({
  children = "View details",
}: {
  children?: ReactNode
}) {
  const { openDetails } = useLocationMap()
  return (
    <Button type="button" variant="link" className="mt-2" onClick={openDetails}>
      {children}
      <ArrowUpRightIcon aria-hidden="true" />
    </Button>
  )
}

function focusOnMount(element: HTMLButtonElement | null) {
  element?.focus()
}

export function LocationMapDetails({
  children,
  className,
}: LocationMapPanelProps) {
  const { title, detailsOpen, closeDetails } = useLocationMap()
  if (!detailsOpen) return null
  return (
    <aside
      aria-label={`${title} details`}
      className={cn(
        "absolute inset-x-2 bottom-8 max-h-[55%] overflow-auto rounded-2xl border bg-background p-5 shadow-xl sm:top-4 sm:right-20 sm:bottom-auto sm:left-auto sm:max-h-[calc(100%-2rem)] sm:w-80",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="font-semibold">{title}</h4>
        <Button
          ref={focusOnMount}
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close details"
          onClick={closeDetails}
        >
          <XIcon />
        </Button>
      </div>
      {children}
    </aside>
  )
}
