export const watchlistEndpoints = {
  list: "/watch-boards/me",
  board: (billboardId: string) =>
    `/watch-boards/${encodeURIComponent(billboardId)}`,
  state: (billboardId: string) =>
    `/watch-boards/me/${encodeURIComponent(billboardId)}`,
} as const
