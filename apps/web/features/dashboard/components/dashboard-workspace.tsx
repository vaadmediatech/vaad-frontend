"use client"

import { SessionGate, useSession } from "@vaad/auth/client"
import {
  DashboardContent,
  DashboardHeader,
  DashboardNavigation,
  DashboardShell,
  DashboardSidebar,
} from "@vaad/ui/components/dashboard"
import { NotificationProvider } from "@vaad/ui/components/notification"
import { type ReactNode, useMemo } from "react"
import { Suspense } from "react"

import {
  dashboardNavigation,
  dashboardRoutes,
} from "@/constants/dashboard-navigation"
import { useCustomerNotificationActions } from "@/features/dashboard/notifications/hooks/mutations/use-customer-notification-actions"
import { useCustomerNotifications } from "@/features/dashboard/notifications/hooks/queries/use-customer-notifications"
import { mapCustomerNotification } from "@/features/dashboard/notifications/lib/map-notification"
import { customerOverviewQueryKeys } from "@/features/dashboard/overview/constants/queries"
import { PaymentReturnDialog } from "@/features/dashboard/payments/components/payment-return-dialog"
import { transactionQueryKeys } from "@/features/dashboard/transactions/constants/queries"

import { DashboardCommandPalette } from "./dashboard-command-palette"
import { DashboardNotifications } from "./dashboard-notifications"
import { AuthenticatedUserMenu } from "./user-menu"

export function DashboardWorkspace({
  children,
  defaultOpen,
}: {
  children: ReactNode
  defaultOpen: boolean
}) {
  const { status } = useSession()
  const notifications = useCustomerNotifications(status === "authenticated")
  const notificationActions = useCustomerNotificationActions()
  const notificationItems = useMemo(
    () =>
      notifications.list.data?.foundItems.map(mapCustomerNotification) ?? [],
    [notifications.list.data?.foundItems]
  )
  const unreadCount =
    notifications.unreadCount.data?.unreadCount ??
    notifications.list.data?.unreadCount ??
    0
  const paymentReturnQueryKeys = useMemo(
    () => [transactionQueryKeys.all, customerOverviewQueryKeys.all],
    []
  )

  return (
    <SessionGate
      audience="users"
      loginHref="/auth/login"
      renewHref="/auth/renew"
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
              homeHref={dashboardRoutes.home}
              footer={
                <DashboardNavigation
                  items={dashboardNavigation.footer}
                  label="Account navigation"
                />
              }
            >
              <DashboardNavigation items={dashboardNavigation.main} />
            </DashboardSidebar>
          }
        >
          <DashboardHeader
            search={<DashboardCommandPalette />}
            actions={
              <>
                <DashboardNotifications />
                <AuthenticatedUserMenu showLogoutProgress showProfileAvatar />
              </>
            }
          />
          <DashboardContent>{children}</DashboardContent>
        </DashboardShell>
        <Suspense fallback={null}>
          <PaymentReturnDialog queryKeysToInvalidate={paymentReturnQueryKeys} />
        </Suspense>
      </NotificationProvider>
    </SessionGate>
  )
}
