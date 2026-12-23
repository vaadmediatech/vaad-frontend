import type { Metadata } from "next"

import { CartItems } from "@/features/cart/components/cart-items"
import { ProceedToCheckout } from "@/features/cart/components/proceed-to-checkout"

export const metadata: Metadata = { title: "My Cart" }

export default function Page() {
  return (
    <main className="mx-auto min-h-[50vh] max-w-[1600px] px-6 py-12 md:px-12 lg:px-20">
      <h1 className="mb-6 text-3xl font-bold">My Cart</h1>
      <CartItems />
      <div className="mt-6">
        <ProceedToCheckout />
      </div>
    </main>
  )
}
