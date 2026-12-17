"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

export type ProgressProps = ProgressPrimitive.Root.Props & {
  variant?: "primary" | "success" | "warning" | "neutral"
  shape?: "round" | "square"
}

function Progress({
  className,
  children,
  value,
  variant = "primary",
  shape = "round",
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack shape={shape}>
        <ProgressIndicator variant={variant} />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

export type ProgressTrackProps = ProgressPrimitive.Track.Props & {
  shape?: "round" | "square"
}

function ProgressTrack({
  className,
  shape = "round",
  ...props
}: ProgressTrackProps) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden bg-muted",
        shape === "round" ? "rounded-full" : "rounded-none",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

export type ProgressIndicatorProps = ProgressPrimitive.Indicator.Props & {
  variant?: ProgressProps["variant"]
}

const progressColors = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  neutral: "bg-muted-foreground",
}

function ProgressIndicator({
  className,
  variant = "primary",
  ...props
}: ProgressIndicatorProps) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full transition-all",
        progressColors[variant],
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ml-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
}
