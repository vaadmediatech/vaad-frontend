import { formatCurrency } from "@vaad/lib"
import { ShimmerImage } from "@vaad/ui/components/image"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { cn } from "@vaad/ui/lib/utils"
import { MapPin } from "lucide-react"
import { Route } from "next"
import Link from "next/link"

import { BoardActionButton } from "@/features/billboards/components/board-action-button"
import { getBoardPrice } from "@/features/billboards/lib/board-price"

import type {
  BoardCardProps,
  ExistingBoardCardProps,
  WatchlistBoardCardProps,
} from "../types"
import { BoardAvailability } from "./board-availability"
import { BoardFavorite } from "./board-favorite"

export function BoardCard(props: BoardCardProps) {
  if (props.variant === "watchlist") {
    return <WatchlistBoardCard board={props.board} action={props.action} />
  }

  return (
    <ExistingBoardCard
      board={props.board}
      variant={props.variant ?? "grid"}
      action={props.action}
    />
  )
}

function ExistingBoardCard({
  board,
  variant = "grid",
  action,
}: ExistingBoardCardProps) {
  const price = getBoardPrice(board).price
  const list = variant === "list"

  return (
    <article
      className={cn(
        "rounded-xl bg-muted p-3 text-foreground",
        list && "flex gap-4 bg-background p-3"
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/11] overflow-hidden rounded-lg bg-secondary",
          list && "w-2/5 max-w-64 shrink-0"
        )}
      >
        {board.photos?.[0] ? (
          <ShimmerImage
            src={board.photos[0]}
            alt={`${board.productType} billboard`}
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            No photo
          </div>
        )}
        {!list && (
          <div className="absolute top-2 left-2">
            <BoardAvailability board={board} />
          </div>
        )}
        <BoardFavorite id={board._id} favorite={board.favorite} />
      </div>
      <div
        className={cn(
          "mt-4 border-t border-border pt-4",
          list && "mt-0 min-w-0 flex-1 border-0 p-0"
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-lg font-semibold wrap-anywhere">
            <Link href={`/billboards/${board._id}`}>{board.productType}</Link>
          </h3>
          {list && <BoardAvailability board={board} />}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {[board.city, board.state].filter(Boolean).join(", ")}
        </p>
        <div
          className={cn(
            "mt-3 flex flex-wrap items-center justify-between gap-2",
            action && "grid grid-cols-1",
            list && "justify-start"
          )}
        >
          <p className="text-lg font-semibold wrap-anywhere">
            {formatCurrency(price, { maximumFractionDigits: 0 })}
            <span className="text-xs font-normal text-muted-foreground">
              /mo
            </span>
          </p>
          {action ? (
            <div className="flex flex-wrap gap-2 [&>*]:flex-1">{action}</div>
          ) : (
            <BoardActionButton
              path={`/billboards/${board._id}` as Route}
              status={board.status}
            />
          )}
        </div>
      </div>
    </article>
  )
}

function WatchlistBoardCard({ board, action }: WatchlistBoardCardProps) {
  const location = [board.city, board.state].filter(Boolean).join(", ")
  const price = board.currentPrice ?? board.price

  return (
    <article className="rounded-xl border border-border/60 bg-muted/60 p-3 text-foreground">
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-secondary">
        <Link
          href={`/billboards/${board._id}`}
          aria-label={`View ${board.productType} billboard details`}
          className="block size-full"
        >
          {board.photos?.[0] ? (
            <ShimmerImage
              src={board.photos[0]}
              alt={`${board.productType} billboard`}
              className="size-full"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
              No photo
            </div>
          )}
        </Link>
      </div>

      <div className="mt-2 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="min-w-0 text-sm font-semibold wrap-anywhere">
            <Link href={`/billboards/${board._id}`}>
              {board.productType || board.mediaType}
            </Link>
          </h3>
          <BoardAvailability board={board} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
          <p className="text-muted-foreground">{board.mediaType}</p>
          <p className="font-semibold">
            {formatCurrency(price, { maximumFractionDigits: 0 })}
            <span className="font-normal text-muted-foreground"> / month</span>
          </p>
        </div>

        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{location || board.locationAddress}</span>
        </p>

        {action && (
          <div className="grid grid-cols-2 gap-2 [&>*]:min-w-0">{action}</div>
        )}
      </div>
    </article>
  )
}

export function BoardCardSkeleton() {
  return (
    <div aria-hidden="true" className="rounded-xl bg-muted p-3">
      <div className="relative aspect-[16/11] overflow-hidden rounded-lg">
        <Skeleton className="h-full w-full" />
        <Skeleton className="absolute top-2 left-2 h-5 w-20" />
        <div className="absolute right-2 bottom-2 overflow-hidden rounded-full">
          <Skeleton className="size-7" />
        </div>
      </div>
      <div className="mt-4 border-t border-border pt-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="mt-2 h-4 w-1/3" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Skeleton className="h-6 w-2/5" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-28" />
          </div>
        </div>
      </div>
    </div>
  )
}
