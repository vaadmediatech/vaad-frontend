"use client"

import { apiClient } from "@/lib/api"

import { watchlistEndpoints } from "./endpoints"

export type WatchedBoard = {
  watchedAt: string
  billboard: {
    _id: string
    mediaType: string
    productType: string
    locationAddress: string
    city: string
    state: string
    bookable: boolean
  } | null
}

export type WatchlistPage = {
  foundItems: WatchedBoard[]
  currentPage: number
  nextPage: number | null
  totalPages: number
}

export async function getWatchlist(page: number) {
  const { data } = await apiClient.get<WatchlistPage>(watchlistEndpoints.list, {
    params: { page },
  })
  return data
}
