import type { MetricComparison, PaginationParams } from "@vaad/types"

export type OverviewSummary = Record<
  "totalBillboards" | "activeCampaigns" | "pendingBookings" | "revenue",
  MetricComparison
>

export type BookingOverview = {
  total: number
  confirmed: number
  pending: number
  other: number
}

export type AttentionItem = {
  type:
    "PENDING_BOOKINGS" | "PAYMENTS_AWAITING_VERIFICATION" | "BOARD_APPROVALS"
  count: number
}
export type OverviewAttention = { totalItems: number; items: AttentionItem[] }

export type DeploymentStatus =
  | "AWAITING_DEPLOYMENT"
  | "DISPATCH_TO_SITE"
  | "INSTALLATION_ONGOING"
  | "LIVE"
  | "COMPLETED"

export type CampaignDeployment = {
  bookingId: string
  reference: string
  campaignName: string
  location: string
  state: string
  deploymentStatus: DeploymentStatus
  progress: number
  updatedAt: string
}

export type ActivityCategory =
  "BOOKINGS_ORDERS" | "PAYMENT" | "BOARDS" | "OTHER"
export type Activity = {
  id: string
  type: string
  category: ActivityCategory
  title: string | null
  description: string | null
  subDescription: string | null
  status: string | null
  entityType: string
  entityId: string | null
  createdAt: string | null
}
export type ActivityParams = PaginationParams & {
  category?: ActivityCategory
  type?: string
  status?: string
  search?: string
  from?: string
  to?: string
}
