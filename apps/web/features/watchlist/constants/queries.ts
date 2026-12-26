export const watchlistQueryKeys = {
  all: ["watchlist"] as const,
  list: (userId: string) => ["watchlist", userId, "list"] as const,
  board: (userId: string, billboardId: string) =>
    ["watchlist", userId, "board", billboardId] as const,
}
