"use client"

import { createContext, type ReactNode, useContext } from "react"

export type UploadFileRequest = (
  file: File,
  signal: AbortSignal,
  onProgress: (percent: number) => void
) => Promise<string | { url: string; previewUrl?: string }>

export type UploadStatus = "uploading" | "complete" | "error" | "cancelled"

export type UploadFile = {
  id: string
  source: File | string
  status: UploadStatus
  progress: number
  url?: string
  previewUrl?: string
  error?: string
}

const UploadContext = createContext<UploadFileRequest | null>(null)
const SingleUploadContext = createContext<UploadFileRequest | null>(null)

export function UploadProvider({
  upload,
  uploadSingle,
  children,
}: {
  upload: UploadFileRequest
  uploadSingle?: UploadFileRequest
  children: ReactNode
}) {
  return (
    <UploadContext.Provider value={upload}>
      <SingleUploadContext.Provider value={uploadSingle ?? null}>
        {children}
      </SingleUploadContext.Provider>
    </UploadContext.Provider>
  )
}

export function useUploadTransport() {
  const upload = useContext(UploadContext)
  if (!upload)
    throw new Error("useMultipleFileUpload requires an UploadProvider.")
  return upload
}

export function useSingleUploadTransport() {
  const upload = useContext(SingleUploadContext)
  if (!upload)
    throw new Error(
      "useSingleFileUpload requires an UploadProvider configured with uploadSingle."
    )
  return upload
}
