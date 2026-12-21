import { CustomerDetailsPage } from "@/features/customers/components/details/customer-details"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerDetailsPage id={id} />
}
