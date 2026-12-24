"use client"

import { useQuery } from "@tanstack/react-query"

import { billboardKeys } from "../../constants/queries"
import { fetchPublicBoardAssets } from "../../services/actions/get-board-assets"

export function useBoardAssets() {
  return useQuery({
    queryKey: billboardKeys.assets,
    queryFn: fetchPublicBoardAssets,
    staleTime: 30 * 60 * 1000,
    retry: 1,
  })
}
