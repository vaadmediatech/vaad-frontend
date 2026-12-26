"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@vaad/ui/components/sheet"
import { useRouter } from "next/navigation"

import { useCartStore } from "../store/cart-store"
import { CartContent } from "./cart-content"

export function CartDrawer() {
  const router = useRouter()
  const count = useCartStore((state) => state.items.length)

  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) router.back()
      }}
    >
      <SheetContent bordered={false} className="w-full sm:max-w-2xl!">
        <div className="flex items-center gap-3 p-5 pr-12 sm:p-8 sm:pr-12">
          <SheetTitle>
            <span className="text-2xl font-semibold">My Cart</span>
          </SheetTitle>
          <span className="flex size-6 items-center justify-center rounded-full bg-primary text-micro-sm font-medium text-primary-foreground">
            {count}
          </span>
          <SheetDescription className="sr-only">
            Review your selected boards and booking dates.
          </SheetDescription>
        </div>
        <CartContent
          continueAction={
            <SheetClose render={<Button variant="outline-primary" />}>
              Continue booking
            </SheetClose>
          }
        />
      </SheetContent>
    </Sheet>
  )
}
