"use client"

import { Button } from "@vaad/ui/components/button"
import { Sheet, SheetTrigger } from "@vaad/ui/components/sheet"
import { useState } from "react"

import { icons } from "@/constants/icons"

import { useCartStore } from "../store/cart-store"
import { CartDrawer } from "./cart-drawer"

export function CartNavigation({ inverse = false }: { inverse?: boolean }) {
  const [open, setOpen] = useState(false)
  const count = useCartStore((state) => state.items.length)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant={inverse ? "outline-inverse" : "outline"}
            size="icon"
            className="relative"
            aria-label={`Open cart, ${count} items`}
          />
        }
      >
        <icons.ShoppingCart />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-primary text-xs leading-none font-medium text-primary-foreground">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </SheetTrigger>
      <CartDrawer onProceed={() => setOpen(false)} />
    </Sheet>
  )
}
