import { Button } from "@vaad/ui/components/button"
import type { Metadata } from "next"
import Link from "next/link"

import { CartContent } from "@/features/cart/components/cart-content"

export const metadata: Metadata = { title: "My Cart" }

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-5xl flex-col py-12">
      <h1 className="px-5 text-3xl font-bold sm:px-8">My Cart</h1>
      <CartContent
        continueAction={
          <Button
            variant="outline-primary"
            render={<Link href="/#billboards" />}
          >
            Continue booking
          </Button>
        }
      />
    </main>
  )
}
