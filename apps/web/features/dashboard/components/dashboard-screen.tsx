"use client"

import { useSession } from "@vaad/auth/client"
import { Button } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import Link from "next/link"
import { useState } from "react"

import { useWatchlist } from "../hooks/queries/use-watchlist"

export function DashboardHome() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12">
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
          render={<Link href="/settings/profile" />}
        >
          My account
        </Button>
      </div>
    </main>
  )
}

export function WatchlistScreen() {
  const { data: session, status } = useSession()
  if (status === "loading") return <Loading label="Loading session…" />
  if (!session?.user?.id) return null
  return <WatchlistContent key={session.user.id} userId={session.user.id} />
}

function WatchlistContent({ userId }: { userId: string }) {
  const [page, setPage] = useState(1)
  const query = useWatchlist(userId, page)
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Watchlist</h1>
      {query.isPending ? (
        <Loading label="Loading watchlist…" />
      ) : query.isError ? (
        <p role="alert">{query.error.message}</p>
      ) : !query.data.foundItems.length ? (
        <p className="text-muted-foreground">
          You aren’t watching any boards yet.
        </p>
      ) : (
        query.data.foundItems.map(
          ({ billboard }) =>
            billboard && (
              <div
                key={billboard._id}
                className="rounded-xl border border-border p-4"
              >
                <Link
                  className="font-medium text-primary underline"
                  href={`/billboards/${billboard._id}`}
                >
                  {billboard.productType || billboard.mediaType}
                </Link>
                <p className="text-sm text-muted-foreground">
                  {billboard.locationAddress}, {billboard.city},{" "}
                  {billboard.state}
                </p>
              </div>
            )
        )
      )}
      <div className="flex gap-3">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          disabled={!query.data?.nextPage}
          onClick={() => setPage(query.data?.nextPage ?? page)}
        >
          Next
        </Button>
      </div>
    </main>
  )
}

export function AccountScreen() {
  const { data: session, status } = useSession()
  if (status === "loading") return <Loading label="Loading account…" />
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-6 py-12">
      <h1 className="text-3xl font-semibold">My account</h1>
      <p>{session?.user?.name}</p>
      <p className="text-muted-foreground">{session?.user?.email}</p>
    </main>
  )
}

export function TransactionsScreen() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-6 py-12">
      <h1 className="text-3xl font-semibold">Transactions</h1>
      <p className="text-muted-foreground">
        Transaction history is not available yet.
      </p>
    </main>
  )
}
