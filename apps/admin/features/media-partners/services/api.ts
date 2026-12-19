import { apiClient } from "@/lib/api"

import type { PartnerDetails, PartnerOption } from "../types"
import { partnerEndpoints } from "./endpoint"

export async function getPartnerOptions() {
  return (await apiClient.get<PartnerOption[]>(partnerEndpoints.options)).data
}

export async function getPartnerDetails(id: string) {
  return (await apiClient.get<PartnerDetails>(partnerEndpoints.detail(id))).data
}
