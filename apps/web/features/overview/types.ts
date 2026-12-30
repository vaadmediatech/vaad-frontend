import type { PaginatedResponse } from "@vaad/types"

export type CustomerDashboardStats = {
  totalBookings: number
  activeCampaigns: number
  pendingConfirmation: number
  completed: number
}

export type OutstandingPayment = {
  orderId: string
  bookingRef: string
  invoiceNumber: string
  amount: number
  bookingCount: number
  dueAt: string | null
  expiresInHours: number | null
  otherOutstanding: number
}

export type CustomerCampaignStage = {
  label: string
  status: string
  state: string
  date: string | null
}

export type CustomerActiveCampaign = {
  bookingId: string
  reference: string
  orderId: string
  billboardId: string
  name: string
  mediaType: string
  location: string
  startDate: string
  endDate: string
  deploymentStatus: string
  deploymentLabel: string
  progress: { step: number; total: number }
  stages: CustomerCampaignStage[]
}

export type CustomerActiveCampaignList =
  PaginatedResponse<CustomerActiveCampaign>

export type CustomerDashboardActivity = {
  notificationId: string
  type: string
  category: "BOOKINGS" | "PAYMENTS" | "CAMPAIGNS" | "REFERRALS" | string
  title: string
  message: string
  action: string
  entityType: string
  entityId: string
  createdAt: string
}

export type CustomerDashboardActivityList =
  PaginatedResponse<CustomerDashboardActivity>

export type CustomerUpcomingExpiration = {
  bookingId: string
  reference: string
  billboardId: string
  name: string
  mediaType: string
  location: string
  endDate: string
  expiresInDays: number
  renewal: {
    billboardId: string
    startDate: string
    durationInMonths: number
  }
  otherExpiring: number
}
