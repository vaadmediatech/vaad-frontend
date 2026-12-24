"use client"

import { useQueries } from "@tanstack/react-query"

import { getBoardPrice } from "@/features/billboards/lib/board-price"
import { getCartBoard } from "@/features/billboards/services/actions/get-cart-board"

import type { CartItem } from "../../types"

/** Refresh board display data instead of relying on persisted signed photos and prices. */
export function useCartBoards(items: CartItem[]) {
  const queries = useQueries({
    queries: items.map((item) => ({
      queryKey: ["cart-board", item.boardId],
      queryFn: () => getCartBoard(item.boardId),
      staleTime: 0,
      retry: 1,
    })),
  })
  const boards = Object.fromEntries(
    items.map((item, index) => [item.boardId, queries[index]?.data])
  )
  const hasAllPrices = items.every((item) => !!boards[item.boardId])
  const subtotal = hasAllPrices
    ? items.reduce(
        (sum, item) =>
          sum + getBoardPrice(boards[item.boardId]!).price * item.months,
        0
      )
    : null
  return { boards, subtotal }
}
