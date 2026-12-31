import { getBoardAssets } from "@vaad/billboards"
import type { toCreateBoardPayload } from "@vaad/board-management/schemas/create-board"
import type { BoardEditPayload } from "@vaad/board-management/schemas/edit-board"
import type { Board, BoardParams } from "@vaad/board-management/types"
import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import { boardEndpoints } from "./endpoint"
export function getAssets() {
  return getBoardAssets(apiClient)
}
export async function getBoards(params: BoardParams) {
  return (
    await apiClient.get<PaginatedResponse<Board>>(boardEndpoints.search, {
      params,
      paramsSerializer: { indexes: null },
    })
  ).data
}
export async function getBoard(id: string) {
  return (await apiClient.get<Board>(boardEndpoints.detail(id))).data
}
export async function createBoard(
  payload: ReturnType<typeof toCreateBoardPayload>
) {
  return (await apiClient.post<Board>(boardEndpoints.create, payload)).data
}
export async function editBoard(id: string, changes: BoardEditPayload) {
  return (await apiClient.patch<Board>(boardEndpoints.detail(id), changes)).data
}
export async function deleteBoard(id: string) {
  const { data } = await apiClient.delete<{ id: string; deleted: boolean }>(
    boardEndpoints.detail(id)
  )
  if (!data.deleted) throw new Error("The board could not be deleted.")
}
