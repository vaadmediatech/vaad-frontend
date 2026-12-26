"use client"

import {
  ErrorPage,
  type ErrorPageProps,
} from "@vaad/ui/components/fallback-page"

export default function DashboardError({ retry }: ErrorPageProps) {
  return <ErrorPage retry={retry} homeHref="/dashboard" />
}
