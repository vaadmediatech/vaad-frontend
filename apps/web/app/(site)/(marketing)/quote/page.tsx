import { createPageMetadata } from "@vaad/seo"

import { ServiceRequestPage } from "@/features/marketing/components/service-request-page"

export const metadata = createPageMetadata({
  title: "Get a Quick Advertising Quote",
  description:
    "Tell us about your campaign and get help finding the right advertising options for your goals.",
  path: "/quote",
})

export default function Page() {
  return (
    <ServiceRequestPage
      title="Get a Quick Quote"
      description="Request a quote for your outdoor advertising or print campaign."
    />
  )
}
