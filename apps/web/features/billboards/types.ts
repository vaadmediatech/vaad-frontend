import type { PublicBoard } from "@vaad/billboards"
import type { Route } from "next"
import type { ReactNode } from "react"

export type BoardAvailabilityData = Pick<PublicBoard, "status"> &
  Partial<Pick<PublicBoard, "availableInDays">>

export type BoardAvailabilityProps = {
  board: BoardAvailabilityData
}

export type BoardFavoriteProps = {
  id: string
  favorite?: boolean
}

export type BoardActionButtonProps = {
  status: PublicBoard["status"]
  path?: Route
}

export type BoardCardVariant = "grid" | "list" | "watchlist"

export type WatchlistBoardCardData = Pick<
  PublicBoard,
  "_id" | "mediaType" | "productType" | "city" | "state" | "price" | "status"
> &
  Partial<
    Pick<
      PublicBoard,
      | "locationAddress"
      | "photos"
      | "currentPrice"
      | "bookable"
      | "availableInDays"
      | "favorite"
    >
  >

export type ExistingBoardCardProps = {
  board: PublicBoard
  variant?: "grid" | "list"
  action?: ReactNode
}

export type WatchlistBoardCardVariantProps = {
  board: WatchlistBoardCardData
  variant: "watchlist"
  action?: ReactNode
}

export type WatchlistBoardCardProps = {
  board: WatchlistBoardCardData
  action?: ReactNode
}

export type BoardCardProps =
  ExistingBoardCardProps | WatchlistBoardCardVariantProps
