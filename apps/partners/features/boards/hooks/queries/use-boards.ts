import { useQuery } from "@tanstack/react-query"
import type { BoardParams } from "@vaad/board-management/types"

import { boardsKeys } from "../../constants/queries"
import { getAssets, getBoard, getBoards } from "../../services/api"
export function useBoards(params: BoardParams) {
  return useQuery({
    queryKey: boardsKeys.list(params),
    queryFn: () => getBoards(params),
  })
}
export function useBoardDetails(id: string) {
  return useQuery({
    queryKey: boardsKeys.detail(id),
    queryFn: () => getBoard(id),
    refetchInterval: 55 * 60 * 1000,
  })
}
export function useBoardAssets() {
  return useQuery({ queryKey: boardsKeys.assets, queryFn: getAssets })
}
