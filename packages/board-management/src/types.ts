import type {
  BoardAvailability,
  BoardCore,
  PaginationParams,
} from "@vaad/types"
export type Board = Omit<BoardCore, "approvalStatus"> & {
  approvalStatus: BoardCore["approvalStatus"] | "Changes Requested"
  reviewNote?: string | null
  reviewedAt?: string | null
  format?: string
  illumination?: string
  description?: string
  discountId?: string | null
  landmark: string
}

export type BoardParams = PaginationParams & {
  locationAddress?: string
  mediaTypes?: string[]
  availability?: BoardAvailability[]
}
