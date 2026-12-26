import { env } from "@/env"

/** Public auth API configuration for the media-partners audience. */
export const partnersAuthConfig = {
  apiURL: env.NEXT_PUBLIC_API_URL,
  audience: "media-partners",
} as const
