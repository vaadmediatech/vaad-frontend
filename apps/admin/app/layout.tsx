import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import type { Metadata } from "next"

import { AdminProviders } from "./providers"

export const metadata: Metadata = { title: "VAAD Admin" }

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
