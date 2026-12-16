"use client"

import { useSession } from "@vaad/auth/client"
import { DashboardHeader } from "@vaad/ui/components/dashboard-header"
import { DashboardNavigation } from "@vaad/ui/components/dashboard-navigation"
import { DashboardShell } from "@vaad/ui/components/dashboard-shell"
import { DashboardSidebar } from "@vaad/ui/components/dashboard-sidebar"
import { DropdownMenuItem } from "@vaad/ui/components/dropdown-menu"
import {
  NotificationProvider,
  useNotifications,
} from "@vaad/ui/components/notification-provider"
import { NotificationPopover } from "@vaad/ui/components/notification-views"
import { Separator } from "@vaad/ui/components/separator"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { SettingsIcon } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { adminNavigation } from "@/constants/navigation"
import { initialNotifications } from "@/constants/notification-preview"

import { renderNotificationAction } from "./dashboard-notifications"

export function AdminDashboard({
  children,
  defaultOpen,
}: {
  children: ReactNode
  defaultOpen: boolean
}) {
  const { data: session } = useSession()
  const name = session?.user?.name || "Account"

  return (
    <NotificationProvider initialItems={initialNotifications}>
      <DashboardShell
        defaultOpen={defaultOpen}
        sidebar={
          <DashboardSidebar
            homeHref="/"
            footer={
              <DashboardNavigation
                label="Workspace settings"
                items={adminNavigation.footer}
              />
            }
          >
            <DashboardNavigation items={adminNavigation.main} />
          </DashboardSidebar>
        }
      >
        <DashboardHeader
          actions={
            <>
              <DashboardNotifications />
              <Separator orientation="vertical" tone="subtle" size="compact" />
              <UserDropdown
                name={name}
                email={session?.user?.email}
                image={session?.user?.image}
              >
                <DropdownMenuItem render={<Link href="/settings" />}>
                  <SettingsIcon aria-hidden="true" />
                  Settings
                </DropdownMenuItem>
              </UserDropdown>
            </>
          }
        />
        <div
          id="dashboard-content"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col gap-6 p-4 outline-none md:p-6"
        >
          {children}
        </div>
      </DashboardShell>
    </NotificationProvider>
  )
}

function DashboardNotifications() {
  const { items, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPopover
      items={items}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      renderAction={renderNotificationAction}
      viewAllHref="/notifications"
    />
  )
}
