"use client"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "@vaad/ui/components/attachment"
import {
  ImageGallery,
  ImageGalleryViewer,
  useImageGallery,
} from "@vaad/ui/components/image-gallery"
import { DownloadIcon, FileIcon } from "lucide-react"

function fileName(url: string) {
  try {
    return decodeURIComponent(
      new URL(url).pathname.split("/").pop() || "Artwork"
    )
  } catch {
    return "Artwork"
  }
}

function ArtworkList({
  files,
  imageUrls,
}: {
  files: string[]
  imageUrls: string[]
}) {
  const { openImage } = useImageGallery()
  return (
    <div className="space-y-2">
      {files.map((url, index) => {
        const imageIndex = imageUrls.indexOf(url)
        return (
          <Attachment key={`${url}-${index}`} className="w-full flex-nowrap">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{fileName(url)}</AttachmentTitle>
            </AttachmentContent>
            <AttachmentActions>
              {imageIndex >= 0 ? (
                <AttachmentAction
                  size="sm"
                  onClick={() => openImage(imageIndex)}
                >
                  Preview
                </AttachmentAction>
              ) : (
                <AttachmentAction
                  size="sm"
                  nativeButton={false}
                  render={<a href={url} target="_blank" rel="noreferrer" />}
                >
                  Preview
                </AttachmentAction>
              )}
              <AttachmentAction
                nativeButton={false}
                render={
                  <a
                    href={url}
                    download={fileName(url)}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
                aria-label={`Download ${fileName(url)}`}
              >
                <DownloadIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        )
      })}
      <ImageGalleryViewer />
    </div>
  )
}

export function BookingArtwork({ files }: { files: string[] }) {
  const validFiles = files.filter((file) => /^https?:\/\//i.test(file))
  const imageUrls = validFiles.filter((url) =>
    /\.(jpe?g|png|gif|webp|avif)(\?|$)/i.test(url)
  )
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">
        Upload artwork
      </p>
      {validFiles.length ? (
        <ImageGallery
          images={imageUrls.map((src) => ({ src, alt: fileName(src) }))}
        >
          <ArtworkList files={validFiles} imageUrls={imageUrls} />
        </ImageGallery>
      ) : (
        <p className="text-sm text-muted-foreground">No artwork available</p>
      )}
    </div>
  )
}
