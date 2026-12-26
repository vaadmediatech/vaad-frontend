import type { Route } from "next"

import type { MarketingService } from "@/features/marketing/data/services"

export type SiteNavigationItem = {
  label: string
  href:
    Route | Route<`/services/${MarketingService}`> | "/services/arcon-vetting"
}

export const siteNavigation: {
  outdoor: SiteNavigationItem
  primary: SiteNavigationItem[]
  services: SiteNavigationItem[]
} = {
  outdoor: { label: "Outdoor Advertising", href: "/#billboards" },
  primary: [
    { label: "About", href: "/about" },
    { label: "FAQs", href: "/faqs" },
    { label: "Partner", href: "/partner" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
  ],
  services: [
    { label: "Television", href: "/services/television" },
    { label: "Radio", href: "/services/radio" },
    { label: "Print", href: "/services/print" },
    { label: "Digital marketing", href: "/services/digital-marketing" },
    { label: "ARCON Vetting", href: "/services/arcon-vetting" },
  ],
}
