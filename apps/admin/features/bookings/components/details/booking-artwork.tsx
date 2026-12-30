"use client"

import { AttachmentPreviewList } from "@vaad/ui/components/attachment-preview-list"

function fileName(url: string) {
  try {
    return decodeURIComponent(
      new URL(url).pathname.split("/").pop() || "Artwork"
    )
  } catch {
    return "Artwork"
  }
}

export function BookingArtwork({ files }: { files: string[] }) {
  const validFiles = files.filter((file) => /^https?:\/\//i.test(file))
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">
        Upload artwork
      </p>
      <AttachmentPreviewList
        files={validFiles.map((url) => ({ url, name: fileName(url) }))}
        emptyMessage="No artwork available"
        download
      />
    </div>
  )
}
