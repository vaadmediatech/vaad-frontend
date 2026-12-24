"use client"

import { formatCurrency } from "@vaad/lib"
import type { ReactNode } from "react"

import { useCartBoards } from "../hooks/queries/use-cart-boards"
import { useCartStore } from "../store/cart-store"
import { CartItems } from "./cart-items"
import { ProceedToCheckout } from "./proceed-to-checkout"

/** Shared cart contents for the full page and intercepted drawer. */
export function CartContent({ continueAction }: { continueAction: ReactNode }) {
  const items = useCartStore((state) => state.items)
  const { subtotal } = useCartBoards(items)

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-8">
        <CartItems />
      </div>
      <div className="mt-auto grid gap-4 p-5 sm:p-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="text-lg font-semibold">
            {subtotal === null
              ? "Unavailable"
              : formatCurrency(subtotal, { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {continueAction}
          <ProceedToCheckout />
        </div>
      </div>
    </>
  )
}
