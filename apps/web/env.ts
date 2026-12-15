import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

// Add this app's actual server/client variables when backend configuration exists.
export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },
  client: {},
  runtimeEnv: { NODE_ENV: process.env.NODE_ENV },
})
