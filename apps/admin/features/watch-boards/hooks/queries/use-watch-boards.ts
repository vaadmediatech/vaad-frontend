"use client"

import { useQuery } from "@tanstack/react-query"

import { watchBoardKeys } from "../../constants/queries"
import {
  getWatchBoardDetails,
  getWatchBoardFilters,
  getWatchBoards,
  getWatchBoardStats,
  getWatchedBoards,
} from "../../services/api"
import type { WatchBoardParams } from "../../types"

export function useWatchBoards(params: WatchBoardParams) {
  return useQuery({
    queryKey: watchBoardKeys.list(params),
    queryFn: () => getWatchBoards(params),
  })
}

export function useWatchBoardStats() {
  return useQuery({
    queryKey: watchBoardKeys.stats,
    queryFn: getWatchBoardStats,
  })
}

export function useWatchBoardFilters() {
  return useQuery({
    queryKey: watchBoardKeys.filters,
    queryFn: getWatchBoardFilters,
  })
}

export function useWatchBoardDetails(id: string) {
  return useQuery({
    queryKey: watchBoardKeys.detail(id),
    queryFn: () => getWatchBoardDetails(id),
    enabled: !!id,
  })
}

export function useWatchedBoards(id: string, page: number, limit: number) {
  return useQuery({
    queryKey: watchBoardKeys.boards(id, page, limit),
    queryFn: () => getWatchedBoards(id, page, limit),
    enabled: !!id,
  })
}
