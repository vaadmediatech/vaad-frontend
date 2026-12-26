import { createPageMetadata } from "@vaad/seo"

import { DiscountsPage } from "@/features/boards/components/discount/discounts-page"

export const metadata = createPageMetadata({
  title: "Discounts",
  description: "Review and manage billboard booking discounts.",
})

export default function Page() {
  return <DiscountsPage />
}
