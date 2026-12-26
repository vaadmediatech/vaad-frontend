import { createPageMetadata } from "@vaad/seo"
import { Button } from "@vaad/ui/components/button"
import type { Metadata } from "next"
import Link from "next/link"

import { ContentHero } from "@/components/content-hero"
import { CartContent } from "@/features/cart/components/cart-content"

export const metadata: Metadata = createPageMetadata({
  title: "My Cart",
  description: "Review selected billboards and booking dates in your cart.",
  noIndex: true,
})

export default function Page() {
  return (
    <>
      <ContentHero
        title="My Cart"
        description="Review your selected billboards and booking details."
      />
      <main className="mx-auto flex min-h-[65vh] max-w-5xl flex-col py-12">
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
    </>
  )
}
