import "./env"

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@vaad/ui", "@vaad/providers"],
  typedRoutes: true,
}

export default nextConfig
