import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import { boardsEndpoints } from "../constants"
import type { toCreateBoardPayload } from "../schemas/create-board"
import type { toCreateDiscountPayload } from "../schemas/create-discount"
import type {
  Board,
  BoardAssets,
  BoardParams,
  BoardStats,
  BoardStatus,
  DiscountOption,
  PartnerDetails,
  PartnerOption,
} from "../types"

export async function updateBoardStatus(id: string, status: BoardStatus) {
  return (await apiClient.patch<Board>(boardsEndpoints.board(id), { status }))
    .data
}

export async function getBoardStats() {
  return (await apiClient.get<BoardStats>(boardsEndpoints.boardStats)).data
}

export async function getBoards(params: BoardParams) {
  return (
    await apiClient.get<PaginatedResponse<Board>>(boardsEndpoints.boards, {
      params,
      paramsSerializer: { indexes: null },
    })
  ).data
}

export async function getBoard(id: string) {
  return (await apiClient.get<Board>(boardsEndpoints.board(id))).data
}

export async function getBoardAssets() {
  return (await apiClient.get<BoardAssets>(boardsEndpoints.assets)).data
}
export async function getPartnerOptions() {
  return (await apiClient.get<PartnerOption[]>(boardsEndpoints.partners)).data
}
export async function getDiscountOptions() {
  return (
    await apiClient.get<DiscountOption[]>(boardsEndpoints.discountOptions)
  ).data
}
export async function createBoard(
  payload: ReturnType<typeof toCreateBoardPayload>
) {
  return (await apiClient.post<Board>(boardsEndpoints.create, payload)).data
}
export async function createDiscount(
  payload: ReturnType<typeof toCreateDiscountPayload>
) {
  return (
    await apiClient.post<DiscountOption>(boardsEndpoints.discounts, payload)
  ).data
}
export async function getPartnerDetails(id: string) {
  return (await apiClient.get<PartnerDetails>(boardsEndpoints.partner(id))).data
}
