import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { createSiteMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { env } from "@/env"

import { AdminProviders } from "./providers"

export const metadata: Metadata = createSiteMetadata({
  name: "VAAD Admin",
  title: "VAAD Admin",
  titleTemplate: "%s | VAAD Admin",
  description: "Manage VAAD campaigns, bookings, partners, and customers.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
  robots: { index: false, follow: false },
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <AdminProviders>{children}</AdminProviders>
      </body>
    </html>
  )
}
