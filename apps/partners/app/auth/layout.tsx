import { AuthLayout } from "@vaad/auth/layout"
import type { ReactNode } from "react"

import { partnerImages } from "@/assets/images"

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout image={partnerImages.auth}>{children}</AuthLayout>
}
