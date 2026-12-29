"use client"

import * as Sentry from "@sentry/nextjs"
import { ErrorPage } from "@vaad/ui/components/fallback-page"
import { useEffect } from "react"

export default function AppError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return <ErrorPage retry={retry} />
}
