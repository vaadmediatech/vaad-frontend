import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import { SidebarTrigger } from "../sidebar"

export type DashboardHeaderProps = ComponentProps<"header"> & {
  search?: ReactNode
  actions?: ReactNode
}

export function DashboardHeader({
  search,
  actions,
  children,
  className,
  ...props
}: DashboardHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        "sticky top-0 z-20 flex h-20 shrink-0 items-center gap-4 border-b border-sidebar-border bg-background px-4 md:px-6",
        className
      )}
    >
      <SidebarTrigger
        className="md:hidden md:group-has-[[data-state=collapsed]]/sidebar-wrapper:inline-flex"
        aria-label="Toggle navigation"
      />
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {search}
        {children}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-4">{actions}</div>
      )}
    </header>
  )
}
