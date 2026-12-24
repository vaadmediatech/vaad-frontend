"use client"

import "@vaad/ui/globals.css"

import { poppins } from "@vaad/providers/fonts"
import {
  ErrorPage,
  type ErrorPageProps,
} from "@vaad/ui/components/fallback-page"

export default function GlobalError({ retry }: ErrorPageProps) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <ErrorPage retry={retry} />
      </body>
    </html>
  )
}
