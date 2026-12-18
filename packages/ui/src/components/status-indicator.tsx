import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { ComponentProps } from "react"

const indicatorVariants = cva("inline-block shrink-0", {
  variants: {
    variant: {
      primary: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      destructive: "bg-destructive",
      info: "bg-info",
      neutral: "bg-muted-foreground",
    },
    shape: { round: "rounded-full", square: "rounded-none" },
    size: { xs: "size-1.5", sm: "size-2", default: "size-2.5", lg: "size-3" },
  },
  defaultVariants: { variant: "primary", shape: "round", size: "sm" },
})

export type StatusIndicatorProps = ComponentProps<"span"> &
  VariantProps<typeof indicatorVariants>

/** A decorative status marker; supply a label when it conveys status on its own. */
export function StatusIndicator({
  className,
  variant,
  shape,
  size,
  ...props
}: StatusIndicatorProps) {
  return (
    <span
      data-slot="status-indicator"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn(indicatorVariants({ variant, shape, size, className }))}
      {...props}
    />
  )
}
