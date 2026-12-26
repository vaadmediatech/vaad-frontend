import { createPageMetadata } from "@vaad/seo"

import { CartDrawer } from "@/features/cart/components/cart-drawer"

export const metadata = createPageMetadata({
  title: "My Cart",
  description: "Review selected billboards and booking dates in your cart.",
  noIndex: true,
})

export default function CartModalPage() {
  return <CartDrawer />
}
