import "./env"

import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@vaad/ui", "@vaad/providers"],
}

export default nextConfig
