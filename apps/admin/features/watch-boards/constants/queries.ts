import type { WatchBoardParams } from "../types"

export const watchBoardKeys = {
  all: ["admin-watch-boards"] as const,
  list: (params: WatchBoardParams) =>
    ["admin-watch-boards", "list", params] as const,
  detail: (id: string) => ["admin-watch-boards", "detail", id] as const,
  boards: (id: string, page: number, limit: number) =>
    ["admin-watch-boards", "boards", id, page, limit] as const,
  stats: ["admin-watch-boards", "stats"] as const,
  filters: ["admin-watch-boards", "filters"] as const,
}
