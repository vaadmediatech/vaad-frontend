"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "../../constants/queries"
import { getMediaPartners, getPartnerStats } from "../../services/api"
import type { PartnerParams } from "../../types"

export function useMediaPartners(params: PartnerParams) {
  return useQuery({
    queryKey: partnerKeys.list(params),
    queryFn: () => getMediaPartners(params),
  })
}

export function usePartnerStats() {
  return useQuery({ queryKey: partnerKeys.stats, queryFn: getPartnerStats })
}
