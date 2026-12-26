import { z } from "zod"

export const permissionLevelSchema = z.enum(["VIEW", "MANAGE"])

export const permissionGrantSchema = z.object({
  section: z.string(),
  access: permissionLevelSchema,
})

export type PermissionLevel = z.infer<typeof permissionLevelSchema>
export type PermissionGrant = z.infer<typeof permissionGrantSchema>
