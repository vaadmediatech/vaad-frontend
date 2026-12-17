import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { cn } from "@vaad/ui/lib/utils"

import { Providers } from "./providers"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", "font-sans", poppins.variable)}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
