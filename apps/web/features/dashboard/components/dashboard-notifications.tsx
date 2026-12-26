"use client"

import {
  NotificationPage,
  NotificationPopover,
  useNotifications,
} from "@vaad/ui/components/notification"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

export function DashboardNotifications() {
  const { items, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPopover
      items={items}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      viewAllHref={dashboardRoutes.notifications}
    />
  )
}

export function DashboardNotificationsPage() {
  const { items, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPage
      items={items}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  )
}
