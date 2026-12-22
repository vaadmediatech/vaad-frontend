import type { LandingBoards, PublicBoard } from "@vaad/billboards"

/** Derive homepage collections from the landing and media responses without making requests. */
export function getHomepageBoards(
  data: LandingBoards | undefined,
  extra: Record<string, PublicBoard[]> = {}
) {
  const groups = { ...data?.landingPageBillboards, ...extra }
  const all = [
    ...new Map(
      Object.values(groups)
        .flat()
        .map((board) => [board._id, board])
    ).values(),
  ]

  const frequentlyBooked: PublicBoard[] = []

  return {
    groups,
    busShelters: groups["Bus Shelter"] ?? [],
    hotDeals: all.filter((board) => board.hotDeal),
    retail: groups["Retail Store Advertising"] ?? [],
    // The ranking contract is tracked in issue #39.
    frequentlyBooked,
  }
}
