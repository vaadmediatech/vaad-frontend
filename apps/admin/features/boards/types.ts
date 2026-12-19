import type { PaginationParams } from "@vaad/types"

export type BoardMetric = {
  count: number
  lastWeekCount: number
  changePercent: number | null
}

export type BoardStats = Record<
  "total" | "available" | "reserved" | "live",
  BoardMetric
>

export type BoardApprovalStatus = "Pending" | "Approved" | "Declined"
export type BoardAvailability = "available" | "unavailable"
export type BoardStatus = "available" | "reserved" | "live" | "unavailable"

export type Board = {
  _id: string
  partnerId: string
  productType: string
  mediaType: string
  format?: string
  illumination?: string
  description?: string
  discountId?: string | null
  locationAddress: string
  city: string
  state: string
  landmark: string
  price: number
  width: number
  height: number
  dimension: string
  status: string
  approvalStatus: BoardApprovalStatus
  availableDate: string
  photos: string[]
}

export type BoardParams = PaginationParams & {
  locationAddress?: string
  mediaTypes?: string[]
  availability?: BoardAvailability[]
}

export type BoardAssets = {
  mediaAndProductsTypes: Record<string, string[]>
  landmarks: string[]
  statesAndCites: Record<string, string[]>
  format: string[]
  illumination: string[]
}

export type DiscountOption = { _id: string; name: string; status: string }

export type Discount = DiscountOption & {
  type: "PERCENTAGE" | "FIXED"
  value: number
  startsAt: string
  endsAt: string
  durationDays: number
  appliesToAllBoards: boolean
  targets: { mediaType: string; productType: string }[]
  createdAt: string
  updatedAt: string
}

export type DiscountStatusFilter = "ACTIVE" | "INACTIVE" | "EXPIRED"
export type DiscountParams = PaginationParams & {
  search?: string
  status?: DiscountStatusFilter
}
export type DiscountStats = Record<"total" | "active" | "expired", BoardMetric>
export type DiscountBoard = Pick<
  Board,
  "_id" | "productType" | "mediaType" | "locationAddress" | "city" | "state"
> & { updatedAt: string }
