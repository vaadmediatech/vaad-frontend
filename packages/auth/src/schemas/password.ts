import { z } from "zod"

import { checkPassword } from "../lib/utils"

export const passwordSchema = z.string().superRefine((value, context) => {
  for (const check of checkPassword(value)) {
    if (!check.valid)
      context.addIssue({ code: "custom", message: check.message })
  }
})

export const passwordConfirmationSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  })

export const changePasswordSchema = z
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

export type PasswordConfirmation = z.infer<typeof passwordConfirmationSchema>
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>
