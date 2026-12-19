"use client"

import { useQuery } from "@tanstack/react-query"

import { partnerKeys } from "../../constants/queries"
import { getMediaPartnerByCode } from "../../services/api"

export function useMediaPartner(code: string) {
  return useQuery({
    queryKey: partnerKeys.byCode(code),
    queryFn: () => getMediaPartnerByCode(code),
    enabled: !!code,
  })
}
