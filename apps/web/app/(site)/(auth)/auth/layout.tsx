import { AuthLayout } from "@vaad/auth/layout"
import { createPageMetadata } from "@vaad/seo"
import type { ReactNode } from "react"

import { images } from "@/constants/images"

export const metadata = createPageMetadata({
  title: "Account",
  description: "Access and manage your VAAD+ account.",
  noIndex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout image={images.auth}>{children}</AuthLayout>
}
