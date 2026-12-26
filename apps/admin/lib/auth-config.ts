import { env } from "@/env"

/** Public auth API configuration for the admin audience. */
export const adminAuthConfig = {
  apiURL: env.NEXT_PUBLIC_API_URL,
  audience: "admins",
} as const
