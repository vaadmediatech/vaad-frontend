import { createPageMetadata } from "@vaad/seo"
import { redirect } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

export const metadata = createPageMetadata({
  title: "Transaction Details",
  description: "Opening transaction details in VAAD Admin.",
})

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(adminRoutes.transactionDetails(id))
}
