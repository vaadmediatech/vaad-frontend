import { notFound } from "next/navigation"

import { MarketingPage } from "@/features/marketing/components/marketing-page"
import {
  isMarketingService,
  marketingServices,
} from "@/features/marketing/data/services"

export function generateStaticParams() {
  return Object.keys(marketingServices).map((service) => ({ service }))
}

export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>
}) {
  const { service } = await params
  if (!isMarketingService(service)) notFound()
  return <MarketingPage {...marketingServices[service]} />
}
