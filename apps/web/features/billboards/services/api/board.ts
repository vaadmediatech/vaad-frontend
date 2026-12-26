import "server-only"

import type { PublicBoard, PublicBoardDetails } from "@vaad/billboards"
import type { PaginatedResponse } from "@vaad/types"

import { fetchServerApi } from "@/lib/api-server"

import { publicBoardEndpoints } from "../endpoints/board"

export async function getPublicBoardPage(page: number, mediaType?: string) {
  const query = new URLSearchParams({
    limit: mediaType ? "6" : "100",
    page: String(page),
    ...(mediaType ? { mediaTypes: mediaType } : {}),
  })
  const data = await fetchServerApi<{
    result: PaginatedResponse<PublicBoardDetails>
  }>(`${publicBoardEndpoints.explore}?${query}`, {
    next: { revalidate: 60 },
  })
  return data.result
}

export async function getRelatedBoards(
  board: Pick<PublicBoard, "_id" | "mediaType">
) {
  const result = await getPublicBoardPage(1, board.mediaType)
  return result.foundItems.filter((item) => item._id !== board._id).slice(0, 3)
}
