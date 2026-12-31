import { getBoardAssets as fetchBoardAssets } from "@vaad/billboards"
import type { toCreateBoardPayload } from "@vaad/board-management/schemas/create-board"
import type { BoardEditPayload } from "@vaad/board-management/schemas/edit-board"
import type { PaginatedResponse } from "@vaad/types"

import type { ReviewBoardInput } from "@/features/boards/schemas/review-board"
import type {
  Board,
  BoardParams,
  BoardStats,
  BoardStatus,
} from "@/features/boards/types"
import { apiClient } from "@/lib/api"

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
  return fetchBoardAssets(apiClient)
}
export async function createBoard(
  payload: ReturnType<typeof toCreateBoardPayload>
) {
  return (await apiClient.post<Board>(boardEndpoints.create, payload)).data
}

export async function editBoard(id: string, update: BoardEditPayload) {
  return (await apiClient.patch<Board>(boardEndpoints.board(id), update)).data
}

export async function deleteBoard(id: string) {
  const { data } = await apiClient.delete<{ id: string; deleted: boolean }>(
    boardEndpoints.board(id)
  )
  if (!data.deleted) throw new Error("The board could not be deleted.")
  return data
}

export async function reviewBoard(id: string, input: ReviewBoardInput) {
  return (await apiClient.post<Board>(boardEndpoints.review(id), input)).data
}
