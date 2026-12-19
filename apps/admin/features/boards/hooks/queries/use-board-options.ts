"use client"

import { useQuery } from "@tanstack/react-query"

import { boardsKeys } from "@/features/boards/constants/queries"
import { getBoardAssets } from "@/features/boards/services/api/board"
import { getDiscountOptions } from "@/features/boards/services/api/discount"

export function useBoardAssets() {
  return useQuery({ queryKey: boardsKeys.assets, queryFn: getBoardAssets })
}
export function useDiscountOptions() {
  return useQuery({
    queryKey: boardsKeys.discounts,
    queryFn: getDiscountOptions,
  })
}
