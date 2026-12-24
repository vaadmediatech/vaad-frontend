import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { NotFoundPage } from "@vaad/ui/components/fallback-page"

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <NotFoundPage />
      </body>
    </html>
  )
}
