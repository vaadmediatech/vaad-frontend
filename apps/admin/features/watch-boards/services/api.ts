import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  WatchBoardDetails,
  WatchBoardFilterOptions,
  WatchBoardParams,
  WatchBoardRow,
  WatchBoardStats,
  WatchedBoard,
} from "../types"
import { watchBoardEndpoints } from "./endpoints/watch-board"

export async function getWatchBoards(params: WatchBoardParams) {
  return (
    await apiClient.get<PaginatedResponse<WatchBoardRow>>(
      watchBoardEndpoints.list,
      { params }
    )
  ).data
}

export async function getWatchBoardStats() {
  return (await apiClient.get<WatchBoardStats>(watchBoardEndpoints.stats)).data
}

export async function getWatchBoardFilters() {
  return (
    await apiClient.get<WatchBoardFilterOptions>(watchBoardEndpoints.filters)
  ).data
}

export async function getWatchBoardDetails(id: string) {
  return (
    await apiClient.get<WatchBoardDetails>(watchBoardEndpoints.detail(id))
  ).data
}

export async function getWatchedBoards(
  id: string,
  page: number,
  limit: number
) {
  return (
    await apiClient.get<PaginatedResponse<WatchedBoard>>(
      watchBoardEndpoints.boards(id),
      { params: { page, limit } }
    )
  ).data
}

export async function nudgeWatchCustomer(id: string) {
  return (
    await apiClient.post<{
      customerId: string
      nudged: boolean
      nudgedAt: string
    }>(watchBoardEndpoints.nudge(id))
  ).data
}

export async function deleteWatchCustomer(id: string) {
  await apiClient.delete(watchBoardEndpoints.detail(id))
}
