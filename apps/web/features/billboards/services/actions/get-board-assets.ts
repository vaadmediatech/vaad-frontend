"use server"

import { getBoardAssets } from "@vaad/billboards"

import { createServerPublicApiClient } from "@/lib/api-server"

export async function fetchPublicBoardAssets() {
  return getBoardAssets(createServerPublicApiClient())
}
