import { cn } from "@vaad/ui/lib/utils"
import { Loader2 } from "lucide-react"
import type { CSSProperties } from "react"

interface LoadingSpinnerProps {
  minHeight?: string
  minWidth?: string
  className?: string
  spinnerClassName?: string
}

export const LoadingSpinner = ({
  minHeight = "600px",
  minWidth = "800px",
  className,
  spinnerClassName,
}: LoadingSpinnerProps) => {
  return (
    <div
      className={cn(
        "flex min-h-(--loading-height) min-w-(--loading-width) items-center justify-center",
        className
      )}
      style={
        {
          "--loading-height": minHeight,
          "--loading-width": minWidth,
        } as CSSProperties
      }
    >
      <Loader2
        className={cn("h-8 w-8 animate-spin text-white", spinnerClassName)}
      />
    </div>
  )
}
