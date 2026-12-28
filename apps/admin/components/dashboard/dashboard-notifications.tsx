"use client"

import { useNotifications } from "@vaad/ui/components/notification"
import { NotificationPage } from "@vaad/ui/components/notification"

export const notificationFilters = [
  { value: "booking", label: "Bookings" },
  { value: "payment", label: "Payments" },
  { value: "campaign", label: "Campaigns" },
  { value: "board", label: "Boards" },
  { value: "service", label: "Services" },
]

export function NotificationsPage() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPage
      items={items}
      unreadCount={unreadCount}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      filters={notificationFilters}
    />
  )
}
