import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

export const env = createEnv({
  server: {
    GEOAPIFY_API_KEY: z.string().trim().min(1),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    AUTH_SECRET: z.string().min(32),
    AUTH_TRUST_HOST: z.literal("true").optional(),
  },
  client: {
    NEXT_PUBLIC_API_URL: z.url().default("https://vaad-5qu4.onrender.com"),
    NEXT_PUBLIC_SITE_URL: z.url(),
  },
  runtimeEnv: {
    GEOAPIFY_API_KEY: process.env.GEOAPIFY_API_KEY,
    NODE_ENV: process.env.NODE_ENV,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
})
