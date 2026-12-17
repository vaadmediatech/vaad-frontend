"use client"

import type { ComponentProps, ReactNode } from "react"

import { SidebarInset, SidebarProvider } from "./sidebar"

export type DashboardShellProps = Omit<
  ComponentProps<typeof SidebarProvider>,
  "children"
> & {
  sidebar: ReactNode
  children: ReactNode
}

/** Shares dashboard layout and sidebar state while each app supplies its own navigation and content. */
export function DashboardShell({
  sidebar,
  children,
  ...props
}: DashboardShellProps) {
  return (
    <SidebarProvider data-dashboard-shell="" {...props}>
      <a
        href="#dashboard-content"
        className="sr-only z-50 rounded-md bg-background p-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      {sidebar}
      <SidebarInset className="max-w-full min-w-0 bg-surface-400">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
