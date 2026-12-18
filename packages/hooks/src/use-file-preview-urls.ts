"use client"

import { useEffect, useRef, useState } from "react"

/** Owns object URLs for local files until they are removed or the view unmounts. */
export function useFilePreviewUrls(
  files: { id: string; source: File | string }[]
) {
  const urls = useRef(new Map<string, { file: File; url: string }>())
  const [localUrls, setLocalUrls] = useState<Record<string, string>>({})

  useEffect(() => {
    const current = urls.current
    let changed = false
    for (const [id, entry] of current) {
      if (!files.some((file) => file.id === id && file.source === entry.file)) {
        URL.revokeObjectURL(entry.url)
        current.delete(id)
        changed = true
      }
    }
    for (const { id, source } of files) {
      if (typeof source !== "string" && !current.has(id)) {
        current.set(id, { file: source, url: URL.createObjectURL(source) })
        changed = true
      }
    }
    if (changed)
      setLocalUrls(
        Object.fromEntries([...current].map(([id, entry]) => [id, entry.url]))
      )
  }, [files])

  useEffect(() => {
    const current = urls.current
    return () => {
      current.forEach(({ url }) => URL.revokeObjectURL(url))
      current.clear()
    }
  }, [])

  return localUrls
}
