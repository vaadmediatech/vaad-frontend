"use server"

import { createApiClient } from "@vaad/api-client"
import { boardEndpoints } from "@vaad/billboards"

import { auth } from "@/auth"
import { env } from "@/env"

export async function toggleBoardFavorite(id: string) {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new Error("Invalid board ID.")
  const session = await auth()
  if (session?.audience !== "users" || !session.accessToken || session.error)
    throw new Error("Please sign in to save a board.")

  const client = createApiClient({ baseURL: env.NEXT_PUBLIC_API_URL })
  const { data } = await client.post<{ status: "like" | "unlike" }>(
    boardEndpoints.favorite,
    { billboardId: id },
    { headers: { Authorization: `Bearer ${session.accessToken}` } }
  )
  return data.status === "like"
}
