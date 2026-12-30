import type { LandingBoards, PublicBoard } from "@vaad/billboards"

/** Derive homepage collections from the landing and media responses without making requests. */
export function getHomepageBoards(
  data: LandingBoards | undefined,
  extra: Record<string, PublicBoard[]> = {},
  frequentlyBooked: PublicBoard[] = []
) {
  const groups = { ...data?.landingPageBillboards, ...extra }
  const all = [
    ...new Map(
      Object.values(groups)
        .flat()
        .map((board) => [board._id, board])
    ).values(),
  ]

  return {
    groups,
    busShelters: groups["Bus Shelter"] ?? [],
    hotDeals: all.filter((board) => board.hotDeal),
    retail: groups["Retail Store Advertising"] ?? [],
    frequentlyBooked,
  }
}
