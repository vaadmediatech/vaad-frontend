import { z } from "zod"

export const joinNewsletterSchema = z.object({
  email: z.email("Enter a valid email address.").trim(),
})

export type JoinNewsletter = z.infer<typeof joinNewsletterSchema>
