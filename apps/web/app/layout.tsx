import "@vaad/ui/globals.css"

import { AppProviders } from "@vaad/providers"
import { poppins } from "@vaad/providers/fonts"
import { cn } from "@vaad/ui/lib/utils"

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
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
