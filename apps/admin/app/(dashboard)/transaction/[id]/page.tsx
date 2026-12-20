import { TransactionDetailsPage } from "@/features/transactions/components/transaction-details-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <TransactionDetailsPage id={id} />
}
