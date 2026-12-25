"use client"

import {
  LogoutButton,
  LogoutProgress,
  SessionGate,
  useLogout,
  useSession,
} from "@vaad/auth/client"
import {
  DashboardContent,
  DashboardHeader,
  DashboardNavigation,
  DashboardShell,
  DashboardSidebar,
} from "@vaad/ui/components/dashboard"
import { DropdownMenuItem } from "@vaad/ui/components/dropdown-menu"
import {
  NotificationProvider,
  useNotifications,
} from "@vaad/ui/components/notification"
import { NotificationPopover } from "@vaad/ui/components/notification"
import { Separator } from "@vaad/ui/components/separator"
import { UserDropdown } from "@vaad/ui/components/user-dropdown"
import { SettingsIcon } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { adminNavigation, adminRoutes } from "@/constants/navigation"
import { initialNotifications } from "@/constants/notification-preview"
import { AdminCommandPalette } from "@/features/command-palette/admin-command-palette"
import { useAdminProfile } from "@/features/settings/profile/hooks/queries/use-admin-profile"

import { renderNotificationAction } from "./dashboard-notifications"

export function AdminDashboard({
  children,
  defaultOpen,
}: {
  children: ReactNode
  defaultOpen: boolean
}) {
  const { data: session, status } = useSession()
  const profile = useAdminProfile(status === "authenticated")
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })
  const name = profile.data
    ? `${profile.data.firstName} ${profile.data.lastName}`.trim()
    : session?.user?.name || "Account"
  const image = profile.data
    ? (profile.data.avatar ?? profile.data.avatarUrl)
    : session?.user?.image

  return (
    <>
      <LogoutProgress active={isPending} />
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
              search={<AdminCommandPalette />}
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
                    image={image}
                  >
                    <DropdownMenuItem
                      render={<Link href={adminRoutes.settings} />}
                    >
                      <SettingsIcon aria-hidden="true" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      nativeButton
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
            <DashboardContent>{children}</DashboardContent>
          </DashboardShell>
        </NotificationProvider>
      </SessionGate>
    </>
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
