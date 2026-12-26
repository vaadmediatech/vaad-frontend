import "server-only"

import { createServerPublicApiClient } from "@/lib/api-server"

export function createPublicBoardsClient() {
  return createServerPublicApiClient()
}
