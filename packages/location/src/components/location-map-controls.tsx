import { Button } from "@vaad/ui/components/button"
import { CrosshairIcon, MinusIcon, PlusIcon } from "lucide-react"

export type LocationMapControlsProps = {
  onZoomIn: () => void
  onZoomOut: () => void
  onRecenter: () => void
}

export function LocationMapControls({
  onZoomIn,
  onZoomOut,
  onRecenter,
}: LocationMapControlsProps) {
  return (
    <div
      className="absolute top-4 right-4 flex flex-col gap-1 rounded-xl border bg-background p-1 shadow-sm"
      role="group"
      aria-label="Map controls"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Zoom in"
        onClick={onZoomIn}
      >
        <PlusIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Zoom out"
        onClick={onZoomOut}
      >
        <MinusIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Recenter location"
        onClick={onRecenter}
      >
        <CrosshairIcon />
      </Button>
    </div>
  )
}
