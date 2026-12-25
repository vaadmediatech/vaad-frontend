import { apiClient } from "@/lib/api"

import {
  apiInviteTeamResponseSchema,
  apiMemberResponseSchema,
  apiRoleResponseSchema,
  mapApiMemberResponse,
  mapApiRoleResponse,
  mapApiSectionsResponse,
  mapApiTeamActivityResponse,
  mapApiTeamStatsResponse,
  roleInputToApiPayload,
} from "../schemas/api"
import type {
  ApiMemberResponse,
  ApiRolesResponse,
  ApiSectionsResponse,
  ApiTeamActivityResponse,
  ApiTeamResponse,
  ApiTeamStatsResponse,
  CreateRoleInput,
  DeactivateTeamMemberInput,
  DeactivationReason,
  InviteTeamInput,
  UpdateTeamMemberInput,
} from "../types"
import { settingsEndpoints as ep } from "./endpoints"

export async function getRoles() {
  const { data } = await apiClient.get<ApiRolesResponse>(ep.roles)
  return data.roles.map(mapApiRoleResponse)
}

export async function getSections() {
  const { data } = await apiClient.get<ApiSectionsResponse>(ep.sections)
  return mapApiSectionsResponse(data)
}

export async function createRole(input: CreateRoleInput) {
  const { data } = await apiClient.post<unknown>(
    ep.roles,
    roleInputToApiPayload(input)
  )
  return apiRoleResponseSchema.parse(data)
}

export async function updateRole(id: string, input: CreateRoleInput) {
  const { data } = await apiClient.patch<unknown>(
    ep.role(id),
    roleInputToApiPayload(input)
  )
  return apiRoleResponseSchema.parse(data)
}

export async function deleteRole(id: string) {
  return apiClient.delete(ep.role(id))
}

export async function getTeamStats() {
  const { data } = await apiClient.get<ApiTeamStatsResponse>(ep.teamStats)
  return mapApiTeamStatsResponse(data)
}

export async function getTeam(params: Record<string, string | number>) {
  const { data } = await apiClient.get<ApiTeamResponse>(ep.team, { params })
  return { ...data, foundItems: data.foundItems.map(mapApiMemberResponse) }
}

export async function inviteTeamMember(input: InviteTeamInput) {
  const { data } = await apiClient.post<unknown>(ep.team, input)
  return apiInviteTeamResponseSchema.parse(data)
}

export async function getMember(id: string) {
  const { data } = await apiClient.get<ApiMemberResponse>(ep.member(id))
  return mapApiMemberResponse(data)
}

export async function getMemberActivity(id: string, page: number, limit = 10) {
  const { data } = await apiClient.get<ApiTeamActivityResponse>(
    ep.activity(id),
    {
      params: { page, limit },
    }
  )
  return mapApiTeamActivityResponse(data)
}

export async function updateMember(id: string, input: UpdateTeamMemberInput) {
  const { data } = await apiClient.patch<unknown>(ep.member(id), input)
  return apiMemberResponseSchema.parse(data)
}

export async function resendInvitation(id: string) {
  return apiClient.post(ep.resend(id))
}

export async function getDeactivationReasons() {
  const { data } = await apiClient.get<DeactivationReason[]>(ep.reasons)
  return data
}

export async function deactivateMember(
  id: string,
  input: DeactivateTeamMemberInput
) {
  const { data } = await apiClient.patch<unknown>(ep.deactivate(id), input)
  return apiMemberResponseSchema.parse(data)
}

export async function activateMember(id: string) {
  const { data } = await apiClient.patch<unknown>(ep.activate(id))
  return apiMemberResponseSchema.parse(data)
}

export async function deleteMember(id: string) {
  return apiClient.delete(ep.member(id))
}
