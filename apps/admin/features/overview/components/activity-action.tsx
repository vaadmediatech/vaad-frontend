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
    if (!id || entity !== "BOOKING") return adminRoutes.bookings
    if (activity.status === "LIVE" || activity.status === "COMPLETED")
      return adminRoutes.bookingCampaignReport(id)
    return `${adminRoutes.bookingDetails(id)}#campaign-deployment-tracker` as const
  }
  if (type.startsWith("CUSTOMER_"))
    return id && entity === "CUSTOMER"
      ? adminRoutes.customerDetails(id)
      : adminRoutes.customers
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
  if (type.startsWith("PARTNER_"))
    return id && entity === "MEDIAPARTNER"
      ? adminRoutes.mediaPartnerDetails(id)
      : adminRoutes.mediaPartners
  if (type === "ROLE_CREATED" || type === "ROLE_UPDATED")
    return adminRoutes.rolesPermissions
  if (type === "CHECKOUT_FEE_UPDATED") return adminRoutes.paymentCheckoutFees
  if (
    type === "BOOKING_COMMISSION_UPDATED" ||
    type === "REFERRAL_REWARD_UPDATED"
  )
    return adminRoutes.commissionConfiguration
  return null
}

export function ActivityAction({ activity }: { activity: Activity }) {
  const type = activity.type.toUpperCase()
  const isDeleted =
    type === "PARTNER_DELETED" ||
    type === "CUSTOMER_DELETED" ||
    type === "BOOKING_DELETED" ||
    type === "BILLBOARD_DELETED"
  if (isDeleted) {
    return (
      <span
        aria-label="Details unavailable because this record was deleted"
        className={buttonVariants({
          variant: "ghost",
          size: "icon-sm",
          className: "pointer-events-none opacity-50",
        })}
        aria-disabled="true"
      >
        <EyeIcon aria-hidden="true" />
      </span>
    )
  }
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
