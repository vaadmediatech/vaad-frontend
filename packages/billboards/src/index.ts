import type { createApiClient } from "@vaad/api-client"
import type { BoardAssets, BoardCore, PaginatedResponse } from "@vaad/types"

export const boardEndpoints = {
  assets: "/billboards/assets",
  landing: "/billboards/search",
  explore: "/billboards/explore",
  favorite: "/billboards/favorite",
} as const

export type PublicBoard = BoardCore & {
  landmark?: string
  favorite?: boolean
  availableInDays?: number
  hotDeal?: boolean
  discountedPrice?: number | null
  currentPrice?: number
  bookable?: boolean
  unavailableReason?: string | null
}

export type LandingBoards = {
  landingPageBillboards: Record<string, PublicBoard[]>
}

/** Fetch filter options using the caller's transport and authentication policy. */
export async function getBoardAssets(
  client: ReturnType<typeof createApiClient>
) {
  return (await client.get<BoardAssets>(boardEndpoints.assets)).data
}

/** Fetch approved landing-page boards grouped by media type. */
export async function getLandingBoards(
  client: ReturnType<typeof createApiClient>
) {
  return (await client.get<LandingBoards>(boardEndpoints.landing)).data
}

/** Fetch a page of public boards for a specific media type. */
export async function getExploreBoards(
  client: ReturnType<typeof createApiClient>,
  mediaType: string,
  limit = 6
) {
  const { data } = await client.get<{ result: PaginatedResponse<PublicBoard> }>(
    boardEndpoints.explore,
    {
      params: { mediaTypes: [mediaType], limit, page: 1 },
      paramsSerializer: { indexes: null },
    }
  )
  return data.result
}

/** Discount data returned with public board details. */
export type BoardDiscount = {
  _id: string
  name: string
  type: "FIXED" | "PERCENTAGE"
  value: number
  endsAt: string
}

export type PublicBoardDetails = PublicBoard & {
  format?: string
  illumination?: string
  description?: string
  discount?: BoardDiscount | null
}
