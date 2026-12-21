export type BoardStatus = "available" | "reserved" | "live" | "unavailable"
export type BoardAvailability = "available" | "unavailable"
export type BoardApprovalStatus = "Pending" | "Approved" | "Declined"

/** Fields shared by board detail responses across audiences. */
export type BoardCore = {
  _id: string
  partnerId: string
  productType: string
  mediaType: string
  locationAddress: string
  city: string
  state: string
  price: number
  width: number
  height: number
  dimension: string
  status: BoardStatus
  approvalStatus: BoardApprovalStatus
  availableDate: string
  photos: string[]
}
