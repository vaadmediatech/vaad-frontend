import { AuthLayout } from "@vaad/auth/layout"
import type { ReactNode } from "react"

import { images } from "@/constants/images"

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout image={images.auth}>{children}</AuthLayout>
}
