"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "@/features/media-partners/constants/queries"
import { getPartnerOptions } from "@/features/media-partners/services/api"

export function useExpensePartners() {
  return useQuery({ queryKey: partnerKeys.options, queryFn: getPartnerOptions })
}
