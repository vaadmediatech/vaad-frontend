import type { z } from "zod"

import type {
  apiMemberResponseSchema,
  apiRoleResponseSchema,
  apiSectionsResponseSchema,
  apiTeamActivityResponseSchema,
  apiTeamResponseSchema,
  apiTeamStatsSchema,
} from "./schemas/api"
import type {
  DeactivateMemberValues,
  EditMemberValues,
  InviteTeamValues,
  roleSchema,
} from "./schemas/team"

export type { PermissionLevel, TeamMemberStatus } from "./schemas/team"

export type RolePermission = z.infer<typeof roleSchema>["permissions"][number]
export type RoleSection = z.output<typeof apiSectionsResponseSchema>[number]
export type AdminRole = z.output<typeof apiRoleResponseSchema>
export type TeamMember = z.output<typeof apiMemberResponseSchema>
export type TeamStats = z.output<typeof apiTeamStatsSchema>
export type TeamList = z.output<typeof apiTeamResponseSchema>
export type TeamActivity = z.output<
  typeof apiTeamActivityResponseSchema
>["foundItems"][number]
export type TeamDetail = TeamMember
export type CreateRoleInput = z.infer<typeof roleSchema>
export type InviteTeamInput = InviteTeamValues
export type UpdateTeamMemberInput = EditMemberValues
export type DeactivateTeamMemberInput = DeactivateMemberValues
