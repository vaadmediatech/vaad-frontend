"use client"

import { downloadFileFromUrl } from "@vaad/lib"
import { useCallback, useState } from "react"

/** Downloads a remote file and exposes pending state for the triggering UI. */
export function useFileDownload() {
  const [isDownloading, setIsDownloading] = useState(false)

  const download = useCallback(async (url: string, filename: string) => {
    setIsDownloading(true)
    try {
      await downloadFileFromUrl(url, filename)
    } finally {
      setIsDownloading(false)
    }
  }, [])

  return { download, isDownloading }
}
