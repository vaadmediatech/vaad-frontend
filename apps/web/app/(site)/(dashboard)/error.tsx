"use client"

import * as Sentry from "@sentry/nextjs"
import {
  ErrorPage,
  type ErrorPageProps,
} from "@vaad/ui/components/fallback-page"
import { useEffect } from "react"

export default function DashboardError({
  error,
  retry,
}: ErrorPageProps & { error: unknown }) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return <ErrorPage retry={retry} homeHref="/dashboard" />
}
