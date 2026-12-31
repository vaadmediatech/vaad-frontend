"use client"

import { useCallback } from "react"

import { uploadRegistrationFile } from "../services/api"
import type { PartnerUploadKind } from "../types"

export function useRegistrationUpload(kind: PartnerUploadKind) {
  return useCallback(
    (file: File, signal: AbortSignal, onProgress: (percent: number) => void) =>
      uploadRegistrationFile(kind, file, signal, onProgress),
    [kind]
  )
}
