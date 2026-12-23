"use client"

import { formatCurrency } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@vaad/ui/components/sheet"

import { useCartBoards } from "../hooks/queries/use-cart-boards"
import { useCartStore } from "../store/cart-store"
import { CartItems } from "./cart-items"
import { ProceedToCheckout } from "./proceed-to-checkout"

export function CartDrawer({ onProceed }: { onProceed: () => void }) {
  const items = useCartStore((state) => state.items)
  const { subtotal } = useCartBoards(items)

  return (
    <SheetContent className="w-full sm:max-w-2xl!">
      <div className="flex items-center gap-3 p-5 pr-12 sm:p-8 sm:pr-12">
        <SheetTitle>
          <span className="text-2xl font-semibold">My Cart</span>
        </SheetTitle>
        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-micro-sm font-medium text-primary-foreground">
          {items.length}
        </span>
        <SheetDescription className="sr-only">
          Review your selected boards and booking dates.
        </SheetDescription>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-8">
        <CartItems />
      </div>
      <div className="mt-auto grid gap-4 p-5 sm:p-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="text-lg font-semibold">
            {subtotal === null ? "Unavailable" : formatCurrency(subtotal, { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <SheetClose render={<Button variant="outline-primary" />}>
            Continue booking
          </SheetClose>
          <ProceedToCheckout onProceed={onProceed} />
        </div>
      </div>
    </SheetContent>
  )
}
