import { cookies } from "next/headers"
import type { ReactNode } from "react"

import { AdminDashboard } from "@/components/dashboard/admin-dashboard"

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false"
  return <AdminDashboard defaultOpen={defaultOpen}>{children}</AdminDashboard>
}
