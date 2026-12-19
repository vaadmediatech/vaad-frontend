"use client"

import type { Route } from "next"
import type { ReactNode } from "react"

import { Logo } from "../logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from "../sidebar"

export type DashboardSidebarProps = {
  homeHref: Route
  children: ReactNode
  footer?: ReactNode
}

export function DashboardSidebar({
  homeHref,
  children,
  footer,
}: DashboardSidebarProps) {
  const { state, isMobile } = useSidebar()
  const collapsed = state === "collapsed" && !isMobile

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="h-20 shrink-0 justify-center px-5 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
          <Logo
            href={homeHref}
            variant={collapsed ? "icon" : "dark"}
            className="h-7"
          />
          {!collapsed && (
            <SidebarTrigger
              aria-label={isMobile ? "Close navigation" : "Collapse navigation"}
            />
          )}
        </div>
      </SidebarHeader>
      <SidebarContent className="group-data-[collapsible=icon]:overflow-y-auto">
        {children}
      </SidebarContent>
      {footer && (
        <SidebarFooter className="border-t border-sidebar-border px-0 py-3">
          {footer}
        </SidebarFooter>
      )}
    </Sidebar>
  )
}
