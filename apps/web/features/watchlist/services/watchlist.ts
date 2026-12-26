import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type { WatchedBoard, WatchlistBoardState } from "../types"
import { watchlistEndpoints } from "./endpoints"

export async function getWatchlist(page: number, limit = 10) {
  const { data } = await apiClient.get<PaginatedResponse<WatchedBoard>>(
    watchlistEndpoints.list,
    { params: { page, limit } }
  )
  return data
}

export async function getWatchlistState(billboardId: string) {
  const { data } = await apiClient.get<WatchlistBoardState>(
    watchlistEndpoints.state(billboardId)
  )
  return data
}

export async function removeFromWatchlist(billboardId: string) {
  await apiClient.delete(watchlistEndpoints.board(billboardId))
}

export async function setWatchlistState(
  billboardId: string,
  watching: boolean
) {
  const endpoint = watchlistEndpoints.board(billboardId)
  if (watching) {
    await apiClient.post(endpoint)
    return true
  }

  await apiClient.delete(endpoint)
  return false
}
