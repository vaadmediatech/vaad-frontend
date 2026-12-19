import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type { toCreateBoardPayload } from "../../schemas/create-board"
import type {
  Board,
  BoardAssets,
  BoardParams,
  BoardStats,
  BoardStatus,
} from "../../types"
import { boardEndpoints } from "../endpoints/board"

export type BoardStatusUpdate =
  | { status: Exclude<BoardStatus, "available" | "unavailable"> }
  | { availability: "NOW" }
  | { availability: "LATER"; availableDate: string }

export async function updateBoardStatus(id: string, update: BoardStatusUpdate) {
  return (await apiClient.patch<Board>(boardEndpoints.board(id), update)).data
}

export async function getBoardStats() {
  return (await apiClient.get<BoardStats>(boardEndpoints.boardStats)).data
}

export async function getBoards(params: BoardParams) {
  return (
    await apiClient.get<PaginatedResponse<Board>>(boardEndpoints.boards, {
      params,
      paramsSerializer: { indexes: null },
    })
  ).data
}

export async function getBoard(id: string) {
  return (await apiClient.get<Board>(boardEndpoints.board(id))).data
}

export async function getBoardAssets() {
  return (await apiClient.get<BoardAssets>(boardEndpoints.assets)).data
}
export async function createBoard(
  payload: ReturnType<typeof toCreateBoardPayload>
) {
  return (await apiClient.post<Board>(boardEndpoints.create, payload)).data
}
