"use client"

import { AttachmentAction } from "@vaad/ui/components/attachment"
import { toast } from "@vaad/ui/components/notify"
import { DownloadIcon } from "lucide-react"

export function MockDocumentDownloadButton({ fileName }: { fileName: string }) {
  return (
    <AttachmentAction
      size="icon-sm"
      aria-label={`Download ${fileName}`}
      title={`Download ${fileName}`}
      onClick={() =>
        toast.info(
          `${fileName} will be downloadable when the API is connected.`
        )
      }
    >
      <DownloadIcon />
    </AttachmentAction>
  )
}
