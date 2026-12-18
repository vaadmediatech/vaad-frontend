import type { BoardParams } from "../types"

export const boardsKeys = {
  all: ["boards"] as const,
  assets: ["boards", "assets"] as const,
  partners: ["boards", "partners"] as const,
  partner: (id: string) => ["boards", "partner", id] as const,
  discounts: ["boards", "discount-options"] as const,
  stats: ["boards", "stats"] as const,
  list: (params: BoardParams) => ["boards", "list", params] as const,
  detail: (id: string) => ["boards", "detail", id] as const,
}
