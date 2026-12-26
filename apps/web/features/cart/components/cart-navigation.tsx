"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { icons } from "@/constants/icons"

import { useCartStore } from "../store/cart-store"

export function CartNavigation({ inverse = false }: { inverse?: boolean }) {
  const count = useCartStore((state) => state.items.length)

  const pathname = usePathname()
  const className = `${buttonVariants({
    variant: inverse ? "outline-inverse" : "outline",
    size: "icon",
    className: inverse ? "bg-white/10 hover:bg-white/20" : undefined,
  })} relative`
  const icon = (
    <>
      <icons.ShoppingCart />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-primary text-xs leading-none font-medium text-primary-foreground">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </>
  )

  if (pathname === "/cart") {
    return (
      <button
        type="button"
        className={className}
        aria-label={`Cart, ${count} items`}
      >
        {icon}
      </button>
    )
  }

  return (
    <Link
      href="/cart"
      className={className}
      aria-label={`Open cart, ${count} items`}
    >
      {icon}
    </Link>
  )
}
