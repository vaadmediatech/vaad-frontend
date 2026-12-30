"use client"

import { useSession } from "@vaad/auth/client"
import { Button, buttonVariants } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { Loading } from "@vaad/ui/components/loading"
import { SearchInput } from "@vaad/ui/components/search-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { XIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { BoardCard } from "@/features/billboards/components/board-card"

import {
  isWatchlistAvailabilityFilter,
  watchlistAvailabilityOptions,
} from "../constants/watchlist-options"
import { useRemoveFromWatchlist } from "../hooks/mutations/use-remove-from-watchlist"
import { useWatchlist } from "../hooks/queries/use-watchlist"
import { useWatchlistParams } from "../hooks/use-watchlist-params"
import type {
  BookBillboardActionProps,
  WatchedBillboard,
  WatchlistPageContentProps,
  WatchlistStatProps,
} from "../types"

export function WatchlistPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <Loading className="min-h-64" label="Loading session…" />
  }

  if (!session?.user?.id) return null

  return <WatchlistContent userId={session.user.id} />
}

function WatchlistContent({ userId }: WatchlistPageContentProps) {
  const [{ search, availability }, setParams] = useWatchlistParams()
  const debouncedSearch = useDebouncedSearch(search)
  const filterActive = Boolean(debouncedSearch.trim()) || availability !== "all"
  const {
    data,
    hasNextPage,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    isPending,
    isRefetchError,
    requestNextPage,
    refetch,
    setSentinelNode,
    totalSaved,
    resultCount,
    unavailableCount,
    availableCount,
    watchedBoards,
  } = useWatchlist(userId, { search: debouncedSearch, availability })
  const removeMutation = useRemoveFromWatchlist(userId)
  const [boardToRemove, setBoardToRemove] = useState<WatchedBillboard | null>(
    null
  )
  const updateSearch = (value: string) => {
    void setParams({ search: value })
  }

  return (
    <>
      <DashboardPageHeader title="My Watchlist" />

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-card p-3 sm:grid-cols-3">
        <WatchlistStat label="Total Saved" value={totalSaved} />
        <WatchlistStat label="Available" value={availableCount} />
        <WatchlistStat label="Unavailable" value={unavailableCount} />
      </div>

      <DashboardSection className="min-h-[18rem]">
        <DashboardSectionHeader
          title="Watched Billboards"
          className="grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div className="col-span-full grid w-full grid-cols-[minmax(0,1fr)_auto] gap-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:w-auto">
            <SearchInput
              value={search}
              onValueChange={updateSearch}
              placeholder="Search"
              maxLength={100}
              groupClassName="sm:w-64"
            />
            <Select
              value={availability}
              onValueChange={(value) => {
                if (value && isWatchlistAvailabilityFilter(value)) {
                  void setParams({ availability: value })
                }
              }}
            >
              <SelectTrigger
                aria-label="Filter by availability"
                className="w-full sm:w-auto"
              >
                <SelectValue>
                  {
                    watchlistAvailabilityOptions.find(
                      (option) => option.value === availability
                    )?.label
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {watchlistAvailabilityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </DashboardSectionHeader>
        <DashboardSectionContent>
          {isPending ? (
            <Loading className="min-h-64" label="Loading watchlist…" />
          ) : isError && !data ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center">
              <p role="alert" className="text-sm text-destructive">
                We couldn’t load your watchlist. Please try again.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void refetch()}
              >
                Try again
              </Button>
            </div>
          ) : totalSaved === 0 && !filterActive ? (
            <EmptyState
              className="min-h-64"
              media={null}
              title="No saved billboards found"
              description="Explore billboards and add the ones you’re interested in to your watchlist."
            />
          ) : resultCount === 0 && filterActive ? (
            <EmptyState
              className="min-h-64"
              media={null}
              title="No matching billboards found"
              description="Try changing your search or availability filter."
            />
          ) : watchedBoards.length === 0 &&
            hasNextPage &&
            !isFetchNextPageError ? (
            <Loading className="min-h-64" label="Loading watchlist…" />
          ) : watchedBoards.length === 0 ? (
            <EmptyState
              className="min-h-64"
              media={null}
              title={
                isFetchNextPageError
                  ? filterActive
                    ? "Search results may be incomplete"
                    : "Your watchlist may be incomplete"
                  : "Your saved billboards are no longer available"
              }
              description={
                isFetchNextPageError
                  ? "We couldn’t load the rest of your watchlist. Try again to finish loading."
                  : "These saved billboards may have been removed."
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {watchedBoards.map((board) => (
                <BoardCard
                  key={board._id}
                  board={board}
                  variant="watchlist"
                  action={
                    <>
                      <Button
                        type="button"
                        variant="secondary"
                        className="w-full"
                        disabled={removeMutation.isPending}
                        onClick={() => setBoardToRemove(board)}
                      >
                        Remove
                      </Button>
                      <BookBillboardAction board={board} />
                    </>
                  }
                />
              ))}
            </div>
          )}

          {isRefetchError && data && (
            <div className="mt-4 flex items-center justify-center gap-3 text-sm">
              <p role="alert" className="text-destructive">
                Your watchlist couldn’t be refreshed.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void refetch()}
              >
                Try again
              </Button>
            </div>
          )}

          {isFetchNextPageError && (
            <div className="mt-4 flex items-center justify-center gap-3 text-sm">
              <p role="alert" className="text-destructive">
                More billboards couldn’t be loaded.
              </p>
              <Button type="button" variant="outline" onClick={requestNextPage}>
                Try again
              </Button>
            </div>
          )}

          {isFetchingNextPage && (
            <Loading className="mt-5" label="Loading more watchlist....." />
          )}
          <div ref={setSentinelNode} aria-hidden="true" className="h-px" />
        </DashboardSectionContent>
      </DashboardSection>
      <ConfirmDialog
        open={boardToRemove !== null}
        onOpenChange={(open) => {
          if (!open) setBoardToRemove(null)
        }}
        title="Remove from Watchlist?"
        description="Are you sure you want to remove this billboard from your Watchlist? You will no longer receive availability notifications for it."
        icon={<XIcon aria-hidden="true" />}
        cancelLabel="Cancel"
        confirmLabel="Yes, Remove"
        destructive
        onConfirm={async () => {
          if (boardToRemove) {
            await removeMutation.mutateAsync(boardToRemove._id)
          }
        }}
      />
    </>
  )
}

function WatchlistStat({ label, value }: WatchlistStatProps) {
  return (
    <Stat>
      <StatLabel>{label}</StatLabel>
      <StatValue>{value}</StatValue>
    </Stat>
  )
}

function BookBillboardAction({ board }: BookBillboardActionProps) {
  const bookable = board.status === "available" && board.bookable !== false
  if (!bookable) {
    return (
      <Button type="button" className="w-full" disabled>
        Book billboard
      </Button>
    )
  }

  return (
    <Link
      href={`/billboards/${board._id}`}
      className={buttonVariants({ className: "w-full" })}
    >
      Book billboard
    </Link>
  )
}
