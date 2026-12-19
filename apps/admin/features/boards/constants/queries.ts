import type { BoardParams } from "../types"

export const boardsKeys = {
  all: ["boards"] as const,
  assets: ["boards", "assets"] as const,
  discounts: ["boards", "discount-options"] as const,
  stats: ["boards", "stats"] as const,
  list: (params: BoardParams) => ["boards", "list", params] as const,
  detail: (id: string) => ["boards", "detail", id] as const,
}

export const discountKeys = {
  all: ["discounts"] as const,
  lists: ["discounts", "list"] as const,
  list: (params: import("@/features/boards/types").DiscountParams) =>
    ["discounts", "list", params] as const,
  stats: ["discounts", "stats"] as const,
  detail: (id: string) => ["discounts", "detail", id] as const,
  boards: (id: string, params: import("@vaad/types").PaginationParams) =>
    ["discounts", "boards", id, params] as const,
}
