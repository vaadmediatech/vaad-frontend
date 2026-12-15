import { z } from "zod"

import { checkPassword } from "../lib/password"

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

export type PasswordConfirmation = z.infer<typeof passwordConfirmationSchema>
