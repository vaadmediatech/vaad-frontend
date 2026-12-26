import { notFound } from "next/navigation"

import { ArconVettingPage } from "@/features/marketing/components/arcon-vetting-page"
import { ServiceRequestPage } from "@/features/marketing/components/service-request-page"
import {
  arconVettingService,
  isMarketingService,
  marketingServices,
} from "@/features/marketing/data/services"

export function generateStaticParams() {
  return [
    ...Object.keys(marketingServices).map((service) => ({ service })),
    { service: "arcon-vetting" },
  ]
}

export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>
}) {
  const { service } = await params
  if (service === "arcon-vetting")
    return <ArconVettingPage {...arconVettingService} />
  if (!isMarketingService(service)) notFound()
  return <ServiceRequestPage {...marketingServices[service]} />
}
