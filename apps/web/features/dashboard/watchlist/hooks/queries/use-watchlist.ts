"use client"

import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { useCallback, useEffect, useMemo, useRef } from "react"

import { watchlistQueryKeys } from "../../constants/queries"
import { getWatchlist, getWatchlistStats } from "../../services/watchlist"
import type { WatchlistQueryOptions } from "../../types"

export function useWatchlist(
  userId: string,
  { search, availability }: WatchlistQueryOptions
) {
  const normalizedSearch = search.trim()
  const stats = useQuery({
    queryKey: watchlistQueryKeys.stats(userId),
    queryFn: getWatchlistStats,
    enabled: Boolean(userId),
  })
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isError,
    isFetchNextPageError,
    isFetching,
    isFetchingNextPage,
    isPending,
    isRefetchError,
    refetch,
  } = useInfiniteQuery({
    queryKey: watchlistQueryKeys.filteredList(
      userId,
      normalizedSearch,
      availability
    ),
    queryFn: ({ pageParam }) =>
      getWatchlist(pageParam, { search: normalizedSearch, availability }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    enabled: Boolean(userId),
  })
  const sentinelRef = useRef<HTMLDivElement>(null)
  const setSentinelNode = useCallback((node: HTMLDivElement | null) => {
    sentinelRef.current = node
  }, [])
  const watchedBoards = useMemo(
    () =>
      data?.pages.flatMap((page) =>
        page.foundItems.flatMap((item) =>
          item.billboard ? [item.billboard] : []
        )
      ) ?? [],
    [data?.pages]
  )
  const requestNextPage = useCallback(() => {
    if (!hasNextPage || isFetching) return
    void fetchNextPage({ cancelRefetch: false })
  }, [fetchNextPage, hasNextPage, isFetching])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasNextPage || isFetching || isFetchNextPageError) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) requestNextPage()
      },
      { rootMargin: "240px 0px" }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasNextPage, isFetching, isFetchNextPageError, requestNextPage])

  return {
    data,
    hasNextPage,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    isPending,
    isRefetchError,
    refetch,
    watchedBoards,
    resultCount: data?.pages[0]?.count ?? 0,
    totalSaved: stats.data?.totalSaved ?? 0,
    availableCount: stats.data?.available ?? 0,
    unavailableCount: stats.data?.unavailable ?? 0,
    requestNextPage,
    setSentinelNode,
  }
}
