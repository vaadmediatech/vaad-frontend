import type { PublicBoard } from "@vaad/billboards"
import { formatCurrency } from "@vaad/lib"
import { ShimmerImage } from "@vaad/ui/components/image"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { cn } from "@vaad/ui/lib/utils"
import { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import { BoardActionButton } from "@/features/billboards/components/board-action-button"
import { getBoardPrice } from "@/features/billboards/lib/board-price"

import { BoardAvailability } from "./board-availability"
import { BoardFavorite } from "./board-favorite"

export type BoardCardVariant = "grid" | "list"

export type BoardCardProps = {
  board: PublicBoard
  variant?: BoardCardVariant
  action?: ReactNode
}

export function BoardCard({ board, variant = "grid", action }: BoardCardProps) {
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
