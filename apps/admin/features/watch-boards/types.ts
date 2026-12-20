import type { MetricComparison, PaginationParams } from "@vaad/types"

export type WatchBoard = {
  billboardId: string
  name: string | null
  location: string | null
}

export type WatchBoardRow = {
  customerId: string
  customerName: string | null
  email: string
  billboards: WatchBoard[]
  billboardsLabel: string
  location: string | null
  watchedOn: string
  boardCount: number
}

export type WatchBoardStats = Record<
  "totalWatches" | "boardsWatched" | "availableBoards",
  MetricComparison
>

export type WatchBoardFilterOptions = {
  billboards: (WatchBoard & { name: string })[]
  locations: { state: string; city: string | null; label: string }[]
}

export type WatchBoardParams = PaginationParams & {
  search?: string
  billboardId?: string
  state?: string
  city?: string
  from?: string
  to?: string
}

export type WatchedBoard = {
  billboardId: string
  name: string | null
  location: string | null
  type: string | null
  mediaType: string | null
  watchedAt: string
  lastViewedAt: string
  viewCount: number
  available: boolean
}

export type WatchBoardDetails = {
  customerId: string
  intent: {
    level: string
    title: string
    message: string
    boards: number
  } | null
  customer: {
    customerId: string
    name: string | null
    email: string
    phoneNumber: string | null
    status: string
  }
  watchInfo: {
    totalBoardsWatching: number
    firstWatched: string
    lastActivity: string
  }
  lastNudgedAt: string | null
  canNudge: boolean
}
