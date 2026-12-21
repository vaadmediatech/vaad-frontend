import type { BackendSessionResponse } from "@vaad/types"
import { z } from "zod"

export const backendSessionSchema = z.object({
  status: z.literal("SUCCESS"),
  data: z.object({
    profile: z.object({
      _id: z.string().min(1),
      email: z.email(),
      fullName: z.string().nullish(),
    }),
    tokens: z.object({
      accessToken: z.string().min(1),
      refreshToken: z.string().min(1),
    }),
  }),
}) satisfies z.ZodType<BackendSessionResponse>

export type { BackendSessionResponse } from "@vaad/types"
