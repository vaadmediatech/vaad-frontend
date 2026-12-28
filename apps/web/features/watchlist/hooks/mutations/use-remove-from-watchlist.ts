"use client"

import type { InfiniteData } from "@tanstack/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { PaginatedResponse } from "@vaad/types"

import { watchlistQueryKeys } from "../../constants/queries"
import { removeFromWatchlist } from "../../services/watchlist"
import type { WatchedBoard } from "../../types"

export function useRemoveFromWatchlist(userId: string) {
  const queryClient = useQueryClient()
  const queryKey = watchlistQueryKeys.list(userId)

  return useMutation({
    mutationFn: removeFromWatchlist,
    onSuccess: async (_result, billboardId) => {
      queryClient.setQueriesData<
        InfiniteData<PaginatedResponse<WatchedBoard>, number>
      >({ queryKey }, (data) => {
        if (!data) return data
        const wasCached = data.pages.some((page) =>
          page.foundItems.some((item) => item.billboard?._id === billboardId)
        )
        if (!wasCached) return data

        return {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            count: Math.max(0, page.count - 1),
            foundItems: page.foundItems.filter(
              (item) => item.billboard?._id !== billboardId
            ),
          })),
        }
      })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey }),
        queryClient.invalidateQueries({
          queryKey: watchlistQueryKeys.stats(userId),
        }),
      ])
    },
  })
}
