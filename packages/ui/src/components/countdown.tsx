import { cn } from "cn"
import type { ComponentProps } from "react"

export type CountdownProps = ComponentProps<"span"> & {
  value: string
}

export function Countdown({ value, className, ...props }: CountdownProps) {
  return (
    <span
      role="timer"
      aria-live="off"
      className={cn("text-sm tabular-nums", className)}
      {...props}
    >
      {value}
    </span>
  )
}
