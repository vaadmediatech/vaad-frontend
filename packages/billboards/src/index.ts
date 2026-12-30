import type { createApiClient } from "@vaad/api-client"
import type { BoardAssets, BoardCore, PaginatedResponse } from "@vaad/types"

export const boardEndpoints = {
  assets: "/billboards/assets",
  landing: "/billboards/search",
  explore: "/billboards/explore",
  frequentlyBooked: "/billboards/frequently-booked",
  favorite: "/billboards/favorite",
} as const

export type PublicBoard = BoardCore & {
  landmark?: string
  favorite?: boolean
  availableInDays?: number
  hotDeal?: boolean
  discount?: BoardDiscount | null
  discountedPrice?: number | null
  currentPrice?: number
  bookable?: boolean
  unavailableReason?: string | null
}

export type LandingBoards = {
  landingPageBillboards: Record<string, PublicBoard[]>
}

export type FrequentlyBookedBoard = PublicBoard & {
  bookingCount: number
}

export type FrequentlyBookedBoards = {
  boards: FrequentlyBookedBoard[]
}

export type ExploreBoardParams = {
  locationAddress?: string
  state?: string[]
  city?: string
  landmark?: string[]
  priceRanges?: string[]
  availability?: Array<"available" | "unavailable">
  mediaTypes?: string[]
  productTypes?: string[]
  serviceTypes?: string[]
  page?: number
  limit?: number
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

/** Fetch approved billboards ordered by non-cancelled booking count. */
export async function getFrequentlyBookedBoards(
  client: ReturnType<typeof createApiClient>,
  limit = 3
) {
  return (
    await client.get<FrequentlyBookedBoards>(boardEndpoints.frequentlyBooked, {
      params: { limit },
    })
  ).data
}

/** Fetch a page of public boards for a specific media type. */
export async function getExploreBoards(
  client: ReturnType<typeof createApiClient>,
  params: ExploreBoardParams | string,
  limit = 6
) {
  const query =
    typeof params === "string"
      ? { mediaTypes: [params], limit, page: 1 }
      : params
  const { data } = await client.get<{ result: PaginatedResponse<PublicBoard> }>(
    boardEndpoints.explore,
    {
      params: query,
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
