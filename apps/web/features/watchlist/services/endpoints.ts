export const watchlistEndpoints = {
  list: "/watch-boards/me",
  stats: "/watch-boards/me/stats",
  board: (billboardId: string) =>
    `/watch-boards/${encodeURIComponent(billboardId)}`,
  state: (billboardId: string) =>
    `/watch-boards/me/${encodeURIComponent(billboardId)}`,
} as const
