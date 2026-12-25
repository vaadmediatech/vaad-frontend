import { checkPhoneNumber, passwordSchema } from "@vaad/auth/schemas"
import { z } from "zod"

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

export const changeAdminPasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your new password."),
  })
  .refine(
    ({ newPassword, confirmPassword }) => newPassword === confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  )

export type ChangeAdminPasswordValues = z.infer<
  typeof changeAdminPasswordSchema
>
