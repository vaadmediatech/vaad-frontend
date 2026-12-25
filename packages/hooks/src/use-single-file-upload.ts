"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { type UploadFile, useSingleUploadTransport } from "./upload-provider"

/** Tracks one upload using the single-file transport configured by UploadProvider. */
export function useSingleFileUpload() {
  const uploadTransport = useSingleUploadTransport()
  const [file, setFile] = useState<UploadFile | null>(null)
  const controller = useRef<AbortController | null>(null)
  const previewUrl = useRef<string | null>(null)
  const sequence = useRef(0)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
      controller.current = null
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
      previewUrl.current = null
    }
  }, [])

  const clear = useCallback(() => {
    controller.current?.abort()
    controller.current = null
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current = null
    if (mounted.current) setFile(null)
  }, [])

  const upload = useCallback(
    async (source: File) => {
      controller.current?.abort()
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)

      const id = `single-file-${++sequence.current}`
      const localPreview = URL.createObjectURL(source)
      const nextController = new AbortController()
      previewUrl.current = localPreview
      controller.current = nextController
      const initial: UploadFile = {
        id,
        source,
        previewUrl: localPreview,
        status: "uploading",
        progress: 0,
      }
      setFile(initial)

      try {
        const result = await uploadTransport(
          source,
          nextController.signal,
          (progress) => {
            if (
              mounted.current &&
              !nextController.signal.aborted &&
              controller.current === nextController
            )
              setFile((current) =>
                current?.id === id
                  ? {
                      ...current,
                      progress: Math.max(0, Math.min(100, progress)),
                    }
                  : current
              )
          }
        )
        const uploaded = typeof result === "string" ? { url: result } : result
        if (
          mounted.current &&
          !nextController.signal.aborted &&
          controller.current === nextController
        )
          setFile({
            ...initial,
            ...uploaded,
            status: "complete",
            progress: 100,
          })
        return uploaded
      } catch (error) {
        if (
          mounted.current &&
          !nextController.signal.aborted &&
          controller.current === nextController
        )
          setFile({
            ...initial,
            status: "error",
            error: error instanceof Error ? error.message : "Upload failed.",
          })
        throw error
      } finally {
        if (controller.current === nextController) controller.current = null
      }
    },
    [uploadTransport]
  )

  const retry = useCallback(() => {
    if (
      file &&
      typeof file.source !== "string" &&
      (file.status === "error" || file.status === "cancelled")
    )
      return upload(file.source)
    return Promise.resolve(undefined)
  }, [file, upload])

  const cancel = useCallback(() => {
    if (!controller.current) return
    const active = controller.current
    controller.current = null
    active.abort()
    setFile((current) =>
      current?.status === "uploading"
        ? { ...current, status: "cancelled" }
        : current
    )
  }, [])

  return {
    file,
    upload,
    retry,
    cancel,
    clear,
    isUploading: file?.status === "uploading",
  }
}
