import { checkPhoneNumber } from "@vaad/auth/schemas"
import { z } from "zod"

import { permissionGrantSchema } from "@/features/permission/schemas/permission"

export const adminProfileSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name.").max(120),
  lastName: z.string().trim().min(1, "Enter your last name.").max(120),
  phoneNumber: z
    .string()
    .trim()
    .refine((value) => !value || checkPhoneNumber(value), {
      message: "Enter a valid phone number including your country code.",
    }),
  bio: z.string().max(500, "Bio must be 500 characters or fewer."),
  avatarUrl: z.string(),
})

export type AdminProfileValues = z.infer<typeof adminProfileSchema>

export const adminProfileResponseSchema = z.object({
  adminId: z.string(),
  userId: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  phoneNumber: z.string().nullable(),
  bio: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  avatar: z.string().nullable().optional(),
  role: z.object({ roleId: z.string(), name: z.string() }),
  superAdmin: z.boolean(),
  permissions: z.array(permissionGrantSchema),
  status: z.string(),
  lastActive: z.string().nullable(),
})

export const updateAdminProfileSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phoneNumber: z.string().nullable(),
  bio: z.string().nullable(),
  avatarUrl: z.string().nullable(),
})

export type AdminProfileResponse = z.infer<typeof adminProfileResponseSchema>
export type UpdateAdminProfileValues = z.infer<typeof updateAdminProfileSchema>
