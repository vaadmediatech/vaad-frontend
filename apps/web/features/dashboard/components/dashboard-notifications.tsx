"use client"

import {
  NotificationPage,
  NotificationPopover,
  useNotifications,
} from "@vaad/ui/components/notification"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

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
  const { items, unreadCount, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPage
      items={items}
      unreadCount={unreadCount}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  )
}
