import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import { Spinner } from "./spinner"

export type LoadingProps = ComponentProps<"div"> & {
  variant?: "spinner" | "shimmer"
  label?: ReactNode
}

export function Loading({
  variant = "spinner",
  label = "Loading…",
  className,
  ...props
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center gap-2 text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      {variant === "spinner" && <Spinner aria-hidden="true" />}
      <span className={variant === "shimmer" ? "shimmer" : undefined}>
        {label}
      </span>
    </div>
  )
}
