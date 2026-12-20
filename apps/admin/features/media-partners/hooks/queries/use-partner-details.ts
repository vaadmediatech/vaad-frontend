"use client"

import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query"
import { useCallback } from "react"

import { partnerKeys } from "@/features/media-partners/constants/queries"
import { getPartnerDetails } from "@/features/media-partners/services/api"

function partnerDetailsQuery(id: string) {
  return queryOptions({
    queryKey: partnerKeys.detail(id),
    queryFn: () => getPartnerDetails(id),
  })
}

export function usePartnerDetails(id: string) {
  return useQuery({ ...partnerDetailsQuery(id), enabled: !!id })
}

export function useFetchPartnerDetails() {
  const client = useQueryClient()
  return useCallback(
    (id: string) => client.fetchQuery(partnerDetailsQuery(id)),
    [client]
  )
}
