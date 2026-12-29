import type { PaginatedResponse } from "@vaad/types"

export type CustomerBookingStatus =
  "PENDING" | "CHECKING" | "RESERVED" | "CONFIRMED" | "CANCELLED"

export type CustomerPaymentStatus = "PAID" | "AWAITING_PAYMENT" | "REFUNDED"

export type CustomerCampaignStatus =
  "NOT_LIVE" | "LIVE" | "MONITORING" | "COMPLETED" | "CANCELLED"

export type CustomerDeploymentStatus =
  | "AWAITING_DEPLOYMENT"
  | "DISPATCH_TO_SITE"
  | "INSTALLATION_ONGOING"
  | "LIVE"
  | "MONITORING"
  | "COMPLETED"

export type CustomerBookingParams = {
  page: number
  limit: number
  search?: string
  status?: CustomerBookingStatus
  paymentStatus?: CustomerPaymentStatus
  mediaType?: string
  from?: string
  to?: string
}

export type CustomerBookingStats = {
  totalBookings: number
  pendingConfirmation: number
  confirmed: number
  cancelled: number
}

export type CustomerBookingRow = {
  bookingId: string
  reference: string
  productName: string
  mediaType: string
  size: string
  location: string
  brandName: string
  amount: number
  startDate: string
  endDate: string
  expiresInDays: number | null
  paymentStatus: CustomerPaymentStatus
  bookingStatus: CustomerBookingStatus
  campaignStatus: CustomerCampaignStatus
  createdAt: string
}

export type CustomerBookingDetails = {
  bookingId: string
  reference: string
  bookingStatus: CustomerBookingStatus
  paymentStatus: CustomerPaymentStatus
  requestedAt: string
  renewal: boolean
  campaign: {
    status: CustomerCampaignStatus
    label: string
    deploymentStatus: CustomerDeploymentStatus | null
    deploymentLabel: string | null
    startDate: string
    endDate: string
    durationInMonths: number
    expiresInDays: number | null
    liveAt: string | null
    endedAt: string | null
  }
  cancellation: {
    cancelledAt: string
    cancelledBy: string
    reason: string
    reasonLabel: string
    note: string | null
  } | null
  brand: {
    brandName: string
    industry: string
    campaignObjective: string
    additionalInfo: string | null
    artworks: Array<{
      url: string
      name: string
      size: number
      contentType: string
    }>
  }
  billboard: {
    billboardId: string
    productName: string
    mediaType: string
    size: string
    location: string
    address: string
    photos: string[]
  }
  payment: {
    orderId: string
    invoiceNumber: string
    bookingAmount: number
    subtotal: number
    discount: number
    serviceFee: number
    vatRate: number
    vat: number
    totalAmount: number
    refundedAmount: number
    status: CustomerPaymentStatus
    method: string | null
    transactionId: string | null
    paidAt: string | null
  } | null
  actions: {
    canTrack: boolean
    canViewReport: boolean
    canRenew: boolean
    canViewBoard: boolean
    canCancel: boolean
    canPay: boolean
  }
  renewWith: {
    billboardId: string
    startDate: string
    durationInMonths: number
  } | null
}

export type CustomerCampaignTracker = {
  bookingId: string
  reference: string
  available: boolean
  campaignStatus: CustomerCampaignStatus
  campaignLabel: string
  canViewReport: boolean
  canRenew: boolean
  renewWith: CustomerBookingDetails["renewWith"]
  deploymentStatus: CustomerDeploymentStatus | null
  deploymentLabel: string | null
  progress: { step: number; total: number } | null
  stages: Array<{
    status: CustomerDeploymentStatus
    label: string
    state: "COMPLETED" | "CURRENT" | "UPCOMING"
    date: string | null
    expectedDate: string | null
  }>
}

export type CustomerCampaignReport = {
  bookingId: string
  reference: string
  bookingStatus: CustomerBookingStatus
  campaignStatus: CustomerCampaignStatus
  campaignLabel: string
  available: boolean
  campaign: {
    bookingPeriod: { startDate: string; endDate: string }
    bookingDate: string
    deploymentStatus: CustomerDeploymentStatus | null
    deploymentLabel: string | null
    billboardId: string
    boardType: string
    boardLocation: string
  }
  images: Array<{
    url: string
    downloadUrl: string
    label: string
    caption: string
    note: string | null
    createdAt: string
  }>
}

export type CustomerCancellationReason =
  "CHANGED_PLANS" | "TIMELINE_CHANGED" | "LOCATION_NOT_NEEDED" | "CUSTOM"

export type CustomerCancellationReasonOption = {
  value: CustomerCancellationReason
  label: string
  needsNote: boolean
}

export type CustomerCancelBookingInput = {
  reason: CustomerCancellationReason
  note?: string
}

export type CustomerCancelBookingResponse = CustomerBookingDetails

export type CustomerRenewalEstimate = {
  bookingId: string
  reference: string
  board: {
    billboardId: string
    name: string
    mediaType: string
    size: string
    location: string
    photo: string
    pricePerMonth: number
  }
  currentEndDate: string
  expiresInDays: number | null
  renewal: {
    startDate: string
    endDate: string
    durationInMonths: number
  }
  estimate: {
    pricePerMonth: number
    durationInMonths: number
    subtotal: number
    serviceFee: number
    serviceFeePaidBy: string
    absorbedServiceFee: number
    vat: number
    total: number
  }
  pendingRenewal: {
    bookingId: string
    reference: string
    bookingStatus: CustomerBookingStatus
    startDate: string
    durationInMonths: number
    orderId: string
  } | null
  periodOptions: Array<{ value: number; label: string }>
  maxDurationInMonths: number
  canSubmit: boolean
}

export type CustomerRenewalRequest = { durationInMonths: number }

export type CustomerRenewalRequestResult = {
  orderId: string
  bookingRef: string
  bookingId: string
  reference: string
  bookingStatus: CustomerBookingStatus
  renewedFrom: string
  currentEndDate: string
  startDate: string
  endDate: string
  durationInMonths: number
  totalAmount: number
}

export type CustomerBookingsResponse = PaginatedResponse<CustomerBookingRow>
