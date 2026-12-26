"use client"

import { useInfiniteQuery } from "@tanstack/react-query"
import { useCallback, useEffect, useMemo, useRef } from "react"

import { watchlistQueryKeys } from "../../constants/queries"
import { getWatchlist } from "../../services/watchlist"
import type { WatchedBillboard, WatchlistQueryOptions } from "../../types"

function isAvailable(board: WatchedBillboard) {
  return board.status === "available"
}

export function useWatchlist(
  userId: string,
  { search, availability }: WatchlistQueryOptions
) {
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
    queryKey: watchlistQueryKeys.list(userId),
    queryFn: ({ pageParam }) => getWatchlist(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    enabled: Boolean(userId),
  })
  const sentinelRef = useRef<HTMLDivElement>(null)
  const setSentinelNode = useCallback((node: HTMLDivElement | null) => {
    sentinelRef.current = node
  }, [])
  const filterActive = Boolean(search.trim()) || availability !== "all"

  const watchedBoards = useMemo(
    () =>
      data?.pages.flatMap((page) =>
        page.foundItems.flatMap((item) =>
          item.billboard ? [item.billboard] : []
        )
      ) ?? [],
    [data?.pages]
  )
  const filteredBoards = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase()
    return watchedBoards.filter((board) => {
      const matchesAvailability =
        availability === "all" ||
        (availability === "available"
          ? isAvailable(board)
          : !isAvailable(board))
      if (!matchesAvailability) return false

      if (!normalizedSearch) return true
      const searchableText = [
        board.productType,
        board.mediaType,
        board.locationAddress,
        board.city,
        board.state,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase()
      return searchableText.includes(normalizedSearch)
    })
  }, [availability, search, watchedBoards])

  const requestNextPage = useCallback(() => {
    if (!hasNextPage || isFetching) return
    void fetchNextPage({ cancelRefetch: false })
  }, [fetchNextPage, hasNextPage, isFetching])

  useEffect(() => {
    if (!filterActive || !hasNextPage || isFetching || isFetchNextPageError) {
      return
    }
    void fetchNextPage({ cancelRefetch: false })
  }, [
    filterActive,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchNextPageError,
  ])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (
      !sentinel ||
      filterActive ||
      !hasNextPage ||
      isFetching ||
      isFetchNextPageError
    ) {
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
  }, [
    filterActive,
    hasNextPage,
    isFetching,
    isFetchNextPageError,
    requestNextPage,
  ])

  const availableCount = watchedBoards.filter(isAvailable).length

  return {
    data,
    hasNextPage,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    isPending,
    isRefetchError,
    refetch,
    filterActive,
    watchedBoards,
    filteredBoards,
    totalSaved: data?.pages[0]?.count ?? 0,
    availableCount,
    unavailableCount: watchedBoards.length - availableCount,
    requestNextPage,
    setSentinelNode,
  }
}
