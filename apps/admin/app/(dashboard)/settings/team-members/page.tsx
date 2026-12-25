import { redirect } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"
export default function Page() {
  redirect(adminRoutes.rolesPermissions)
}
