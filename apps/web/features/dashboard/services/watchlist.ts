"use client"

import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type { WatchedBoard } from "../types"
import { watchlistEndpoints } from "./endpoints"

export async function getWatchlist(page: number) {
  const { data } = await apiClient.get<PaginatedResponse<WatchedBoard>>(
    watchlistEndpoints.list,
    {
      params: { page },
    }
  )
  return data
}
