import { z } from "zod"

import {
  permissionLevelSchema,
  roleSchema,
  teamMemberStatusSchema,
} from "./team"

const apiRolePayloadSchema = z.object({
  roleId: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  builtIn: z.boolean(),
  permissions: z.array(
    z.object({ section: z.string(), access: permissionLevelSchema })
  ),
  memberCount: z.number().optional(),
})

export function mapApiRoleResponse(role: z.input<typeof apiRolePayloadSchema>) {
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

export const apiRoleResponseSchema =
  apiRolePayloadSchema.transform(mapApiRoleResponse)

const apiMemberPayloadSchema = z.object({
  memberId: z.string(),
  name: z.string().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string(),
  role: z.object({ roleId: z.string(), name: z.string() }),
  status: teamMemberStatusSchema,
  dateAdded: z.string().optional(),
  joinedAt: z.string().nullable().optional(),
  initials: z.string().optional(),
  permissions: z
    .array(
      z.object({
        section: z.string(),
        label: z.string().optional(),
        access: permissionLevelSchema,
      })
    )
    .optional(),
  lastActive: z.string().nullable().optional(),
  deactivation: z
    .object({ reason: z.string(), note: z.string().nullable().optional() })
    .nullable()
    .optional(),
})

export function mapApiMemberResponse(
  member: z.input<typeof apiMemberPayloadSchema>
) {
  const [first = "", ...rest] = (member.name ?? "").split(" ")
  const firstName = member.firstName ?? first
  const lastName = member.lastName ?? rest.join(" ")
  return {
    id: member.memberId,
    firstName,
    lastName,
    email: member.email,
    role: { id: member.role.roleId, name: member.role.name },
    status: member.status,
    dateAdded: member.dateAdded ?? "",
    lastActive: member.lastActive ?? null,
    initials: member.initials ?? `${firstName[0] ?? ""}${lastName[0] ?? ""}`,
    joinedAt: member.joinedAt ?? null,
    permissions: (member.permissions ?? []).map(({ section, access }) => ({
      section,
      permission: access,
    })),
    deactivation: member.deactivation,
  }
}

export const apiMemberResponseSchema =
  apiMemberPayloadSchema.transform(mapApiMemberResponse)

const paginationSchema = z.object({
  count: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  nextPage: z.number().nullable(),
  currentPage: z.number(),
})

export const apiRolesResponseSchema = z.object({
  count: z.number(),
  roles: z.array(apiRoleResponseSchema),
})
const apiSectionsPayloadSchema = z.object({
  sections: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      description: z.string().optional(),
    })
  ),
})

export function mapApiSectionsResponse(
  response: z.input<typeof apiSectionsPayloadSchema>
) {
  return response.sections.map(({ value, label, description }) => ({
    key: value,
    name: label,
    ...(description === undefined ? {} : { description }),
  }))
}

export const apiSectionsResponseSchema = apiSectionsPayloadSchema.transform(
  mapApiSectionsResponse
)

const apiTeamStatsPayloadSchema = z.object({
  totalTeamMembers: z.number(),
  activeMembers: z.number(),
  pendingInvitations: z.number(),
})

export function mapApiTeamStatsResponse(
  response: z.input<typeof apiTeamStatsPayloadSchema>
) {
  const { totalTeamMembers, activeMembers, pendingInvitations } = response
  return {
    totalMembers: totalTeamMembers,
    activeMembers,
    pendingInvites: pendingInvitations,
  }
}

export const apiTeamStatsSchema = apiTeamStatsPayloadSchema.transform(
  mapApiTeamStatsResponse
)
export const apiTeamResponseSchema = paginationSchema.extend({
  foundItems: z.array(apiMemberResponseSchema),
})
export const apiInviteTeamResponseSchema = z.object({
  member: apiMemberResponseSchema,
  invitationSentTo: z.string(),
  expiresAt: z.string(),
})
const apiTeamActivityPayloadSchema = paginationSchema.extend({
  foundItems: z.array(
    z.object({
      id: z.string(),
      activity: z.string(),
      details: z.string(),
      createdAt: z.string(),
    })
  ),
})

export function mapApiTeamActivityResponse(
  response: z.input<typeof apiTeamActivityPayloadSchema>
) {
  return {
    ...response,
    foundItems: response.foundItems.map(
      ({ id, activity, details, createdAt }) => ({
        id,
        action: activity,
        description: details,
        createdAt,
      })
    ),
  }
}

export const apiTeamActivityResponseSchema =
  apiTeamActivityPayloadSchema.transform(mapApiTeamActivityResponse)
export const apiDeactivationReasonsSchema = z.array(
  z.object({ value: z.string(), label: z.string(), needsNote: z.boolean() })
)

export function roleInputToApiPayload(input: z.infer<typeof roleSchema>) {
  return {
    ...input,
    permissions: input.permissions.map(({ section, permission }) => ({
      section,
      access: permission,
    })),
  }
}
