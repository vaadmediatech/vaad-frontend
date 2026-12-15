"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

function Separator({
  className,
  orientation = "horizontal",
  tone = "default",
  size = "full",
  ...props
}: SeparatorPrimitive.Props & {
  tone?: "default" | "subtle"
  size?: "full" | "compact"
}) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px",
        size === "compact"
          ? "data-vertical:h-6 data-vertical:self-center"
          : "data-vertical:self-stretch",
        tone === "subtle" ? "bg-sidebar-border" : "bg-border",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
