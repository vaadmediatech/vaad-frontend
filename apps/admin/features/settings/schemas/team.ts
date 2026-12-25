import { z } from "zod"
export const roleSchema = z.object({
  name: z.string().trim().min(2).max(50),
  description: z.string().trim().max(200).optional(),
  permissions: z
    .array(
      z.object({ section: z.string(), permission: z.enum(["VIEW", "MANAGE"]) })
    )
    .min(1, "Grant at least one permission"),
})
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
