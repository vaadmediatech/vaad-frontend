import { cn } from "cn"
import type { ComponentProps } from "react"

import { Badge } from "./badge"

export const statusTones = {
  success: "bg-success/10 text-success-foreground",
  "success-soft": "bg-success-50 text-success-600 font-normal",
  "warning-soft": "bg-orange-50 text-orange-400 font-normal",
  warning: "bg-warning/10 text-warning-foreground",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-info/10 text-info-foreground",
  purple: "bg-purple-50 text-purple-700",
  neutral: "bg-muted text-muted-foreground",
} as const

export type StatusDefinition = { label: string; tone: keyof typeof statusTones }

export const statusMap = {
  available: { label: "Available", tone: "info" },
  reserved: { label: "Reserved", tone: "warning" },
  pending: { label: "Pending", tone: "warning" },
  live: { label: "Live", tone: "success" },
  confirmed: { label: "Confirmed", tone: "success" },
  paid: { label: "Paid", tone: "success" },
  cancelled: { label: "Cancelled", tone: "danger" },
  dispatch: { label: "Dispatch to site", tone: "warning" },
  unavailable: { label: "Unavailable", tone: "neutral" },
} satisfies Record<string, StatusDefinition>

export type StatusBadgeProps = Omit<
  ComponentProps<typeof Badge>,
  "children" | "variant"
> & {
  size?: "default" | "sm"
  appearance?: "pill" | "text"
  status: string
  definitions?: Record<string, StatusDefinition>
}

export function StatusBadge({
  status,
  size = "default",
  appearance = "pill",
  definitions = statusMap,
  className,
  ...props
}: StatusBadgeProps) {
  const definition = definitions[status] ?? {
    label: status,
    tone: "neutral" as const,
  }
  if (appearance === "text") {
    return (
      <span
        className={cn(
          "text-sm font-medium",
          statusTones[definition.tone].split(" ").at(-1),
          className
        )}
      >
        {definition.label}
      </span>
    )
  }
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto rounded-full border-transparent",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        statusTones[definition.tone],
        className
      )}
      {...props}
    >
      {definition.label}
    </Badge>
  )
}
