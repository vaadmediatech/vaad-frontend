import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  AssignPartnerIdInput,
  CreatePartnerIdInput,
  UnassignPartnerIdInput,
  UpdatePartnerIdInput,
} from "../../schemas/partner-id"
import {
  assignPartnerIdSchema,
  createPartnerIdSchema,
  unassignPartnerIdSchema,
  updatePartnerIdSchema,
} from "../../schemas/partner-id"
import type {
  PartnerId,
  PartnerIdOption,
  PartnerIdOptionsParams,
  PartnerIdParams,
} from "../../types"
import { partnerIdEndpoints } from "../endpoints/partner-ids"

/** Loads Partner IDs through the shared pagination contract without parsing response fields. */
export async function getPartnerIds(params: PartnerIdParams) {
  return (
    await apiClient.get<PaginatedResponse<PartnerId>>(partnerIdEndpoints.list, {
      params,
    })
  ).data
}

export async function getPartnerIdOptions(params: PartnerIdOptionsParams) {
  return (
    await apiClient.get<PartnerIdOption[]>(partnerIdEndpoints.options, {
      params,
    })
  ).data
}

export async function createPartnerId(input: CreatePartnerIdInput) {
  return (
    await apiClient.post<PartnerId>(
      partnerIdEndpoints.list,
      createPartnerIdSchema.parse(input)
    )
  ).data
}

export async function updatePartnerId(id: string, input: UpdatePartnerIdInput) {
  return (
    await apiClient.patch<PartnerId>(
      partnerIdEndpoints.detail(id),
      updatePartnerIdSchema.parse(input)
    )
  ).data
}

export async function assignPartnerId(id: string, mediaPartnerId: string) {
  const input: AssignPartnerIdInput = assignPartnerIdSchema.parse({
    mediaPartnerId,
  })
  return (
    await apiClient.patch<PartnerId>(partnerIdEndpoints.detail(id), input)
  ).data
}

export async function unassignPartnerId(id: string) {
  const input: UnassignPartnerIdInput = unassignPartnerIdSchema.parse({
    mediaPartnerId: null,
  })
  return (
    await apiClient.patch<PartnerId>(partnerIdEndpoints.detail(id), input)
  ).data
}

export async function deletePartnerId(id: string, reassignTo?: string) {
  await apiClient.delete(partnerIdEndpoints.detail(id), {
    params: reassignTo ? { reassignTo } : undefined,
  })
}
