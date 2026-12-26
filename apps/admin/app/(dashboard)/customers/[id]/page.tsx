import { createPageMetadata } from "@vaad/seo"

import { CustomerDetailsPage } from "@/features/customers/components/details/customer-details"

export const metadata = createPageMetadata({
  title: "Customer Details",
  description: "Review customer profile and account information.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerDetailsPage id={id} />
}
