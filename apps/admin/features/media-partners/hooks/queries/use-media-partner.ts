"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "@/features/media-partners/constants/queries"
import { getMediaPartnerByCode } from "@/features/media-partners/services/api"

export function useMediaPartner(code: string) {
  return useQuery({
    queryKey: partnerKeys.byCode(code),
    queryFn: () => getMediaPartnerByCode(code),
    enabled: !!code,
  })
}
