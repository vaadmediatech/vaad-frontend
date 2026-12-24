import "./env"

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  typedRoutes: true,
  deprecated: { looseRouteMatching: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  transpilePackages: ["@vaad/ui"],
}

export default nextConfig
