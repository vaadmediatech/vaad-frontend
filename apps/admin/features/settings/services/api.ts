import { apiClient } from "@/lib/api"

import {
  apiDeactivationReasonsSchema,
  apiInviteTeamResponseSchema,
  apiMemberResponseSchema,
  apiRoleResponseSchema,
  apiRolesResponseSchema,
  apiSectionsResponseSchema,
  apiTeamActivityResponseSchema,
  apiTeamResponseSchema,
  apiTeamStatsSchema,
  roleInputToApiPayload,
} from "../schemas/api"
import type {
  CreateRoleInput,
  DeactivateTeamMemberInput,
  InviteTeamInput,
  UpdateTeamMemberInput,
} from "../types"
import { settingsEndpoints as ep } from "./endpoints"

export async function getRoles() {
  const { data } = await apiClient.get<unknown>(ep.roles)
  return apiRolesResponseSchema.parse(data).roles
}

export async function getSections() {
  const { data } = await apiClient.get<unknown>(ep.sections)
  return apiSectionsResponseSchema.parse(data)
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
  const { data } = await apiClient.get<unknown>(ep.teamStats)
  return apiTeamStatsSchema.parse(data)
}

export async function getTeam(params: Record<string, string | number>) {
  const { data } = await apiClient.get<unknown>(ep.team, { params })
  return apiTeamResponseSchema.parse(data)
}

export async function inviteTeamMember(input: InviteTeamInput) {
  const { data } = await apiClient.post<unknown>(ep.team, input)
  return apiInviteTeamResponseSchema.parse(data)
}

export async function getMember(id: string) {
  const { data } = await apiClient.get<unknown>(ep.member(id))
  return apiMemberResponseSchema.parse(data)
}

export async function getMemberActivity(id: string, page: number, limit = 10) {
  const { data } = await apiClient.get<unknown>(ep.activity(id), {
    params: { page, limit },
  })
  return apiTeamActivityResponseSchema.parse(data)
}

export async function updateMember(id: string, input: UpdateTeamMemberInput) {
  const { data } = await apiClient.patch<unknown>(ep.member(id), input)
  return apiMemberResponseSchema.parse(data)
}

export async function resendInvitation(id: string) {
  return apiClient.post(ep.resend(id))
}

export async function getDeactivationReasons() {
  const { data } = await apiClient.get<unknown>(ep.reasons)
  return apiDeactivationReasonsSchema.parse(data)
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
