"use client"

import { useQuery } from "@tanstack/react-query"

import { boardsKeys } from "@/features/boards/constants/queries"
import {
  getBoardAssets,
  getDiscountOptions,
  getPartnerOptions,
} from "@/features/boards/services/api"

export function useBoardAssets() {
  return useQuery({ queryKey: boardsKeys.assets, queryFn: getBoardAssets })
}
export function usePartnerOptions() {
  return useQuery({ queryKey: boardsKeys.partners, queryFn: getPartnerOptions })
}
export function useDiscountOptions() {
  return useQuery({
    queryKey: boardsKeys.discounts,
    queryFn: getDiscountOptions,
  })
}
