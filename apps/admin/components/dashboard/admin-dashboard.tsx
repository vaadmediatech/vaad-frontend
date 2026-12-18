"use client"

import {
  LogoutButton,
  LogoutProgress,
  SessionGate,
  useLogout,
  useSession,
} from "@vaad/auth/client"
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

import { adminNavigation, adminRoutes } from "@/constants/navigation"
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
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })
  const name = session?.user?.name || "Account"

  if (isPending)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LogoutProgress />
      </div>
    )

  return (
    <SessionGate
      audience="admins"
      loginHref="/auth/login"
      renewHref="/auth/renew"
    >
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
                <Separator
                  orientation="vertical"
                  tone="subtle"
                  size="compact"
                />
                <UserDropdown
                  name={name}
                  email={session?.user?.email}
                  image={session?.user?.image}
                >
                  <DropdownMenuItem
                    render={<Link href={adminRoutes.settings} />}
                  >
                    <SettingsIcon aria-hidden="true" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={
                      <LogoutButton
                        variant="ghost"
                        className="w-full justify-start"
                        onLogout={logout}
                        pending={isPending}
                      />
                    }
                  />
                </UserDropdown>
              </>
            }
          />
          <div
            id="dashboard-content"
            tabIndex={-1}
            className="flex w-full max-w-full min-w-0 flex-1 flex-col gap-6 p-4 outline-none md:p-6"
          >
            {children}
          </div>
        </DashboardShell>
      </NotificationProvider>
    </SessionGate>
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
