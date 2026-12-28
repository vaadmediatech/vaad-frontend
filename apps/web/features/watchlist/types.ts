import type { PublicBoard } from "@vaad/billboards"

export type WatchlistAvailabilityFilter = "all" | "available" | "unavailable"

export type WatchlistQueryOptions = {
  search: string
  availability: WatchlistAvailabilityFilter
}

export type WatchlistStats = {
  totalSaved: number
  available: number
  unavailable: number
  boardTypes: string[]
}

export type WatchlistPageContentProps = {
  userId: string
}

export type WatchlistStatProps = {
  label: string
  value: number
}

export type BookBillboardActionProps = {
  board: WatchedBillboard
}

/** Billboard fields returned with each customer watchlist entry. */
export type WatchedBillboard = Pick<
  PublicBoard,
  | "_id"
  | "mediaType"
  | "productType"
  | "locationAddress"
  | "city"
  | "state"
  | "price"
  | "status"
> &
  Partial<
    Pick<
      PublicBoard,
      "currentPrice" | "photos" | "availableInDays" | "bookable"
    >
  >

/** A customer watchlist row; deleted boards may have no billboard payload. */
export type WatchedBoard = {
  watchedAt: string
  billboard: WatchedBillboard | null
}

export type WatchlistBoardState = {
  billboardId: string
  watching: boolean
  watchedAt: string | null
}
