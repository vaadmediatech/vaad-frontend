import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { createSiteMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { env } from "../env"
import { Providers } from "./providers"

export const metadata: Metadata = createSiteMetadata({
  name: "VAAD Media Partners",
  title: "VAAD Media Partners",
  titleTemplate: "%s | VAAD Media Partners",
  description:
    "Manage your VAAD media partner profile and billboard campaigns.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
