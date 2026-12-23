import "server-only"

import type { PublicBoard, PublicBoardDetails } from "@vaad/billboards"
import type { PaginatedResponse } from "@vaad/types"

import { env } from "@/env"

import { publicBoardEndpoints } from "../endpoints/board"

const apiUrl = env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")

export async function getPublicBoardPage(page: number, mediaType?: string) {
  const query = new URLSearchParams({
    limit: mediaType ? "6" : "100",
    page: String(page),
    ...(mediaType ? { mediaTypes: mediaType } : {}),
  })
  const response = await fetch(
    `${apiUrl}${publicBoardEndpoints.explore}?${query}`,
    {
      next: { revalidate: 60 },
    }
  )
  if (!response.ok) throw new Error("Unable to load boards.")
  const data = (await response.json()) as {
    result: PaginatedResponse<PublicBoardDetails>
  }
  return data.result
}

export async function getRelatedBoards(
  board: Pick<PublicBoard, "_id" | "mediaType">
) {
  const result = await getPublicBoardPage(1, board.mediaType)
  return result.foundItems.filter((item) => item._id !== board._id).slice(0, 3)
}
