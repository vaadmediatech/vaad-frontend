import { z } from "zod"

import { permissionLevelSchema } from "@/features/permission/schemas/permission"

export { permissionLevelSchema }

export const teamMemberStatusSchema = z.enum([
  "ACTIVE",
  "PENDING",
  "DEACTIVATED",
])

export const roleSchema = z.object({
  name: z.string().trim().min(2).max(50),
  description: z.string().trim().max(200).optional(),
  permissions: z
    .array(z.object({ section: z.string(), permission: permissionLevelSchema }))
    .min(1, "Grant at least one permission"),
})
export type TeamMemberStatus = z.infer<typeof teamMemberStatusSchema>
export type { PermissionLevel } from "@/features/permission/schemas/permission"
export const inviteSchema = z.object({
  firstName: z.string().trim().min(1).max(50),
  lastName: z.string().trim().min(1).max(50),
  email: z.email().max(254),
  roleId: z.string().min(1),
})
export const editMemberSchema = z.object({
  firstName: z.string().trim().min(1).max(50),
  lastName: z.string().trim().min(1).max(50),
  roleId: z.string().min(1),
})
export const deactivateMemberSchema = z.object({
  reason: z.string().min(1),
  note: z.string().optional(),
})

export type RoleFormValues = z.infer<typeof roleSchema>
export type InviteTeamValues = z.infer<typeof inviteSchema>
export type EditMemberValues = z.infer<typeof editMemberSchema>
export type DeactivateMemberValues = z.infer<typeof deactivateMemberSchema>
