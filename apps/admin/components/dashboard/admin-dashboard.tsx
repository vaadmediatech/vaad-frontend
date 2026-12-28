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
import { type ReactNode, useMemo } from "react"

import { adminNavigation, adminRoutes } from "@/constants/navigation"
import { AdminCommandPalette } from "@/features/command-palette/admin-command-palette"
import { useAdminNotificationActions } from "@/features/notifications/hooks/mutations/use-admin-notification-actions"
import { useAdminNotifications } from "@/features/notifications/hooks/queries/use-admin-notifications"
import { mapAdminNotification } from "@/features/notifications/lib/map-notification"
import { PermissionProvider } from "@/features/permission/components/permission-provider"
import { PermissionRouteBoundary } from "@/features/permission/components/permission-route-boundary"
import { permissionSections } from "@/features/permission/constants/sections"
import { createPermissionChecker } from "@/features/permission/lib/create-permission-checker"
import { filterNavigationByPermission } from "@/features/permission/utils/filter-navigation"
import { useAdminProfile } from "@/features/settings/profile/hooks/queries/use-admin-profile"

export function AdminDashboard({
  children,
  defaultOpen,
}: {
  children: ReactNode
  defaultOpen: boolean
}) {
  const { data: session, status } = useSession()
  const notifications = useAdminNotifications(status === "authenticated")
  const notificationActions = useAdminNotificationActions()
  const notificationItems = useMemo(
    () => notifications.list.data?.foundItems.map(mapAdminNotification) ?? [],
    [notifications.list.data?.foundItems]
  )
  const unreadCount =
    notifications.unreadCount.data?.unreadCount ??
    notifications.list.data?.unreadCount ??
    0
  const profile = useAdminProfile(status === "authenticated")
  const { logout, isPending } = useLogout({ loginHref: "/auth/login" })
  const permission = useMemo(
    () => createPermissionChecker(profile.data),
    [profile.data]
  )
  const navigationProfileUnavailable = profile.isPending || profile.isError
  const mainNavigation = navigationProfileUnavailable
    ? adminNavigation.main
    : filterNavigationByPermission(adminNavigation.main, permission.can)
  const footerNavigation = navigationProfileUnavailable
    ? adminNavigation.footer
    : filterNavigationByPermission(adminNavigation.footer, permission.can)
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
        <PermissionProvider
          profile={profile.data}
          isPending={profile.isPending}
          isError={profile.isError}
          refetch={profile.refetch}
        >
          <NotificationProvider
            items={notificationItems}
            unreadCount={unreadCount}
            onMarkRead={notificationActions.markRead}
            onMarkAllRead={notificationActions.markAllRead}
          >
            <DashboardShell
              defaultOpen={defaultOpen}
              sidebar={
                <DashboardSidebar
                  homeHref="/"
                  footer={
                    <DashboardNavigation
                      label="Workspace settings"
                      items={footerNavigation}
                    />
                  }
                >
                  <DashboardNavigation items={mainNavigation} />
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
                      {permission.can({
                        section: permissionSections.settings,
                        access: "VIEW",
                      }) && (
                        <DropdownMenuItem
                          render={<Link href={adminRoutes.settings} />}
                        >
                          <SettingsIcon aria-hidden="true" />
                          Settings
                        </DropdownMenuItem>
                      )}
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
              <DashboardContent>
                <PermissionRouteBoundary>{children}</PermissionRouteBoundary>
              </DashboardContent>
            </DashboardShell>
          </NotificationProvider>
        </PermissionProvider>
      </SessionGate>
    </>
  )
}

function DashboardNotifications() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPopover
      items={items}
      unreadCount={unreadCount}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      viewAllHref="/notifications"
    />
  )
}
