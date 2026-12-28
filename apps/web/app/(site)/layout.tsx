import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { createSiteMetadata } from "@vaad/seo"
import { cn } from "@vaad/ui/lib/utils"

import { siteConfig } from "@/constants/site-config"

import { Providers } from "./providers"

export const metadata = createSiteMetadata(siteConfig)

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode
  modal: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", "font-sans", poppins.variable)}
    >
      <body>
        <Providers>
          {children}
          {modal}
        </Providers>
      </body>
    </html>
  )
}
