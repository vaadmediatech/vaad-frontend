import "./env"

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: [
    "@vaad/board-management",
    "@vaad/billboards",
    "@vaad/location",
    "@vaad/ui",
    "@vaad/providers",
  ],
}

export default nextConfig
