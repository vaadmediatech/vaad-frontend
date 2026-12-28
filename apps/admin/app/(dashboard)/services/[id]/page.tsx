import { createPageMetadata } from "@vaad/seo"

import { ServiceRequestDetailsPage } from "@/features/services/components/service-request-details"

export const metadata = createPageMetadata({
  title: "Service Request Details",
  description: "Review the details and documents for a VAAD service request.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ServiceRequestDetailsPage id={id} />
}
