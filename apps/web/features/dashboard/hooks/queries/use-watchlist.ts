"use client"

import { useQuery } from "@tanstack/react-query"

import { getWatchlist } from "../../services/watchlist"

export function useWatchlist(userId: string, page: number) {
  return useQuery({
    queryKey: ["dashboard", userId, "watchlist", page],
    queryFn: () => getWatchlist(page),
  })
}
