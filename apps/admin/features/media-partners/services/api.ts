import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type { PartnerDetails, PartnerOption } from "../types"
import { partnerEndpoints } from "./endpoint"

export async function getPartnerOptions() {
  return (await apiClient.get<PartnerOption[]>(partnerEndpoints.options)).data
}

export async function getPartnerDetails(id: string) {
  return (await apiClient.get<PartnerDetails>(partnerEndpoints.detail(id))).data
}

export async function getMediaPartnerByCode(code: string) {
  const { data } = await apiClient.get<
    PaginatedResponse<{ partnerId: string; partnerCode?: string | null }>
  >(partnerEndpoints.list, { params: { search: code, limit: 100, page: 1 } })
  const match = data.foundItems.find(
    (item) => item.partnerCode === code || item.partnerId === code
  )
  if (!match) throw new Error("Media partner not found")
  return getPartnerDetails(match.partnerId)
}
