"use client"

import { Button } from "@vaad/ui/components/button"
import { EmptyState } from "@vaad/ui/components/empty-state"
import {
  ImageGallery,
  ImageGalleryDelete,
  ImageGalleryGrid,
  ImageGalleryViewer,
} from "@vaad/ui/components/image-gallery"

import type { CampaignReportImage } from "@/features/bookings/types"

export function CampaignImages({
  images,
  onUpload,
  onDelete,
}: {
  images: CampaignReportImage[]
  onUpload?: () => void
  onDelete?: (imageId: string) => Promise<void>
}) {
  if (!images.length) {
    return (
      <EmptyState
        media={null}
        title="No campaign images yet"
        description="Campaign images will appear here once they are uploaded."
        actions={onUpload && <Button onClick={onUpload}>Upload image</Button>}
      />
    )
  }
  return (
    <ImageGallery
      images={images.map((image) => ({
        src: image.url,
        alt: image.label || "Campaign image",
        caption: image.note ?? undefined,
        deletable: image.source === "ADMIN",
      }))}
      onDelete={
        onDelete
          ? async (index) => {
              const image = images[index]
              if (image) await onDelete(image.id)
            }
          : undefined
      }
    >
      <ImageGalleryGrid itemAction={onDelete && <ImageGalleryDelete />} />
      <ImageGalleryViewer
        itemAction={
          onDelete && <ImageGalleryDelete variant="destructive" size="icon" />
        }
      />
    </ImageGallery>
  )
}
