import "./env"

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: [
    "@vaad/board-management",
    "@vaad/ui",
    "@vaad/providers",
    "@vaad/location",
  ],
  typedRoutes: true,
}

export default nextConfig
