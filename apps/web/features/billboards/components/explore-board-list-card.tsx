"use client"

import type { PublicBoard } from "@vaad/billboards"
import { formatCurrency } from "@vaad/lib"
import { Button, buttonVariants } from "@vaad/ui/components/button"
import { ShimmerImage } from "@vaad/ui/components/image"
import { toast } from "@vaad/ui/components/notify"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { cn } from "@vaad/ui/lib/utils"
import { MapPin } from "lucide-react"
import Link from "next/link"

import { formatBookingDate } from "@/components/booking/date"
import { BoardAvailability } from "@/features/billboards/components/board-availability"
import { BoardFavorite } from "@/features/billboards/components/board-favorite"
import { getBoardPrice } from "@/features/billboards/lib/board-price"
import { useCartStore } from "@/features/cart/store/cart-store"

export function ExploreBoardListCard({ board }: { board: PublicBoard }) {
  const price = getBoardPrice(board).price

  return (
    <article className="group relative grid grid-cols-[30%_minmax(0,1fr)] gap-3 rounded-lg border border-transparent p-0 transition-colors hover:border-primary/40 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5 sm:p-0">
      <div className="relative aspect-square self-start overflow-hidden rounded-lg bg-muted sm:aspect-[205/189] sm:rounded-r-none">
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
        <BoardFavorite id={board._id} favorite={board.favorite} />
      </div>
      <div className="flex min-w-0 flex-col py-0.5 sm:py-1.5 sm:pr-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row">
          <h3 className="min-w-0 text-sm leading-5 font-semibold wrap-anywhere">
            <Link
              href={`/billboards/${board._id}`}
              className="after:absolute after:inset-0 after:rounded-lg"
            >
              {board.productType}
            </Link>
          </h3>
          <div className="relative z-10 shrink-0">
            <BoardAvailability board={board} />
          </div>
        </div>
        <p className="mt-1 flex items-start gap-1 text-xs text-muted-foreground">
          <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          <span>
            {board.locationAddress ||
              [board.city, board.state].filter(Boolean).join(", ")}
          </span>
        </p>
        <p className="mt-2 text-base font-semibold">
          {formatCurrency(price, { maximumFractionDigits: 0 })}
        </p>
        <div className="relative z-10 mt-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-2 pt-3 pb-1 max-sm:ml-[calc(-42.857%_-_1.07143rem)] sm:flex sm:flex-wrap">
          <ExploreBoardActions board={board} />
        </div>
      </div>
    </article>
  )
}

export function ExploreBoardActions({ board }: { board: PublicBoard }) {
  const addItem = useCartStore((state) => state.addItem)
  const price = getBoardPrice(board).price
  const canBook = board.status === "available" && board.bookable !== false

  function addToCart() {
    if (!canBook) return
    addItem({
      boardId: board._id,
      title: board.productType,
      location: [board.city, board.state].filter(Boolean).join(", "),
      photo: board.photos?.[0],
      months: 1,
      startDate: formatBookingDate(new Date()),
      price,
    })
    toast.success("Billboard added to your cart.")
  }

  return (
    <>
      <Button type="button" disabled={!canBook} onClick={addToCart}>
        Add to Cart
      </Button>
      <Link
        href={`/billboards/${board._id}`}
        className={cn(buttonVariants({ variant: "outline" }))}
      >
        View Details
      </Link>
    </>
  )
}

export function ExploreBoardListCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-[30%_minmax(0,1fr)] gap-3 rounded-lg p-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5 sm:p-0"
    >
      <Skeleton className="aspect-square sm:aspect-[205/189]" />
      <div className="flex min-w-0 flex-col py-0.5 sm:py-1.5 sm:pr-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row">
          <Skeleton className="h-5 w-36 max-w-[55%]" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="mt-2 h-4 w-48 max-w-[75%]" />
        <Skeleton className="mt-3 h-5 w-28" />
        <div className="mt-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-2 pt-3 pb-1 max-sm:ml-[calc(-42.857%_-_1.07143rem)] sm:flex">
          <Skeleton className="h-10 w-full sm:w-28" />
          <Skeleton className="h-10 w-full sm:w-28" />
        </div>
      </div>
    </div>
  )
}
