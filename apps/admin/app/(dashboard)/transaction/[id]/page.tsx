import { createPageMetadata } from "@vaad/seo"

import { TransactionDetailsPage } from "@/features/transactions/components/transaction-details-page"

export const metadata = createPageMetadata({
  title: "Transaction Details",
  description: "Review transaction information and payment status.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <TransactionDetailsPage id={id} />
}
