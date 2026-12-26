import { cookies } from "next/headers"
import type { ReactNode } from "react"

import { DashboardWorkspace } from "@/features/dashboard/components/dashboard-workspace"

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false"

  return (
    <DashboardWorkspace defaultOpen={defaultOpen}>
      {children}
    </DashboardWorkspace>
  )
}
