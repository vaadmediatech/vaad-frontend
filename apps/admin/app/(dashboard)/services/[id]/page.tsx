import { notFound } from "next/navigation"

import { ServiceRequestDetailsPage } from "@/features/services/components/service-request-details"
import { getMockServiceRequest } from "@/features/services/data/mock-service-requests"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const request = getMockServiceRequest(id)
  if (!request) notFound()
  return <ServiceRequestDetailsPage request={request} />
}
