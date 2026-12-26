"use client"

import { formatCurrency } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import { ShimmerImage } from "@vaad/ui/components/image"
import { StartDatePicker } from "@vaad/ui/components/start-date-picker"
import { Trash2Icon } from "lucide-react"
import Link from "next/link"

import {
  formatBookingDate,
  isBookingDateInPast,
  parseBookingDate,
} from "@/components/booking/date"
import { DurationControl } from "@/components/booking/duration-control"
import { getBoardPrice } from "@/features/billboards/lib/board-price"

import { useCartBoards } from "../hooks/queries/use-cart-boards"
import { useCartStore } from "../store/cart-store"
import type { CartItem } from "../types"

export function CartItems() {
  const items = useCartStore((state) => state.items)

  const { boards } = useCartBoards(items)

  if (!items.length)
    return <p className="text-muted-foreground">Your cart is empty.</p>

  return (
    <div className="grid gap-6">
      {items.map((item) => (
        <CartItemRow
          key={item.boardId}
          item={item}
          board={boards[item.boardId]}
        />
      ))}
    </div>
  )
}

function CartItemRow({
  item,
  board,
}: {
  item: CartItem
  board:
    | Awaited<
        ReturnType<
          typeof import("@/features/billboards/services/actions/board-details").getBoardDetails
        >
      >
    | undefined
}) {
  const removeItem = useCartStore((state) => state.removeItem)
  const updateItem = useCartStore((state) => state.updateItem)

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-3 sm:gap-4">
      <div className="relative min-h-36 overflow-hidden rounded-l-xl bg-muted">
        {board?.photos?.[0] && (
          <ShimmerImage
            src={board.photos[0]}
            alt={item.title}
            className="absolute inset-0 size-full"
          />
        )}
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-3">
        <div className="flex flex-wrap items-start justify-between gap-1">
          <Link
            className="text-body-lg font-medium"
            href={`/billboards/${item.boardId}`}
          >
            {item.title}
          </Link>
          <p className="text-body-xl font-semibold">
            {board
              ? formatCurrency(getBoardPrice(board).price, {
                  maximumFractionDigits: 0,
                })
              : "Price unavailable"}
          </p>
        </div>
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DurationControl
              months={item.months}
              onChange={(months) => updateItem(item.boardId, { months })}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Remove ${item.title}`}
              onClick={() => removeItem(item.boardId)}
            >
              <Trash2Icon className="text-destructive" />
            </Button>
          </div>
          <div className="space-y-1.5">
            <StartDatePicker
              value={
                item.startDate ? parseBookingDate(item.startDate) : undefined
              }
              onChange={(date) =>
                updateItem(item.boardId, { startDate: formatBookingDate(date) })
              }
              invalid={!!item.startDate && isBookingDateInPast(item.startDate)}
            />
            {item.startDate && isBookingDateInPast(item.startDate) && (
              <p className="text-xs text-destructive">
                This start date has passed. Choose a new date to continue.
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
