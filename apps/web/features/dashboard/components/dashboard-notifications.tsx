"use client"

import { useSession } from "@vaad/auth/client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import {
  NotificationPage,
  NotificationPopover,
  useNotifications,
} from "@vaad/ui/components/notification"
import { SectionError } from "@vaad/ui/components/section-error"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { useCustomerNotificationActions } from "@/features/dashboard/notifications/hooks/mutations/use-customer-notification-actions"
import { useCustomerNotifications } from "@/features/dashboard/notifications/hooks/queries/use-customer-notifications"
import { mapCustomerNotification } from "@/features/dashboard/notifications/lib/map-notification"

export function DashboardNotifications() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPopover
      items={items}
      unreadCount={unreadCount}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      viewAllHref={dashboardRoutes.notifications}
    />
  )
}

export function DashboardNotificationsPage() {
  const { status } = useSession()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const notifications = useCustomerNotifications(
    status === "authenticated",
    page,
    pageSize
  )
  const actions = useCustomerNotificationActions()
  const unreadCount = notifications.unreadCount.data?.unreadCount ?? 0

  if (notifications.list.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader title="Notifications & Updates" />
        <Loading
          variant="spinner"
          className="min-h-80"
          label="Loading notifications…"
        />
      </div>
    )

  if (notifications.list.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader title="Notifications & Updates" />
        <SectionError onRetry={() => void notifications.list.refetch()} />
      </div>
    )

  return (
    <NotificationPage
      items={notifications.list.data.foundItems.map(mapCustomerNotification)}
      unreadCount={unreadCount}
      onMarkRead={actions.markRead}
      onMarkAllRead={actions.markAllRead}
      pagination={{
        page: notifications.list.data.currentPage,
        pageSize: notifications.list.data.limit,
        total: notifications.list.data.count,
        onPageChange: setPage,
        onPageSizeChange: (nextPageSize) => {
          setPageSize(nextPageSize)
          setPage(1)
        },
      }}
    />
  )
}
