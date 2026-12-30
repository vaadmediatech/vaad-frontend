"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
} from "@vaad/ui/components/item"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import Link from "next/link"

import { BoardAvailability } from "@/features/billboards/components/board-availability"
import { useWatchlist } from "@/features/dashboard/watchlist/hooks/queries/use-watchlist"

export function WatchBoardList({ userId }: { userId: string }) {
  const query = useWatchlist(userId, { search: "", availability: "all" })
  const boards = query.watchedBoards.slice(0, 5)

  return (
    <DashboardSection>
      <DashboardSectionHeader
        title="Watch Board List"
        action={
          <Button
            variant="link"
            nativeButton={false}
            render={<Link href="/dashboard/watchlist" />}
          >
            View all
          </Button>
        }
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <Loading className="min-h-48" label="Loading watchlist…" />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : boards.length ? (
          <ItemGroup spacing="none">
            {boards.map((board, index) => (
              <div key={board._id}>
                <Item
                  size="comfortable"
                  render={<Link href={`/billboards/${board._id}`} />}
                >
                  <ItemContent>
                    <ItemTitle>
                      {board.productType || board.mediaType}
                    </ItemTitle>
                    <ItemDescription>
                      {[board.city, board.state].filter(Boolean).join(", ")}
                    </ItemDescription>
                  </ItemContent>
                  <BoardAvailability board={board} />
                </Item>
                {index < boards.length - 1 && (
                  <ItemSeparator variant="subtle" className="my-0" />
                )}
              </div>
            ))}
          </ItemGroup>
        ) : (
          <EmptyState
            className="min-h-48"
            media={null}
            title="Your Watchlist Is Empty"
            description="Add billboards to your watchlist to keep track of them and get notified when they become available."
          />
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
