"use client"

import { skipToken, useQuery } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"

import { watchlistQueryKeys } from "../../constants/queries"
import { getWatchlistState } from "../../services/watchlist"

export function useWatchlistBoardState(billboardId: string) {
  const { data: session, status } = useSession()
  const userId = session?.user.id ?? "guest"

  return useQuery({
    queryKey: watchlistQueryKeys.board(userId, billboardId),
    queryFn:
      status === "authenticated"
        ? () => getWatchlistState(billboardId)
        : skipToken,
    staleTime: 30_000,
  })
}
