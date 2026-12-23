"use client"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "@vaad/ui/components/attachment"
import { DownloadIcon, FileIcon } from "lucide-react"

export function OrderArtwork({ files }: { files: string[] }) {
  const links = files.filter((file) => /^https?:\/\//i.test(file))
  if (!links.length) return null
  return (
    <section className="space-y-2">
      <h2 className="font-medium">Artwork</h2>
      {links.map((url, index) => {
        let name = "Artwork"
        try {
          name = decodeURIComponent(
            new URL(url).pathname.split("/").pop() || name
          )
        } catch {
          // Keep the fallback filename for malformed links.
        }
        return (
          <Attachment key={`${url}-${index}`} className="w-full flex-nowrap">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}</AttachmentTitle>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                size="sm"
                nativeButton={false}
                render={<a href={url} target="_blank" rel="noreferrer" />}
              >
                Preview
              </AttachmentAction>
              <AttachmentAction
                nativeButton={false}
                aria-label={`Download ${name}`}
                render={
                  <a
                    href={url}
                    download={name}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <DownloadIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        )
      })}
    </section>
  )
}
