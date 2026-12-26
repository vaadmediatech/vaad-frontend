import { createPageMetadata } from "@vaad/seo"

import { CreateDiscountPage } from "@/features/boards/components/discount/create-discount-page"

export const metadata = createPageMetadata({
  title: "Create Discount",
  description: "Create a discount for a VAAD billboard booking.",
})

export default function Page() {
  return <CreateDiscountPage />
}
