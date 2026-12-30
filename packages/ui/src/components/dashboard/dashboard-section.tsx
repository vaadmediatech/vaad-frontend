import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import { Card, CardAction, CardContent, CardHeader } from "../card"

export type DashboardSectionProps = ComponentProps<typeof Card> & {
  variant?: "default" | "outlined" | "primary-subtle"
}

/** A shared panel composed with an optional header, action and content. */
export function DashboardSection({
  variant = "default",
  className,
  ...props
}: DashboardSectionProps) {
  return (
    <Card
      className={cn(
        "max-w-full min-w-0 gap-5 rounded-2xl ring-0 [--card-spacing:--spacing(6)]",
        variant === "outlined" && "rounded-lg ring-1 ring-border",
        variant === "primary-subtle" && "bg-primary/5",
        className
      )}
      {...props}
    />
  )
}

export type DashboardSectionHeaderProps = Omit<
  ComponentProps<typeof CardHeader>,
  "title"
> & {
  title: ReactNode
  action?: ReactNode
}

export function DashboardSectionHeader({
  title,
  action,
  className,
  children,
  ...props
}: DashboardSectionHeaderProps) {
  return (
    <CardHeader
      className={cn(
        "grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2",
        className
      )}
      {...props}
    >
      <h2 className="min-w-0 text-lg font-semibold tracking-tight wrap-anywhere">
        {title}
      </h2>
      {action != null && (
        <CardAction className="row-span-1 self-center">{action}</CardAction>
      )}
      {children}
    </CardHeader>
  )
}

export type DashboardSectionContentProps = ComponentProps<typeof CardContent>

export function DashboardSectionContent({
  className,
  ...props
}: DashboardSectionContentProps) {
  return <CardContent className={cn("min-w-0", className)} {...props} />
}
