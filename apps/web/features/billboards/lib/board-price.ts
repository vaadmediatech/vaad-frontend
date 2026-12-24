import type { PublicBoardDetails } from "@vaad/billboards"

/** Resolve an active discount using the API price when supplied. */
export function getBoardPrice(board: PublicBoardDetails, now = Date.now()) {
  const discount = board.discount
  const endsAt = discount ? Date.parse(discount.endsAt) : NaN
  if (
    !discount ||
    !Number.isFinite(endsAt) ||
    endsAt <= now ||
    discount.value <= 0
  ) {
    return { price: board.price, original: null }
  }
  const calculated =
    discount.type === "PERCENTAGE"
      ? board.price * (1 - discount.value / 100)
      : board.price - discount.value
  const price =
    board.currentPrice ?? board.discountedPrice ?? Math.max(0, calculated)
  return price >= 0 && price < board.price
    ? { price, original: board.price }
    : { price: board.price, original: null }
}
