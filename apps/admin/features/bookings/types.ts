import type {
  BookingPaymentStatus,
  BookingSchedule,
  BookingStatus,
  DeploymentStatus,
  MetricComparison,
  PaginationParams,
} from "@vaad/types"
import type { z } from "zod"

import type { BookingPeriod } from "@/types/status"

import type { campaignImageSchema } from "./schemas/campaign-image"

export type CampaignImageFormValues = z.infer<typeof campaignImageSchema>
export type CampaignDeploymentAction = "LIVE" | "COMPLETED"

export type CampaignImageDraft = {
  urls: CampaignImageFormValues["photos"]
  description: NonNullable<CampaignImageFormValues["description"]>
}

export type BookingTab = "new" | "renewed"

export type BookingRow = BookingSchedule & {
  customer: { id: string; name: string; email: string } | null
  mediaType: string
  productType: string
  size: string
  expiresInDays: number | null
  amount: number
  paymentStatus: BookingPaymentStatus
  bookingStatus: BookingStatus
  deploymentStatus: DeploymentStatus | null
  renewal: boolean
  createdAt: string
}

export type BookingParams = PaginationParams & {
  tab?: BookingTab
  search?: string
  status?: BookingStatus
  paymentStatus?: BookingPaymentStatus
  mediaType?: string
  from?: string
  to?: string
}

export type BookingStats = Record<
  "totalBookings" | "pendingBookings" | "liveCampaigns" | "totalRevenue",
  MetricComparison
>
export type BookingChart = {
  period: BookingPeriod
  timezone: string
  from: string
  to: string
  total: number
  points: { date: string; count: number }[]
}

export type BookingDetails = Omit<
  BookingRow,
  "mediaType" | "productType" | "size" | "paymentStatus" | "amount"
> & {
  customer:
    (NonNullable<BookingRow["customer"]> & { phoneNumber?: string }) | null
  durationInMonths: number
  pricePerMonth: number
  amount: number
  board: {
    id: string
    mediaType: string
    productType: string
    size: string
    location: string
    city?: string
    partnerId?: string
    photos: string[]
  } | null
  order: {
    reference: string
    brandName: string
    paymentStatus: BookingPaymentStatus
    totalAmount: number
    industry?: string
    campaignObjective?: string
    additionalInfo?: string | null
    documents?: string[]
    paymentType?: string
    subtotal?: number
    serviceFee?: number
    vat?: number
  } | null
}

export type CampaignReportImage = {
  id: string
  url: string
  note: string | null
  label: string
  source: "ADMIN" | "MEDIA_PARTNER"
  createdAt: string
}

export type CampaignReport = {
  bookingId: string
  reference: string
  bookingStatus: string
  campaign: {
    bookingPeriod: { startDate: string; endDate: string }
    bookingDate: string
    campaignStatus: DeploymentStatus | null
    boardId: string
    boardType: string
    boardLocation: string
    partnerId: string
  }
  nextAction: "GO_LIVE" | "COMPLETE" | null
  canGoLive: boolean
  images: CampaignReportImage[]
  partnerImages: CampaignReportImage[]
}

export type { BookingPeriod } from "@/types/status"
export type {
  BookingStatus,
  BookingPaymentStatus as PaymentStatus,
} from "@vaad/types"
