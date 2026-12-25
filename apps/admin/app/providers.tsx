"use client"

import { createFileUploader, createSingleFileUploader } from "@vaad/api-client"
import { SessionProvider } from "@vaad/auth/client"
import { UploadProvider } from "@vaad/hooks/upload-provider"
import { AppProviders } from "@vaad/providers"
import type { ReactNode } from "react"

import { apiClient } from "@/lib/api"

const uploadFile = createFileUploader(apiClient)
const uploadSingleFile = createSingleFileUploader(apiClient)

export function AdminProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AppProviders>
        <UploadProvider upload={uploadFile} uploadSingle={uploadSingleFile}>
          {children}
        </UploadProvider>
      </AppProviders>
    </SessionProvider>
  )
}
