"use client"

import type { PublicBoardDetails } from "@vaad/billboards"
import { Button } from "@vaad/ui/components/button"
import { toast } from "@vaad/ui/components/notify"
import { StartDatePicker } from "@vaad/ui/components/start-date-picker"
import type { Route } from "next"
import { useRouter } from "next/navigation"

import { formatBookingDate, parseBookingDate } from "@/components/booking/date"
import { DurationControl } from "@/components/booking/duration-control"
import { useBoardBookingParams } from "@/features/billboards/hooks/use-board-booking-params"
import { getBoardPrice } from "@/features/billboards/lib/board-price"
import { useCartStore } from "@/features/cart/store/cart-store"
import { serializeCheckoutIntent } from "@/features/checkout/utils/checkout-intent"

export function BoardBookingControls({ board }: { board: PublicBoardDetails }) {
  const router = useRouter()
  const [{ duration: months, startDate }, setBooking] = useBoardBookingParams()
  const addItem = useCartStore((state) => state.addItem)
  const bookable = board.status === "available" && board.bookable !== false

  function addToCart() {
    if (!bookable) return
    const date = startDate ?? formatBookingDate(new Date())
    if (date < formatBookingDate(new Date())) {
      toast.error("Select a start date today or later.")
      return
    }
    if (!startDate) void setBooking({ startDate: date })
    addItem({
      boardId: board._id,
      title: board.productType,
      location: [board.city, board.state].filter(Boolean).join(", "),
      photo: board.photos?.[0],
      months,
      startDate: date,
      price: getBoardPrice(board).price,
    })
  }

  function bookNow() {
    if (!bookable) return
    const date = startDate ?? formatBookingDate(new Date())
    if (date < formatBookingDate(new Date())) {
      toast.error("Select a start date today or later.")
      return
    }

    router.push(
      `/checkout${serializeCheckoutIntent({
        mode: "direct",
        billboardId: board._id,
        durationInMonths: months,
        startDate: date,
      })}` as Route
    )
  }

  return (
    <div className="mt-7">
      <h3 className="mb-3 text-micro font-medium">Duration</h3>
      <DurationControl
        months={months}
        onChange={(duration) => void setBooking({ duration })}
      />
      <div className="mt-4">
        <h3 className="mb-2 text-micro font-medium">Start date</h3>
        <StartDatePicker
          value={startDate ? parseBookingDate(startDate) : undefined}
          onChange={(date) =>
            void setBooking({ startDate: formatBookingDate(date) })
          }
        />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button type="button" onClick={bookNow} disabled={!bookable}>
          Book Now
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={addToCart}
          disabled={!bookable}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
