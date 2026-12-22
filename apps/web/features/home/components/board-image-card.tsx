"use client"

import type { PublicBoard } from "@vaad/billboards"
import { ShimmerImage } from "@vaad/ui/components/image"
import { cn } from "@vaad/ui/lib/utils"

import { BoardActionButton } from "@/features/billboards/components/board-action-button"
import { BoardAvailability } from "@/features/billboards/components/board-availability"

export function BoardImageCard({
  board,
  variant,
  className,
}: {
  board: PublicBoard
  variant: "shelter" | "deal"
  className?: string
}) {
  const photo = board.photos?.[0]
  if (!photo) return null

  return (
    <article
      className={cn(
        "relative flex min-w-0 flex-col justify-end overflow-hidden rounded-3xl bg-secondary text-white",
        variant === "shelter"
          ? "aspect-[1.65] min-h-40 md:aspect-auto md:min-h-56"
          : "aspect-[0.9]",
        className
      )}
    >
      <ShimmerImage
        src={photo}
        alt=""
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/10" />
      <div
        className={cn(
          "relative flex gap-3 p-4 md:p-6",
          variant === "shelter"
            ? "flex-wrap items-end justify-between"
            : "flex-wrap items-end justify-between"
        )}
      >
        <div className="min-w-0">
          <h3 className="font-semibold">{board.productType}</h3>
          {variant === "deal" && (
            <div className="mt-2">
              <BoardAvailability board={board} />
            </div>
          )}
        </div>
        <BoardActionButton status={board.status} />
      </div>
    </article>
  )
}
