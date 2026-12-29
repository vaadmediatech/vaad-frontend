import { withSentryConfig } from "@sentry/nextjs/config"
import type { NextConfig } from "next"

import { env } from "./env"

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  typedRoutes: true,
  deprecated: { looseRouteMatching: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  transpilePackages: ["@vaad/ui"],
}

export default withSentryConfig(nextConfig, {
  org: env.SENTRY_ORG,
  project: env.SENTRY_PROJECT,
  silent: !process.env.CI,
  webpack: {
    treeshake: {
      removeDebugLogging: true,
    },
  },
})
