import { boardEndpoints } from "@vaad/billboards"

import { apiClient } from "@/lib/api"

export async function toggleBoardFavorite(id: string) {
  const { data } = await apiClient.post<{ status: "like" | "unlike" }>(
    boardEndpoints.favorite,
    { billboardId: id }
  )
  return data.status === "like"
}
