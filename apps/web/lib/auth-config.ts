import { env } from "@/env"

/** Public auth API configuration for the web audience. */
export const webAuthConfig = {
  apiURL: env.NEXT_PUBLIC_API_URL,
  audience: "users",
} as const
