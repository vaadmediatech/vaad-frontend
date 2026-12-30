import { formatDateTime } from "@vaad/lib"
import type { NotificationData } from "@vaad/ui/components/notification"
import type { Route } from "next"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

import type { CustomerNotificationItem } from "../types"

export type CustomerNotificationViewData = NotificationData &
  Pick<CustomerNotificationItem, "entityId" | "entityType" | "type">

export function mapCustomerNotification(
  item: CustomerNotificationItem
): CustomerNotificationViewData {
  const destination = getNotificationDestination(item)

  return {
    id: item.notificationId,
    title: item.title,
    description: item.message,
    timestamp: formatDateTime(item.createdAt),
    unread: !item.read,
    category: item.category.toLowerCase(),
    action: destination
      ? { href: destination.href, label: destination.label }
      : undefined,
    entityId: item.entityId,
    entityType: item.entityType,
    type: item.type,
  }
}

function getNotificationDestination(
  item: CustomerNotificationItem
): { href: Route; label: string } | null {
  const entityType = item.entityType.replace(/[^a-z]/gi, "").toUpperCase()

  if (item.entityId && entityType === "ORDER" && item.action === "PAY") {
    return {
      href: `/checkout/orders/${encodeURIComponent(item.entityId)}` as Route,
      label: "Pay now",
    }
  }

  if (item.entityId && entityType === "ORDER" && item.action === "VIEW_ORDER") {
    return {
      href: `/dashboard/bookings/${encodeURIComponent(item.entityId)}` as Route,
      label: "View booking",
    }
  }

  if (item.action === "VIEW_CAMPAIGN" || item.action === "RENEW") {
    return { href: dashboardRoutes.bookings, label: "View bookings" }
  }

  if (item.action === "VIEW_REFERRALS") {
    return { href: dashboardRoutes.home, label: "View dashboard" }
  }

  if (item.category === "PAYMENTS") {
    return { href: dashboardRoutes.transactions, label: "View transactions" }
  }

  return { href: dashboardRoutes.bookings, label: "View bookings" }
}
