import { buttonVariants } from "@vaad/ui/components/button"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { Activity } from "../types"

function activityHref(activity: Activity) {
  const type = activity.type.toUpperCase()
  const entity = activity.entityType?.toUpperCase()
  const id = activity.entityId

  if (type === "DEPLOYMENT_STATUS_CHANGED") {
    return id && (entity === "BOOKING" || entity === "ORDER")
      ? adminRoutes.bookingCampaignReport(id)
      : adminRoutes.bookings
  }
  if (type.startsWith("CUSTOMER_")) return adminRoutes.customers
  if (type.startsWith("BOOKING_") || activity.category === "BOOKINGS_ORDERS")
    return adminRoutes.bookings
  if (activity.category === "PAYMENT" || type.startsWith("PAYMENT_")) {
    return id && (entity === "TRANSACTION" || entity === "PAYMENT")
      ? adminRoutes.transactionDetails(id)
      : adminRoutes.revenue
  }
  if (activity.category === "BOARDS" || type.startsWith("BILLBOARD_"))
    return id && (entity === "BOARD" || entity === "BILLBOARD")
      ? adminRoutes.boardDetails(id)
      : adminRoutes.boards
  if (type.startsWith("PARTNER_")) return adminRoutes.mediaPartners
  return null
}

export function ActivityAction({ activity }: { activity: Activity }) {
  const href = activityHref(activity)
  if (!href) return null

  return (
    <Link
      href={href}
      className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
      aria-label={`View ${activity.title?.trim() || "activity"}`}
    >
      <EyeIcon aria-hidden="true" />
    </Link>
  )
}
