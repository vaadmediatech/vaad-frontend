export const watchlistQueryKeys = {
  all: ["watchlist"] as const,
  list: (userId: string) => ["watchlist", userId, "list"] as const,
  filteredList: (userId: string, search: string, availability: string) =>
    [...watchlistQueryKeys.list(userId), { search, availability }] as const,
  stats: (userId: string) => ["watchlist", userId, "stats"] as const,
  board: (userId: string, billboardId: string) =>
    ["watchlist", userId, "board", billboardId] as const,
}
