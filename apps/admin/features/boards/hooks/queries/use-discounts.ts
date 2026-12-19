"use client"

import { useQuery } from "@tanstack/react-query"
import type { PaginationParams } from "@vaad/types"

import { discountKeys } from "@/features/boards/constants/queries"
import {
  getDiscount,
  getDiscountBoards,
  getDiscounts,
  getDiscountStats,
} from "@/features/boards/services/api/discount"
import type { DiscountParams } from "@/features/boards/types"

export function useDiscounts(params: DiscountParams) {
  return useQuery({
    queryKey: discountKeys.list(params),
    queryFn: () => getDiscounts(params),
  })
}
export function useDiscountStats() {
  return useQuery({ queryKey: discountKeys.stats, queryFn: getDiscountStats })
}
export function useDiscount(id: string) {
  return useQuery({
    queryKey: discountKeys.detail(id),
    queryFn: () => getDiscount(id),
    enabled: !!id,
  })
}
export function useDiscountBoards(id: string, params: PaginationParams) {
  return useQuery({
    queryKey: discountKeys.boards(id, params),
    queryFn: () => getDiscountBoards(id, params),
    enabled: !!id,
  })
}
