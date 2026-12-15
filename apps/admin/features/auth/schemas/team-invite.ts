import { passwordConfirmationSchema } from "@vaad/auth/schemas"
import { z } from "zod"

export const teamInviteSchema = passwordConfirmationSchema.safeExtend({
  token: z.string().min(1, "Open the invitation link from your email."),
})

export type TeamInviteValues = z.infer<typeof teamInviteSchema>
