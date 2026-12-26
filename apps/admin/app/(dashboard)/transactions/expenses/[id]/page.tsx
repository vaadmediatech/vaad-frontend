import { ExpenseDetailsPage } from "@/features/expenses/components/expense-details-page"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ExpenseDetailsPage id={id} />
}
