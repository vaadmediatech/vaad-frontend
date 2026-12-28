import type { Route } from "next"

import { publicRoutes } from "@/constants/routes"

export type SiteNavigationItem = {
  label: string
  href: Route
}

export const siteNavigation: {
  advertising: SiteNavigationItem[]
  primary: SiteNavigationItem[]
  services: SiteNavigationItem[]
} = {
  advertising: [
    { label: "Outdoor Advertising", href: publicRoutes.outdoorAdvertising },
    { label: "Transit Advertising", href: publicRoutes.transitAdvertising },
  ],
  primary: [
    { label: "About", href: publicRoutes.about },
    { label: "FAQs", href: publicRoutes.faqs },
    { label: "Explore", href: publicRoutes.explore },
    { label: "Contact", href: publicRoutes.contact },
    { label: "Blog", href: publicRoutes.blog },
  ],
  services: [
    { label: "Television", href: publicRoutes.service("television") },
    { label: "Radio", href: publicRoutes.service("radio") },
    { label: "Print", href: publicRoutes.service("print") },
    {
      label: "Digital marketing",
      href: publicRoutes.service("digital-marketing"),
    },
    { label: "ARCON Vetting", href: publicRoutes.arconVetting },
  ],
}
