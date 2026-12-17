import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import type { Metadata } from "next"

import { Providers } from "./providers"

export const metadata: Metadata = { title: "VAAD Media Partners" }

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
