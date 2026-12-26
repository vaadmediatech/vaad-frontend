import type { z } from "zod"

import type {
  apiDeactivationReasonsSchema,
  apiInviteTeamResponseSchema,
  apiMemberResponseSchema,
  apiRoleResponseSchema,
  apiRolesResponseSchema,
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

export type { TeamMemberStatus } from "./schemas/team"
export type { PermissionLevel } from "@/features/permission/schemas/permission"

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
export type ApiRoleResponse = z.input<typeof apiRoleResponseSchema>
export type ApiRolesResponse = z.input<typeof apiRolesResponseSchema>
export type ApiMemberResponse = z.input<typeof apiMemberResponseSchema>
export type ApiTeamResponse = z.input<typeof apiTeamResponseSchema>
export type ApiTeamStatsResponse = z.input<typeof apiTeamStatsSchema>
export type ApiTeamActivityResponse = z.input<
  typeof apiTeamActivityResponseSchema
>
export type ApiSectionsResponse = z.input<typeof apiSectionsResponseSchema>
export type DeactivationReason = z.output<
  typeof apiDeactivationReasonsSchema
>[number]
export type InviteTeamResponse = z.output<typeof apiInviteTeamResponseSchema>
export type CreateRoleInput = z.infer<typeof roleSchema>
export type InviteTeamInput = InviteTeamValues
export type UpdateTeamMemberInput = EditMemberValues
export type DeactivateTeamMemberInput = DeactivateMemberValues
