"use client"

import { useEffect, useRef, useState } from "react"

import {
  type UploadFile,
  type UploadFileRequest,
  useUploadTransport,
} from "./upload-provider"

export type {
  UploadFile,
  UploadFileRequest,
  UploadStatus,
} from "./upload-provider"

export type MultipleFileUploadOptions = {
  initialUrls?: string[]
  upload?: UploadFileRequest
}

/** Tracks independent uploads using the application's configured transport. */
export function useMultipleFileUpload({
  initialUrls = [],
  upload: customUpload,
}: MultipleFileUploadOptions = {}) {
  const transport = useUploadTransport()
  const upload = customUpload ?? transport
  const [files, setFiles] = useState<UploadFile[]>(() =>
    initialUrls.map((url, index) => ({
      id: `initial-${index}`,
      source: url,
      url,
      status: "complete",
      progress: 100,
    }))
  )
  const filesRef = useRef(files)
  const controllers = useRef(new Map<string, AbortController>())
  const previewUrls = useRef(new Map<string, string>())
  const sequence = useRef(0)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    const active = controllers.current
    return () => {
      mounted.current = false
      active.forEach((controller) => controller.abort())
      active.clear()
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url))
      previewUrls.current.clear()
    }
  }, [])

  function update(updater: (current: UploadFile[]) => UploadFile[]) {
    if (!mounted.current) return
    const next = updater(filesRef.current)
    filesRef.current = next
    setFiles(next)
  }

  function patch(id: string, changes: Partial<UploadFile>) {
    update((current) =>
      current.map((file) => (file.id === id ? { ...file, ...changes } : file))
    )
  }

  async function start(id: string, file: File) {
    if (controllers.current.has(id)) return
    const controller = new AbortController()
    controllers.current.set(id, controller)
    patch(id, { status: "uploading", progress: 0, error: undefined })
    try {
      const url = await upload(file, controller.signal, (percent) => {
        if (
          !controller.signal.aborted &&
          controllers.current.get(id) === controller
        )
          patch(id, { progress: Math.max(0, Math.min(100, percent)) })
      })
      if (
        !controller.signal.aborted &&
        controllers.current.get(id) === controller
      )
        patch(id, {
          status: "complete",
          progress: 100,
          ...(typeof url === "string" ? { url } : url),
        })
    } catch (error) {
      if (
        !controller.signal.aborted &&
        controllers.current.get(id) === controller
      )
        patch(id, {
          status: "error",
          error: error instanceof Error ? error.message : "Upload failed.",
        })
    } finally {
      if (controllers.current.get(id) === controller)
        controllers.current.delete(id)
    }
  }

  function addFiles(incoming: File[]) {
    const added = incoming.map((source) => {
      const id = `file-${++sequence.current}`
      const previewUrl = URL.createObjectURL(source)
      previewUrls.current.set(id, previewUrl)
      return {
        id,
        source,
        previewUrl,
        status: "uploading" as const,
        progress: 0,
      }
    })
    update((current) => [...current, ...added])
    added.forEach((file) => void start(file.id, file.source))
  }

  function cancel(id: string) {
    const controller = controllers.current.get(id)
    if (!controller) return
    controllers.current.delete(id)
    controller.abort()
    patch(id, { status: "cancelled" })
  }

  function retry(id: string) {
    const file = filesRef.current.find((item) => item.id === id)
    if (
      file &&
      typeof file.source !== "string" &&
      (file.status === "error" || file.status === "cancelled")
    )
      void start(id, file.source)
  }

  function remove(id: string) {
    cancel(id)
    const previewUrl = previewUrls.current.get(id)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrls.current.delete(id)
    update((current) => current.filter((file) => file.id !== id))
  }

  function replaceUrls(urls: string[]) {
    controllers.current.forEach((controller) => controller.abort())
    controllers.current.clear()
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url))
    previewUrls.current.clear()
    update(() =>
      urls.map((url) => ({
        id: `file-${++sequence.current}`,
        source: url,
        url,
        status: "complete",
        progress: 100,
      }))
    )
  }

  function clear() {
    replaceUrls([])
  }

  return {
    files,
    addFiles,
    retry,
    cancel,
    remove,
    clear,
    replaceUrls,
    cancelAll: () => [...controllers.current.keys()].forEach(cancel),
    isUploading: files.some((file) => file.status === "uploading"),
    hasUnresolvedFiles: files.some((file) => file.status !== "complete"),
  }
}
