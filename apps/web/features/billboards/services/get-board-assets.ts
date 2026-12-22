"use server"

import { createApiClient } from "@vaad/api-client"
import { getBoardAssets } from "@vaad/billboards"

import { env } from "@/env"

export async function fetchPublicBoardAssets() {
  const client = createApiClient({
    baseURL: env.NEXT_PUBLIC_API_URL,
    timeout: 12000,
  })
  return getBoardAssets(client)
}
