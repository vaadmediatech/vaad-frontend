import type {
  BookingSchedule,
  BookingStatus,
  DeploymentStatus,
  MetricComparison,
  PaginationParams,
} from "@vaad/types"

import type { AdminDateRangeFilter } from "@/types/filters"
import type { CustomerPeriod, CustomerStatus } from "@/types/status"

export type CustomerRow = {
  customerId: string
  name: string | null
  email: string
  phoneNumber: string | null
  totalBookings: number
  dateJoined: string
  status: CustomerStatus
}

export type CustomerFilters = AdminDateRangeFilter & {
  search?: string
  status?: CustomerStatus
}

export type CustomerParams = PaginationParams & CustomerFilters

export type CustomerStats = Record<
  "totalCustomers" | "activeCustomers" | "inactiveCustomers" | "newThisMonth",
  MetricComparison
>

export type CustomerSignups = {
  period: CustomerPeriod
  timezone: string
  from: string
  to: string
  total: number
  points: { date: string; count: number }[]
}

export type CustomerDetails = CustomerRow & {
  totalSpend: number
  activeCampaigns: number
  deactivation: {
    reason: string
    reasonLabel: string
    note: string | null
    at: string
  } | null
  deletedAt: string | null
  lastNudgedAt: string | null
}

export type CustomerBooking = BookingSchedule & {
  orderId: string
  billboard: { id: string; name: string; location: string } | null
  amount: number
  bookingStatus: BookingStatus
  deploymentStatus: DeploymentStatus | null
}

export type CustomerPayment = {
  transactionId: string
  reference: string
  paymentReference: string
  orderId: string
  amount: number
  method: string | null
  status: string
  refundStatus: string | null
  refundedAmount: number
  date: string
}

export type UpdateCustomerInput = {
  fullName?: string
  phoneNumber?: string
}

export type CustomerDeactivationReason = {
  value: string
  label: string
  needsNote: boolean
}

export type DeactivateCustomerInput = {
  reason: string
  note?: string
}

export type { CustomerPeriod, CustomerStatus } from "@/types/status"
