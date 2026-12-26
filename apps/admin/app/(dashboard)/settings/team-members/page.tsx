import { createPageMetadata } from "@vaad/seo"
import { redirect } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

export const metadata = createPageMetadata({
  title: "Team Members",
  description: "Opening the VAAD Admin team management page.",
})

export default function Page() {
  redirect(adminRoutes.rolesPermissions)
}
