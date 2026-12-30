"use client"

import { useSession } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"

import { CustomerDashboardOverview } from "./customer-dashboard-overview"

export function CustomerDashboardPage() {
  const { data: session, status } = useSession()

  if (status === "loading")
    return <Loading className="min-h-64" label="Loading dashboard…" />
  if (!session?.user?.id) return null

  return <CustomerDashboardOverview userId={session.user.id} />
}
