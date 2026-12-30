export const billboardKeys = {
  all: ["public", "billboards"] as const,
  assets: ["public", "billboards", "assets"] as const,
  exploreLists: (userId: string) =>
    ["public", "billboards", "explore", userId] as const,
  favorite: (userId: string, id: string) =>
    ["public", "billboards", "favorite", userId, id] as const,
  toggleFavorite: (userId: string, id: string) =>
    ["public", "billboards", "toggle-favorite", userId, id] as const,
  explore: (userId: string, mediaType: string) =>
    ["public", "billboards", "explore", userId, mediaType] as const,
  landing: (userId: string) =>
    ["public", "billboards", "landing", userId] as const,
  frequentlyBooked: (userId: string, limit: number) =>
    ["public", "billboards", "frequently-booked", userId, limit] as const,
}
