import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { NotFoundPage } from "@vaad/ui/components/fallback-page"

import { SiteFooter } from "@/components/site-footer/site-footer"
import { SiteHeader } from "@/components/site-header/site-header"

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <SiteHeader />
        <NotFoundPage />
        <SiteFooter />
      </body>
    </html>
  )
}
