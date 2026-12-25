import { z } from "zod"

export const createPartnerIdSchema = z.object({
  code: z.string().trim().min(1, "Enter a Partner ID.").max(64),
  mediaPartnerId: z.string().optional(),
})

export const updatePartnerIdSchema = z.object({
  code: z.string().trim().min(1, "Enter a Partner ID.").max(64),
})

export const assignPartnerIdSchema = z.object({
  mediaPartnerId: z.string().min(1),
})

export const unassignPartnerIdSchema = z.object({
  mediaPartnerId: z.null(),
})

export type CreatePartnerIdInput = z.infer<typeof createPartnerIdSchema>
export type UpdatePartnerIdInput = z.infer<typeof updatePartnerIdSchema>
export type AssignPartnerIdInput = z.infer<typeof assignPartnerIdSchema>
export type UnassignPartnerIdInput = z.infer<typeof unassignPartnerIdSchema>
