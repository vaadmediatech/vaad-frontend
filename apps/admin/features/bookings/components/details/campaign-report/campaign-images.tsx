"use client"

import { Button } from "@vaad/ui/components/button"
import { EmptyState } from "@vaad/ui/components/empty-state"
import Image from "next/image"

import type { CampaignImageDraft } from "./campaign-image-dialog"

export function CampaignImages({
  images,
  onUpload,
}: {
  images: CampaignImageDraft[]
  onUpload: () => void
}) {
  if (!images.length) {
    return (
      <EmptyState
        media={null}
        title="No campaign images yet"
        description="Campaign images will appear here once they are uploaded."
        actions={<Button onClick={onUpload}>Upload image</Button>}
      />
    )
  }
  return (
    <div className="space-y-4">
      {images.map((image, index) => (
        <div key={index} className="space-y-2">
          <div className="grid gap-3 sm:grid-cols-2">
            {image.urls.map((url) => (
              <Image
                key={url}
                src={url}
                alt="Campaign image"
                width={800}
                height={400}
                unoptimized
                className="h-56 w-full rounded-lg object-cover"
              />
            ))}
          </div>
          {image.description && (
            <p className="text-sm text-muted-foreground">{image.description}</p>
          )}
        </div>
      ))}
    </div>
  )
}
