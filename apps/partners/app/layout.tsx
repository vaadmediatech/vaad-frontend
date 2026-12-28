import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { createSiteMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { siteConfig } from "@/constants/site-config"

import { Providers } from "./providers"

export const metadata: Metadata = createSiteMetadata(siteConfig)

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
