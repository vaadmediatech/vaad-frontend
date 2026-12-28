import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SavedBookingScreen } from "@/features/checkout/components/booking-screens"
import { orderIdSchema } from "@/features/checkout/schemas/checkout"

export const metadata: Metadata = createPageMetadata({
  title: "Booking Details",
  description: "Review your saved VAAD+ booking and its current status.",
  noIndex: true,
})

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{
    reference?: string | string[]
    trxref?: string | string[]
  }>
}) {
  const [{ id }, query] = await Promise.all([params, searchParams])
  if (!orderIdSchema.safeParse(id).success) notFound()
  const candidateReference = query.reference ?? query.trxref
  const paymentReference =
    typeof candidateReference === "string" ? candidateReference : undefined

  return <SavedBookingScreen id={id} paymentReference={paymentReference} />
}
