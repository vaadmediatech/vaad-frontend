"use client"

import { useQuery } from "@tanstack/react-query"

import { boardsKeys } from "@/features/boards/constants/queries"
import {
  getBoard,
  getBoards,
  getBoardStats,
} from "@/features/boards/services/api/board"
import type { BoardParams } from "@/features/boards/types"

export function useBoards(params: BoardParams) {
  return useQuery({
    queryKey: boardsKeys.list(params),
    queryFn: () => getBoards(params),
  })
}

export function useBoardStats() {
  return useQuery({ queryKey: boardsKeys.stats, queryFn: getBoardStats })
}

export function useBoardDetails(id: string) {
  return useQuery({
    queryKey: boardsKeys.detail(id),
    queryFn: () => getBoard(id),
    enabled: !!id,
  })
}
