import { createPageMetadata } from "@vaad/seo"
import type { Metadata, Route } from "next"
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>
}): Promise<Metadata> {
  const { service } = await params
  if (service === "arcon-vetting")
    return createPageMetadata({
      title: arconVettingService.title,
      description: arconVettingService.description,
      path: "/services/arcon-vetting" as Route,
    })
  if (!isMarketingService(service)) return { title: "Service not found" }
  const details = marketingServices[service]
  return createPageMetadata({
    title: `${details.title} Advertising`,
    description: details.description,
    path: `/services/${service}` as Route,
  })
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
