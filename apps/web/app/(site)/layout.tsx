import "@vaad/ui/globals.css"
import "../content.css"

import { poppins } from "@vaad/providers/fonts"
import { createSiteMetadata } from "@vaad/seo"
import { cn } from "@vaad/ui/lib/utils"

import { env } from "@/env"

import { Providers } from "./providers"

export const metadata = createSiteMetadata({
  name: "VAAD+",
  title: "VAAD+ | Outdoor Advertising",
  titleTemplate: "%s | VAAD+",
  description:
    "Discover billboard advertising and media services to put your brand in front of more people.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
})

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
