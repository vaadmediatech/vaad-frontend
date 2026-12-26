import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import { createPageMetadata } from "@vaad/seo"
import { cn } from "@vaad/ui/lib/utils"

export const metadata = createPageMetadata({
  title: "Content Studio",
  description: "Manage VAAD+ website content.",
  noIndex: true,
})

export default function StudioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", "font-sans", poppins.variable)}
    >
      <body className="m-0">{children}</body>
    </html>
  )
}
