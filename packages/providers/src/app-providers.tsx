"use client"

import { QueryClientProvider } from "@tanstack/react-query"
import { TooltipProvider } from "@vaad/ui/components/tooltip"
import { TopLoader } from "@vaad/ui/components/top-loader"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { lazy, type ReactNode, Suspense } from "react"

import { getQueryClient } from "./query-client"

const Devtools =
  process.env.NODE_ENV === "development"
    ? lazy(() => import("./devtools"))
    : null

export type AppProvidersProps = { children: ReactNode }

export function AppProviders({ children }: AppProvidersProps) {
  const queryClient = getQueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <TooltipProvider>
          <TopLoader />
          {children}
        </TooltipProvider>
      </NuqsAdapter>
      {Devtools && (
        <Suspense fallback={null}>
          <Devtools />
        </Suspense>
      )}
    </QueryClientProvider>
  )
}
