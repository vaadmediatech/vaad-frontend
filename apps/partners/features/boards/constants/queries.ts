import type { BoardParams } from "@vaad/board-management/types"
export const boardsKeys = {
  lists: ["boards", "list"] as const,
  all: ["boards"] as const,
  assets: ["boards", "assets"] as const,
  list: (params: BoardParams) => ["boards", "list", params] as const,
  detail: (id: string) => ["boards", "detail", id] as const,
}
