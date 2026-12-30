"use client"

import { useSession } from "@vaad/auth/client"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { NotificationPage } from "@vaad/ui/components/notification"
import { SectionError } from "@vaad/ui/components/section-error"
import { useState } from "react"

import { useAdminNotificationActions } from "@/features/notifications/hooks/mutations/use-admin-notification-actions"
import { useAdminNotifications } from "@/features/notifications/hooks/queries/use-admin-notifications"
import { mapAdminNotification } from "@/features/notifications/lib/map-notification"

export const notificationFilters = [
  { value: "booking", label: "Bookings" },
  { value: "payment", label: "Payments" },
  { value: "campaign", label: "Campaigns" },
  { value: "board", label: "Boards" },
  { value: "service", label: "Services" },
]

export function NotificationsPage() {
  const { status } = useSession()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const notifications = useAdminNotifications(
    status === "authenticated",
    page,
    pageSize
  )
  const actions = useAdminNotificationActions()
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
      items={notifications.list.data.foundItems.map(mapAdminNotification)}
      unreadCount={unreadCount}
      onMarkRead={actions.markRead}
      onMarkAllRead={actions.markAllRead}
      filters={notificationFilters}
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
