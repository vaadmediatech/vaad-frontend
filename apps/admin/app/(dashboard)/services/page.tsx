import { createPageMetadata } from "@vaad/seo"

import { ServicesPage } from "@/features/services/components/services-page"

export const metadata = createPageMetadata({
  title: "Services",
  description: "Review advertising service requests submitted to VAAD.",
})

export default function Page() {
  return <ServicesPage />
}
