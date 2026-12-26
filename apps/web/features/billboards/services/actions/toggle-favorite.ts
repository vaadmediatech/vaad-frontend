"use server"

import { boardEndpoints } from "@vaad/billboards"

import { createServerApiClient } from "@/lib/api-server"

export async function toggleBoardFavorite(id: string) {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new Error("Invalid board ID.")

  const client = await createServerApiClient()
  const { data } = await client.post<{ status: "like" | "unlike" }>(
    boardEndpoints.favorite,
    { billboardId: id }
  )
  return data.status === "like"
}
