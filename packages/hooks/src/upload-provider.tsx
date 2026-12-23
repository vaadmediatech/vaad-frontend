"use client"

import { createContext, type ReactNode, useContext } from "react"

export type UploadFileRequest = (
  file: File,
  signal: AbortSignal,
  onProgress: (percent: number) => void
) => Promise<string | { url: string; previewUrl?: string }>

const UploadContext = createContext<UploadFileRequest | null>(null)

export function UploadProvider({
  upload,
  children,
}: {
  upload: UploadFileRequest
  children: ReactNode
}) {
  return (
    <UploadContext.Provider value={upload}>{children}</UploadContext.Provider>
  )
}

export function useUploadTransport() {
  const upload = useContext(UploadContext)
  if (!upload)
    throw new Error("useMultipleFileUpload requires an UploadProvider.")
  return upload
}
