import { createPageMetadata } from "@vaad/seo"

import { DiscountDetailsPage } from "@/features/boards/components/discount/discount-details"

export const metadata = createPageMetadata({
  title: "Discount Details",
  description: "Review discount terms and related billboard information.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <DiscountDetailsPage id={id} />
}
