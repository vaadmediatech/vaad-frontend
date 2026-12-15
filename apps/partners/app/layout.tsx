import "@vaad/ui/globals.css"

import { AppProviders } from "@vaad/providers"
import { poppins } from "@vaad/providers/fonts"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "VAAD Media Partners" }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
