"use client"

import { useSession } from "@vaad/auth/client"
import { Button } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import Link from "next/link"

import { dashboardRoutes } from "@/constants/dashboard-navigation"

export function DashboardHome() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-12">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline-primary"
          render={<Link href="/dashboard/bookings" />}
        >
          My bookings
        </Button>
        <Button
          variant="outline-primary"
          render={<Link href="/dashboard/transactions" />}
        >
          Transactions
        </Button>
        <Button
          variant="outline-primary"
          render={<Link href="/dashboard/watchlist" />}
        >
          Watchlist
        </Button>
        <Button
          variant="outline-primary"
          render={<Link href={dashboardRoutes.settings} />}
        >
          My account
        </Button>
      </div>
    </main>
  )
}

export function AccountScreen() {
  const { data: session, status } = useSession()
  if (status === "loading") return <Loading label="Loading account…" />
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-4 py-12">
      <h1 className="text-3xl font-semibold">My account</h1>
      <p>{session?.user?.name}</p>
      <p className="text-muted-foreground">{session?.user?.email}</p>
    </main>
  )
}

export function TransactionsScreen() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-4 py-12">
      <h1 className="text-3xl font-semibold">Transactions</h1>
      <p className="text-muted-foreground">
        Transaction history is not available yet.
      </p>
    </main>
  )
}
