import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  AdminRole,
  CreateRoleInput,
  InviteTeamInput,
  RoleSection,
  TeamActivity,
  TeamDetail,
  TeamList,
  TeamMember,
  TeamStats,
} from "../types"
import { settingsEndpoints as ep } from "./endpoints"

type ApiRole = {
  roleId: string
  name: string
  description: string | null
  builtIn: boolean
  permissions: { section: string; access: "VIEW" | "MANAGE" }[]
  memberCount?: number
}
type ApiMember = {
  memberId: string
  name?: string
  firstName?: string
  lastName?: string
  email: string
  role: { roleId: string; name: string }
  status: TeamMember["status"]
  dateAdded?: string
  lastActive?: string | null
  deactivation?: TeamDetail["deactivation"]
}
function normalizeRole(role: ApiRole): AdminRole {
  return {
    id: role.roleId,
    name: role.name,
    description: role.description,
    isSystem: role.builtIn,
    permissions: role.permissions.map(({ section, access }) => ({
      section,
      permission: access,
    })),
    memberCount: role.memberCount,
  }
}
function normalizeMember(member: ApiMember): TeamMember {
  const [first = "", ...rest] = (member.name ?? "").split(" ")
  return {
    id: member.memberId,
    firstName: member.firstName ?? first,
    lastName: member.lastName ?? rest.join(" "),
    email: member.email,
    role: { id: member.role.roleId, name: member.role.name },
    status: member.status,
    dateAdded: member.dateAdded ?? "",
    lastActive: member.lastActive ?? null,
  }
}
export async function getRoles() {
  const { data } = await apiClient.get<{ count: number; roles: ApiRole[] }>(
    ep.roles
  )
  return data.roles.map(normalizeRole)
}
export async function getSections() {
  const { data } = await apiClient.get<{
    sections: { value: string; label: string; description: string }[]
  }>(ep.sections)
  return data.sections.map(({ value, label, description }): RoleSection => ({
    key: value,
    name: label,
    description,
  }))
}
export async function createRole(input: CreateRoleInput) {
  const { data } = await apiClient.post<ApiRole>(ep.roles, {
    ...input,
    permissions: input.permissions.map(({ section, permission }) => ({
      section,
      access: permission,
    })),
  })
  return normalizeRole(data)
}
export async function updateRole(id: string, input: CreateRoleInput) {
  const { data } = await apiClient.patch<ApiRole>(ep.role(id), {
    ...input,
    permissions: input.permissions.map(({ section, permission }) => ({
      section,
      access: permission,
    })),
  })
  return normalizeRole(data)
}
export async function deleteRole(id: string) {
  return apiClient.delete(ep.role(id))
}
export async function getTeamStats() {
  const { data } = await apiClient.get<{
    totalTeamMembers: number
    activeMembers: number
    pendingInvitations: number
  }>(ep.teamStats)
  return {
    totalMembers: data.totalTeamMembers,
    activeMembers: data.activeMembers,
    pendingInvites: data.pendingInvitations,
  } satisfies TeamStats
}
export async function getTeam(params: Record<string, string | number>) {
  const { data } = await apiClient.get<PaginatedResponse<ApiMember>>(ep.team, {
    params,
  })
  return {
    ...data,
    foundItems: data.foundItems.map(normalizeMember),
  } satisfies TeamList
}
export async function inviteTeamMember(input: InviteTeamInput) {
  const { data } = await apiClient.post<{ member: ApiMember }>(ep.team, input)
  return normalizeMember(data.member)
}
export async function getMember(id: string) {
  const { data } = await apiClient.get<ApiMember>(ep.member(id))
  return {
    ...normalizeMember(data),
    activities: [],
    deactivation: data.deactivation,
  } satisfies TeamDetail
}
export async function getMemberActivity(id: string, page: number) {
  const { data } = await apiClient.get<
    PaginatedResponse<{
      id: string
      activity: string
      details: string
      createdAt: string
    }>
  >(ep.activity(id), { params: { page, limit: 10 } })
  return {
    ...data,
    foundItems: data.foundItems.map(
      ({ id: activityId, activity, details, createdAt }): TeamActivity => ({
        id: activityId,
        action: activity,
        description: details,
        createdAt,
      })
    ),
  }
}
export async function updateMember(
  id: string,
  input: Pick<TeamMember, "firstName" | "lastName"> & { roleId: string }
) {
  const { data } = await apiClient.patch<ApiMember>(ep.member(id), input)
  return normalizeMember(data)
}
export async function resendInvitation(id: string) {
  return apiClient.post(ep.resend(id))
}
export async function getDeactivationReasons() {
  return (
    await apiClient.get<{ value: string; label: string; needsNote: boolean }[]>(
      ep.reasons
    )
  ).data
}
export async function deactivateMember(
  id: string,
  input: { reason: string; note?: string }
) {
  const { data } = await apiClient.patch<ApiMember>(ep.deactivate(id), input)
  return normalizeMember(data)
}
export async function activateMember(id: string) {
  const { data } = await apiClient.patch<ApiMember>(ep.activate(id))
  return normalizeMember(data)
}
export async function deleteMember(id: string) {
  return apiClient.delete(ep.member(id))
}
