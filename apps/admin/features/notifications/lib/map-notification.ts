import { formatDateTime } from "@vaad/lib"
import type { NotificationData } from "@vaad/ui/components/notification"

import { adminRoutes } from "@/constants/navigation"

import type { AdminNotificationItem } from "../types"

export type AdminNotificationViewData = NotificationData &
  Pick<AdminNotificationItem, "entityId" | "entityType" | "section" | "type">

export function mapAdminNotification(
  item: AdminNotificationItem
): AdminNotificationViewData {
  const destination = getNotificationDestination(item)

  return {
    id: item.notificationId,
    title: item.title,
    description: [item.message, item.subMessage].filter(Boolean).join(" · "),
    timestamp: formatDateTime(item.createdAt),
    unread: !item.read,
    category: sectionCategory[item.section],
    action: destination
      ? { href: destination.href, label: destination.label }
      : undefined,
    entityId: item.entityId,
    entityType: item.entityType,
    section: item.section,
    type: item.type,
  }
}

function getNotificationDestination(
  item: AdminNotificationItem
): {
  href: NonNullable<NotificationData["action"]>["href"]
  label: string
} | null {
  const id = item.entityId
  const entityType = item.entityType?.replace(/[^a-z]/gi, "").toUpperCase()

  if (id) {
    switch (entityType) {
      case "SERVICEREQUEST":
        return {
          href: adminRoutes.serviceRequestDetails(id),
          label: "View request",
        }
      case "ORDER":
      case "BOOKING":
        return { href: adminRoutes.bookingDetails(id), label: "View booking" }
      case "BILLBOARD":
      case "BOARD":
        return { href: adminRoutes.boardDetails(id), label: "View board" }
      case "MEDIAPARTNER":
        return {
          href: adminRoutes.mediaPartnerDetails(id),
          label: "View partner",
        }
      case "USER":
      case "CUSTOMER":
        return { href: adminRoutes.customerDetails(id), label: "View customer" }
      case "TRANSACTION":
      case "PAYMENT":
        return {
          href: adminRoutes.transactionDetails(id),
          label: "View transaction",
        }
      case "EXPENSE":
        return { href: adminRoutes.expenseDetails(id), label: "View expense" }
      case "DISCOUNT":
        return { href: adminRoutes.discountDetails(id), label: "View discount" }
      case "WATCHBOARD":
        return { href: adminRoutes.watchBoardDetails(id), label: "View watch" }
    }
  }

  const hrefBySection: Partial<
    Record<
      AdminNotificationItem["section"],
      NonNullable<NotificationData["action"]>["href"]
    >
  > = {
    BOARDS: adminRoutes.boards,
    BOOKINGS_ORDERS: adminRoutes.bookings,
    TRANSACTIONS: adminRoutes.revenue,
    MEDIA_PARTNERS: adminRoutes.mediaPartners,
    CUSTOMERS: adminRoutes.customers,
    WATCH_BOARD: adminRoutes.watchBillboard,
    SERVICES: adminRoutes.services,
    SUBSCRIPTIONS: adminRoutes.subscriptions,
    REFERRALS: adminRoutes.referrals,
    SETTINGS: adminRoutes.settings,
    DASHBOARD: "/",
  }
  const href = hrefBySection[item.section]
  return href ? { href, label: "View details" } : null
}

const sectionCategory: Partial<
  Record<AdminNotificationItem["section"], string>
> = {
  BOOKINGS_ORDERS: "booking",
  TRANSACTIONS: "payment",
  DASHBOARD: "campaign",
  BOARDS: "board",
  WATCH_BOARD: "board",
  SERVICES: "service",
}
