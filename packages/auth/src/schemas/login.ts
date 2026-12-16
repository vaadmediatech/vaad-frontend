import { z } from "zod"

import { passwordSchema } from "./password"

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: passwordSchema,
})

export type LoginCredentials = z.infer<typeof loginSchema>
