import "server-only"

import { getLandingBoards } from "@vaad/billboards"
import { cache } from "react"

import { getPublicBoardPage } from "../api/board"

// The individual endpoint requires a bearer token. Explore exposes approved
// public boards with the display fields needed by the page.
const getCachedPublicBoardPage = cache((page: number) =>
  getPublicBoardPage(page)
)

/** Resolve an approved public board for both metadata and page rendering. */
export const getBoardDetails = cache(async (id: string) => {
  if (!/^[a-f\d]{24}$/i.test(id)) return null
  const first = await getCachedPublicBoardPage(1)
  const match = first.foundItems.find((board) => board._id === id)
  if (match) return match
  for (let page = 2; page <= first.totalPages; page++) {
    const result = await getCachedPublicBoardPage(page)
    const board = result.foundItems.find((item) => item._id === id)
    if (board) return board
  }
  return null
})

export async function getFeaturedBoardIds() {
  const { createPublicBoardsClient } =
    await import("../../lib/public-boards-client")
  try {
    const landing = await getLandingBoards(createPublicBoardsClient())
    return [
      ...new Set(
        Object.values(landing.landingPageBillboards)
          .flat()
          .map((board) => board._id)
      ),
    ]
      .filter((id) => /^[a-f\d]{24}$/i.test(id))
      .slice(0, 12)
      .map((id) => ({ id }))
  } catch {
    // The route remains available on demand if the backend is unavailable at build time.
    return []
  }
}
