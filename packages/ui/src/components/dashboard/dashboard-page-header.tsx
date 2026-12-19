import { cn } from "cn"
import type { Route } from "next"
import type { ComponentProps, ReactNode } from "react"

import { BackLink } from "../back-link"

export type DashboardPageHeaderProps<T extends string = string> = Omit<
  ComponentProps<"header">,
  "title"
> & {
  title: string
  description?: ReactNode
  actions?: ReactNode
  backHref?: Route<T>
  backLabel?: string
}

export function DashboardPageHeader<T extends string>({
  title,
  description,
  actions,
  backHref,
  backLabel = "Go back",
  className,
  ...props
}: DashboardPageHeaderProps<T>) {
  return (
    <header
      {...props}
      className={cn(
        "flex flex-wrap items-center justify-between gap-4",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {backHref && <BackLink href={backHref} aria-label={backLabel} />}
        <div className="min-w-0">
          <h1 className="text-body-xl font-semibold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </header>
  )
}
