import { z } from "zod"

export const mediaSchema = z.object({
  mediaMode: z.enum(["files", "urls"]),
  photos: z.array(z.url({ protocol: /^https?$/ })),
  description: z.string().optional(),
})

export type MediaFormValues = z.infer<typeof mediaSchema>
