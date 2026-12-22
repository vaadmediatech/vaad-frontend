import { createApiClient } from "@vaad/api-client"

import { env } from "@/env"

export function createPublicBoardsClient() {
  return createApiClient({ baseURL: env.NEXT_PUBLIC_API_URL, timeout: 12000 })
}
