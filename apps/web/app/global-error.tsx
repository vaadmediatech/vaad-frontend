"use client"

import "@vaad/ui/globals.css"

import * as Sentry from "@sentry/nextjs"
import { poppins } from "@vaad/providers/fonts"
import { ErrorPage } from "@vaad/ui/components/fallback-page"
import { useEffect } from "react"

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased`}>
      <body>
        <ErrorPage retry={retry} />
      </body>
    </html>
  )
}
