import { cn } from "cn"
import type { ComponentProps } from "react"

import { Card } from "./card"

export type StatProps = ComponentProps<typeof Card>

/** Compose a metric from its label, value, change and supporting content. */
export function Stat({ className, ...props }: StatProps) {
  return (
    <Card
      className={cn(
        "min-w-0 gap-2 rounded-xl px-4 ring-border [--card-spacing:--spacing(4)]",
        className
      )}
      {...props}
    />
  )
}

export type StatLabelProps = ComponentProps<"h3">
export function StatLabel({ className, ...props }: StatLabelProps) {
  return (
    <h3
      className={cn("text-sm font-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

export type StatValueProps = ComponentProps<"div">
export function StatValue({ className, ...props }: StatValueProps) {
  return (
    <div
      className={cn("text-2xl font-semibold tabular-nums", className)}
      {...props}
    />
  )
}

export type StatChangeProps = ComponentProps<"span"> & {
  tone?: "positive" | "negative" | "neutral"
}
export function StatChange({
  tone = "neutral",
  className,
  ...props
}: StatChangeProps) {
  return (
    <span
      data-tone={tone}
      className={cn(
        "inline-flex items-center gap-1 text-xs font-normal tabular-nums data-[tone=negative]:text-destructive data-[tone=neutral]:text-warning data-[tone=positive]:text-success",
        className
      )}
      {...props}
    />
  )
}

export type StatDescriptionProps = ComponentProps<"p">
export function StatDescription({ className, ...props }: StatDescriptionProps) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)} {...props} />
  )
}
